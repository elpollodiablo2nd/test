import asyncio
import base64
import bisect
import re
import unicodedata
import xml.etree.ElementTree as ET
from datetime import timedelta
from difflib import SequenceMatcher
from urllib.parse import urlparse

import pydantic

import mistralai.workflows as workflows
from mistralai.workflows import Depends
from mistralai.workflows.plugins.mistralai import (
    ChatCompletionRequest,
    ResponseFormat,
    SystemMessage,
    UserMessage,
    get_mistral_client,
    mistralai_chat_complete,
)
from mistralai.workflows.plugins.mistralai.activities import (
    response_format_from_pydantic_model,
)
from mistralai.workflows.plugins.mistralai.connectors import (
    ToolCallClient,
    connector,
    uses_connectors,
)
from worker.workflows.hn_tech_digest import extract_json_object, extract_text_content

gmail_connector = connector("gmail")
github_connector = connector("github_app")

TRANSCRIBE_MODEL = "voxtral-small-transcribe-3"
CHAT_MODEL = "mistral-large-latest"
TTS_MODEL = "voxtral-mini-tts-3-0"
DEFAULT_EPISODE_PAGE_URL = (
    "https://podcast.ausha.co/in-security-we-trust/olvid-thomas-baigneres"
)
DEFAULT_RECIPIENT = "fhaidt@gmail.com"
DEFAULT_HOST_VOICE_ID = "voice_1787"
DEFAULT_GUEST_VOICE_ID = "voice_485"
MAX_PART_MP3_BYTES = 2_700_000
MAX_TTS_INPUT_CHARS = 3_000
CHUNK_CHAR_BUDGET = 7_000
TRANSLATE_BATCH_CHARS = 9_000
TRANSLATE_CONCURRENCY = 4
TTS_CONCURRENCY = 4
DEDUP_GRAM_WORDS = 30
DEDUP_MIN_TURN_WORDS = 30
DEDUP_MIN_MASKED_FRACTION = 0.7
TRANSCRIBE_CHUNK_STEP_S = 720.0
TRANSCRIBE_CHUNK_OVERLAP_S = 60.0
TRANSCRIBE_CONCURRENCY = 4
_MPEG_BITRATES = {
    1: [None, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, None],
    2: [None, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, None],
}
_MPEG_SAMPLERATES = {3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000]}
API_RETRY_ATTEMPTS = 8
API_RETRY_BASE_DELAY_S = 20.0
API_RETRY_MAX_DELAY_S = 180.0


async def retry_api_call(fn, attempts: int = API_RETRY_ATTEMPTS):
    delay = API_RETRY_BASE_DELAY_S
    for attempt in range(1, attempts + 1):
        try:
            return await fn()
        except Exception:
            if attempt == attempts:
                raise
            await asyncio.sleep(min(delay, API_RETRY_MAX_DELAY_S))
            delay *= 2
ROLE_SAMPLE_PER_LABEL = 8
CONTEXT_BIAS = [
    "Olvid",
    "Thomas Baignères",
    "Léna Jakubowicz",
    "EPFL",
    "AES",
    "CryptoExperts",
    "WhatsApp",
    "Signal",
    "Telegram",
    "Matignon",
    "Clever Cloud",
    "AWS",
    "Élysée",
    "RSSI",
    "DSI",
    "directive Borne",
    "NIS2",
    "DORA",
    "Mistral AI",
]


class PodcastVoxtralInput(pydantic.BaseModel):
    episode_page_url: str = DEFAULT_EPISODE_PAGE_URL
    audio_url: str | None = None  # direct media URL override (pages that block scraping, e.g. bfmtv.com)
    episode_title: str | None = None  # title override used with audio_url
    recipient: str = DEFAULT_RECIPIENT
    host_voice_id: str = DEFAULT_HOST_VOICE_ID
    guest_voice_id: str = DEFAULT_GUEST_VOICE_ID
    delivery: str = "git"
    git_owner: str = "elpollodiablo2nd"
    git_repo: str = "test"
    git_branch: str = "vibe/podcast-voxtral-75b01f"
    git_output_dir: str = "podcast-fr-en-voxtral-output"
    transcript_only: bool = False
    max_segments: int = 0
    dry_run: bool = False


class PodcastEpisode(pydantic.BaseModel):
    page_url: str
    show_slug: str
    episode_slug: str
    title: str
    audio_url: str
    duration_seconds: int | None = None


class Segment(pydantic.BaseModel):
    index: int
    start: float
    end: float
    speaker: str
    text: str


class RoleAssignment(pydantic.BaseModel):
    mapping: dict[str, str]
    host_name: str
    guest_name: str
    segment_counts: dict[str, int] = pydantic.Field(default_factory=dict)


class Turn(pydantic.BaseModel):
    idx: int
    speaker: str
    role: str
    start: float
    end: float
    text_fr: str
    text_en: str = ""


class Transcript(pydantic.BaseModel):
    turns: list[Turn]
    markdown_en: str
    markdown_fr: str
    dropped_duplicate_turns: int = 0


class TranslationItem(pydantic.BaseModel):
    i: int
    en: str


class TranslationBatch(pydantic.BaseModel):
    items: list[TranslationItem]


class FeedItem(pydantic.BaseModel):
    title: str
    link: str
    enclosure_url: str
    duration_seconds: int | None = None


class PartInfo(pydantic.BaseModel):
    filename: str
    bytes: int
    git_path: str | None = None
    git_url: str | None = None
    message_id: str | None = None


class ChunkResult(pydantic.BaseModel):
    chunk_index: int
    turns_synthesized: int
    parts: list[PartInfo]


class PodcastVoxtralResult(pydantic.BaseModel):
    episode_title: str
    episode_page_url: str
    audio_url: str
    segment_count: int
    turn_count: int
    host_name: str
    guest_name: str
    speaker_mapping: dict[str, str]
    speaker_segment_counts: dict[str, int] = pydantic.Field(default_factory=dict)
    part_count: int
    parts: list[PartInfo]
    dropped_duplicate_turns: int = 0
    transcript_en: str
    transcript_fr: str
    transcript_git_path: str | None = None
    transcript_message_id: str | None = None
    delivery: str = "git"
    git_branch: str | None = None
    git_output_dir: str | None = None
    dry_run: bool = False


def path_slugs(url: str) -> tuple[str, str]:
    parts = [p for p in urlparse(url).path.split("/") if p]
    show = parts[0] if parts else ""
    episode = parts[1] if len(parts) > 1 else ""
    return show, episode


def title_from_url(url: str) -> str:
    """Human-readable title from a page URL's last path segment (strips .html and _XX-<id> suffixes)."""
    parts = [p for p in urlparse(url).path.split("/") if p]
    last = parts[-1] if parts else "episode"
    last = re.sub(r"\.html?$", "", last)
    last = re.sub(r"_[A-Z]{2}-\d+$", "", last)
    return re.sub(r"[-_]+", " ", last).strip().capitalize() or "Episode"


def extract_audio_candidates(html: str) -> list[str]:
    normalized = html.replace("\\/", "/").replace("&amp;", "&")
    patterns = [
        r"https://audio\.ausha\.co/[^\"'\s<>\\]+?\.mp3[^\"'\s<>\\]*",
        r"https://[a-z0-9.-]*ausha[a-z0-9.-]*/[^\"'\s<>\\]+?\.mp3[^\"'\s<>\\]*",
        r"https://[^\"'\s<>\\]+\.mp3[^\"'\s<>\\]*",
    ]
    seen: list[str] = []
    for pattern in patterns:
        for match in re.findall(pattern, normalized):
            if match not in seen:
                seen.append(match)
        if seen:
            break
    return seen


def extract_feed_ids(html: str) -> list[str]:
    return list(dict.fromkeys(re.findall(r"feed\.ausha\.co/([A-Za-z0-9_-]+)", html)))


def page_title(html: str) -> str:
    match = re.search(r'<meta\s+property="og:title"\s+content="([^"]+)"', html)
    if not match:
        match = re.search(r"<title>([^<]+)</title>", html)
    title = match.group(1).strip() if match else "Podcast episode"
    title = re.split(r"\s*\|", title)[0]
    title = re.sub(r"\s+-\s+Ausha$", "", title)
    return title.strip() or "Podcast episode"


def _local(tag: str) -> str:
    return tag.rsplit("}", 1)[-1]


def _child_text(element: ET.Element, name: str) -> str:
    for child in element:
        if _local(child.tag) == name:
            return (child.text or "").strip()
    return ""


def _child_attr(element: ET.Element, name: str, attr: str) -> str:
    for child in element:
        if _local(child.tag) == name:
            return child.attrib.get(attr, "")
    return ""


def parse_feed_items(xml_text: str) -> list[FeedItem]:
    root = ET.fromstring(xml_text)
    items: list[FeedItem] = []
    for element in root.iter():
        if _local(element.tag) != "item":
            continue
        enclosure = _child_attr(element, "enclosure", "url")
        if not enclosure:
            continue
        duration_text = _child_text(element, "duration")
        duration: int | None = None
        if duration_text:
            parts = duration_text.split(":")
            try:
                if len(parts) == 3:
                    duration = int(parts[0]) * 3600 + int(parts[1]) * 60 + int(parts[2])
                elif len(parts) == 2:
                    duration = int(parts[0]) * 60 + int(parts[1])
                else:
                    duration = int(parts[0])
            except ValueError:
                duration = None
        items.append(
            FeedItem(
                title=_child_text(element, "title"),
                link=_child_text(element, "link"),
                enclosure_url=enclosure,
                duration_seconds=duration,
            )
        )
    return items


def find_episode_in_feed(items: list[FeedItem], episode_slug: str) -> FeedItem | None:
    if not episode_slug:
        return items[0] if items else None
    for item in items:
        if episode_slug in item.link.lower() or episode_slug in item.title.lower().replace(" ", "-"):
            return item
    return None


def slugify(text: str) -> str:
    ascii_text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    slug = re.sub(r"[^a-z0-9]+", "-", ascii_text.lower()).strip("-")
    return slug[:48] or "interview"


def fmt_ts(seconds: float) -> str:
    total = max(0, int(seconds))
    minutes, secs = divmod(total, 60)
    hours, minutes = divmod(minutes, 60)
    if hours:
        return f"{hours:02d}:{minutes:02d}:{secs:02d}"
    return f"{minutes:02d}:{secs:02d}"


def split_text(text: str, max_chars: int) -> list[str]:
    if len(text) <= max_chars:
        return [text]
    pieces: list[str] = []
    remaining = text
    while len(remaining) > max_chars:
        window = remaining[:max_chars]
        cut = max(
            window.rfind(". "),
            window.rfind("! "),
            window.rfind("? "),
            window.rfind("… "),
            window.rfind(", "),
            window.rfind(" "),
        )
        if cut < max_chars // 2:
            cut = max_chars
        pieces.append(remaining[:cut].strip())
        remaining = remaining[cut:].lstrip()
    if remaining.strip():
        pieces.append(remaining.strip())
    return [p for p in pieces if p]


def merge_turns(segments: list[Segment], roles: RoleAssignment) -> list[Turn]:
    turns: list[Turn] = []
    for segment in segments:
        role = roles.mapping.get(segment.speaker)
        if role not in ("host", "guest"):
            role = "guest"
        if turns and turns[-1].speaker == segment.speaker:
            turns[-1].text_fr = (turns[-1].text_fr + " " + segment.text).strip()
            turns[-1].end = segment.end
        else:
            turns.append(
                Turn(
                    idx=len(turns),
                    speaker=segment.speaker,
                    role=role,
                    start=segment.start,
                    end=segment.end,
                    text_fr=segment.text,
                )
            )
    return turns


def _norm_words(text: str) -> list[str]:
    cleaned = re.sub(r"[^a-z0-9\u00e0\u00e2\u00e4\u00e9\u00e8\u00ea\u00eb\u00ee\u00ef\u00f4\u00f6\u00f9\u00fb\u00fc\u00e7 ]", " ", text.lower())
    return [w for w in cleaned.split() if w]


def dedupe_turns(turns: list[Turn]) -> tuple[list[Turn], int]:
    """Drop turns that repeat an earlier passage verbatim (long-audio ASR looping artifact).

    Long-audio transcription can loop and re-emit a multi-minute block with advancing
    timestamps. We detect repeated word n-grams across the whole transcript and drop any
    turn whose words are mostly covered by repeated n-grams beyond the first occurrence.
    Short turns are never dropped, so legitimate short exchanges ("oui, bien s\u00fbr") survive.
    """
    words: list[str] = []
    owners: list[int] = []
    for turn in turns:
        for word in _norm_words(turn.text_fr):
            words.append(word)
            owners.append(turn.idx)
    n = DEDUP_GRAM_WORDS
    grams: dict[tuple[str, ...], list[int]] = {}
    for i in range(len(words) - n + 1):
        grams.setdefault(tuple(words[i : i + n]), []).append(i)
    duplicated = [False] * len(words)
    for locations in grams.values():
        if len(locations) > 1:
            for loc in locations[1:]:
                for k in range(loc, loc + n):
                    duplicated[k] = True
    total_by_turn: dict[int, int] = {}
    masked_by_turn: dict[int, int] = {}
    for i, owner in enumerate(owners):
        total_by_turn[owner] = total_by_turn.get(owner, 0) + 1
        if duplicated[i]:
            masked_by_turn[owner] = masked_by_turn.get(owner, 0) + 1
    kept: list[Turn] = []
    dropped = 0
    for turn in turns:
        total = total_by_turn.get(turn.idx, 0)
        masked = masked_by_turn.get(turn.idx, 0)
        if (
            total >= DEDUP_MIN_TURN_WORDS
            and masked / total >= DEDUP_MIN_MASKED_FRACTION
        ):
            dropped += 1
            continue
        turn.idx = len(kept)
        kept.append(turn)
    return kept, dropped


def plan_chunks(turns: list[Turn]) -> list[list[Turn]]:
    chunks: list[list[Turn]] = []
    current: list[Turn] = []
    current_chars = 0
    for turn in turns:
        cost = len(turn.text_en) + 1
        if current and current_chars + cost > CHUNK_CHAR_BUDGET:
            chunks.append(current)
            current = []
            current_chars = 0
        current.append(turn)
        current_chars += cost
    if current:
        chunks.append(current)
    return chunks


def plan_translation_batches(turns: list[Turn]) -> list[list[Turn]]:
    batches: list[list[Turn]] = []
    current: list[Turn] = []
    current_chars = 0
    for turn in turns:
        cost = len(turn.text_fr) + 24
        if current and current_chars + cost > TRANSLATE_BATCH_CHARS:
            batches.append(current)
            current = []
            current_chars = 0
        current.append(turn)
        current_chars += cost
    if current:
        batches.append(current)
    return batches


def build_markdown(turns: list[Turn], roles: RoleAssignment, episode_title: str, lang: str) -> str:
    host = roles.host_name or "Host"
    guest = roles.guest_name or "Guest"
    lines = [
        f"# {episode_title}",
        "",
        f"- Host: {host}",
        f"- Guest: {guest}",
        "",
    ]
    for turn in turns:
        name = host if turn.role == "host" else guest
        text = turn.text_en if lang == "en" else turn.text_fr
        lines.append(f"**{name}** [{fmt_ts(turn.start)}]: {text}")
        lines.append("")
    return "\n".join(lines)


ROLE_SYSTEM_PROMPT = """You are labeling speakers in a diarized podcast transcript.

The episode is an interview: one host (the interviewer) and one guest (the person being interviewed).
Given the episode title and sample transcript segments for EACH speaker label, decide which
speaker label is the host and which is the guest. The host usually introduces the show and the guest
and asks the questions (short utterances); the guest gives long answers. A label may first appear
late in the episode (chunked diarization), so judge every label from its own samples, not just the
first ones.

Return the RoleAssignment JSON exactly as structured:
- mapping: every speaker label you saw, mapped to "host" or "guest"
- host_name: the host's real name if you can infer it, otherwise "Host"
- guest_name: the guest's real name if you can infer it from the episode title, otherwise "Guest"
Do not wrap the JSON in prose."""

TRANSLATE_SYSTEM_PROMPT = """You translate a French podcast interview transcript into English for text-to-speech narration.

Rules:
- Translate each item faithfully into natural, fluent spoken English. Keep the full meaning, all facts,
  numbers, names and technical terms. Do not summarize, skip, reorder or add anything.
- Write for the ear: remove filler disfluencies (euh, bah, enfin, tu vois, quoi...) and obvious
  self-corrections, keep the flow conversational.
- Keep proper nouns exactly (Olvid, EPFL, AES, WhatsApp, Signal, Telegram, AWS, Clever Cloud,
  Matignon, Élysée, Mistral...). Spell acronyms so they are pronounced sensibly (A.I., E.P.F.L.).
- Keep non-speech tags such as [laughter] as-is. Render numbers in a speakable way.
- Return the TranslationBatch JSON exactly as structured: one item per input index i, with the
  English text in en. Do not wrap the JSON in prose."""


@workflows.activity(
    name="podcast-resolve-episode-audio",
    start_to_close_timeout=timedelta(seconds=120),
    retry_policy_max_attempts=6,
    retry_policy_backoff_coefficient=2.0,
)
async def resolve_episode_audio(episode_page_url: str) -> PodcastEpisode:
    import httpx

    show_slug, episode_slug = path_slugs(episode_page_url)
    headers = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36"}
    async with httpx.AsyncClient(
        follow_redirects=True, timeout=30, headers=headers
    ) as client:
        page = await client.get(episode_page_url)
        page.raise_for_status()
        html = page.text
        candidates = extract_audio_candidates(html)
        feed_ids = extract_feed_ids(html)
        title = page_title(html)
        duration: int | None = None
        audio_url: str | None = None
        for feed_id in feed_ids:
            try:
                feed = await client.get(f"https://feed.ausha.co/{feed_id}")
                feed.raise_for_status()
            except httpx.HTTPError:
                continue
            items = parse_feed_items(feed.text)
            match = find_episode_in_feed(items, episode_slug)
            if match is not None:
                audio_url = match.enclosure_url
                duration = match.duration_seconds
                if match.title:
                    title = match.title
                break
    if audio_url is None:
        if not candidates:
            raise workflows.WorkflowError(
                "podcast_audio_url_not_found", non_retryable=True
            )
        audio_url = candidates[0]
    if len(audio_url) > 2083:
        raise workflows.WorkflowError(
            "podcast_audio_url_too_long", non_retryable=True
        )
    return PodcastEpisode(
        page_url=episode_page_url,
        show_slug=show_slug,
        episode_slug=episode_slug,
        title=title,
        audio_url=audio_url,
        duration_seconds=duration,
    )


async def download_episode_audio(audio_url: str) -> bytes:
    import httpx

    header_variants = [
        {
            "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
            "Referer": "https://podcast.ausha.co/",
            "Accept": "audio/mpeg,audio/*;q=0.9,*/*;q=0.8",
        },
        {
            "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
            "Accept": "*/*",
        },
        {"User-Agent": "curl/8.5.0", "Accept": "*/*"},
    ]
    last_error = ""
    async with httpx.AsyncClient(
        follow_redirects=True, timeout=httpx.Timeout(60.0, read=900.0)
    ) as http:
        for headers in header_variants:
            try:
                response = await http.get(audio_url, headers=headers)
            except httpx.RequestError as exc:
                last_error = f"{type(exc).__name__}: {exc}"
                continue
            if response.status_code == 200 and len(response.content) > 100_000:
                return response.content
            last_error = f"HTTP {response.status_code} ({len(response.content)} bytes)"
    raise workflows.WorkflowError(
        f"podcast_audio_download_failed: {last_error}", non_retryable=True
    )


def _id3v2_size(buf: bytes, i: int) -> int:
    return (
        ((buf[i + 6] & 0x7F) << 21)
        | ((buf[i + 7] & 0x7F) << 14)
        | ((buf[i + 8] & 0x7F) << 7)
        | (buf[i + 9] & 0x7F)
    )


def _parse_mpeg_frame(buf: bytes, i: int, n: int):
    if i + 4 > n or buf[i] != 0xFF or (buf[i + 1] & 0xE0) != 0xE0:
        return None
    b1, b2 = buf[i + 1], buf[i + 2]
    ver = (b1 >> 3) & 0x3
    layer = (b1 >> 1) & 0x3
    br_idx = (b2 >> 4) & 0xF
    sr_idx = (b2 >> 2) & 0x3
    pad = (b2 >> 1) & 0x1
    if layer != 1 or br_idx in (0, 15) or sr_idx == 3:
        return None
    br = _MPEG_BITRATES[1 if ver == 3 else 2][br_idx] * 1000
    sr = _MPEG_SAMPLERATES[ver][sr_idx]
    flen = (144 * br // sr + pad) if ver == 3 else (72 * br // sr + pad)
    samples = 1152 if ver == 3 else 576
    return flen, samples, sr


def mp3_frame_index(data: bytes) -> list[tuple[int, int, float, float]]:
    """[(byte_offset, frame_len, start_s, end_s)] for each MPEG audio frame (ID3 tags skipped)."""
    n = len(data)
    pos = 0
    if data[:3] == b"ID3":
        pos = 10 + _id3v2_size(data, 0)
    out: list[tuple[int, int, float, float]] = []
    t = 0.0
    i = pos
    while i < n - 4:
        if data[i : i + 3] == b"ID3":
            i += 10 + _id3v2_size(data, i)
            continue
        parsed = _parse_mpeg_frame(data, i, n)
        if parsed is None:
            i += 1
            continue
        flen, samples, sr = parsed
        dur = samples / sr
        out.append((i, flen, t, t + dur))
        t += dur
        i += flen
    return out


def plan_audio_chunks(
    data: bytes, step_s: float, overlap_s: float
) -> list[tuple[int, int, float]]:
    """Frame-aligned [(start_byte, end_byte, offset_seconds)] chunks covering the whole file.

    Chunk i starts at ~i*step_s and extends ~overlap_s past the next chunk boundary, so
    consecutive chunks share an overlap region used to stitch speaker labels.
    """
    frames = mp3_frame_index(data)
    if not frames:
        return []
    total = frames[-1][3]
    if total <= step_s + overlap_s:
        return [(0, len(data), 0.0)]
    starts = [f[2] for f in frames]

    def nearest(target: float) -> int:
        i = bisect.bisect_left(starts, target)
        best = 0
        for j in (i - 1, i):
            if 0 <= j < len(frames) and abs(starts[j] - target) < abs(starts[best] - target):
                best = j
        return best

    cuts = [(frames[0][0], frames[0][2])]
    k = 1
    while k * step_s < total - overlap_s:
        j = nearest(k * step_s)
        cuts.append((frames[j][0], frames[j][2]))
        k += 1
    chunks: list[tuple[int, int, float]] = []
    for i, (start_b, offset_s) in enumerate(cuts):
        if i == len(cuts) - 1:
            chunks.append((start_b, len(data), offset_s))
        else:
            end_time = cuts[i + 1][1] + overlap_s
            end_b = frames[nearest(end_time)][0]
            chunks.append((start_b, max(end_b, cuts[i + 1][0]), offset_s))
    return chunks


def stitch_chunk_segments(
    chunk_results: list[tuple[float, list[Segment]]],
    overlap_s: float = TRANSCRIBE_CHUNK_OVERLAP_S,
) -> list[Segment]:
    """Merge per-chunk diarized segments into one list with globally consistent speaker labels.

    Each chunk is diarized independently, so its speaker labels are local. Consecutive chunks
    share an overlap region; segments there are matched by timestamp + text similarity and their
    labels unioned. Only the later chunk's copy of each overlap region is kept. Labels are then
    renamed speaker_1, speaker_2, ... by first appearance in time order.
    """
    parent: dict[str, str] = {}

    def find(x: str) -> str:
        parent.setdefault(x, x)
        root = x
        while parent[root] != root:
            root = parent[root]
        while parent[x] != root:
            parent[x], x = root, parent[x]
        return root

    def union(a: str, b: str) -> None:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[rb] = ra

    def match_labels(
        prev_tail: list[Segment], curr_head: list[Segment], max_dt: float, min_ratio: float
    ) -> list[tuple[str, str]]:
        pairs = []
        for a in prev_tail:
            best: Segment | None = None
            best_score = 0.0
            for b in curr_head:
                if abs(a.start - b.start) > max_dt:
                    continue
                score = SequenceMatcher(None, a.text[:200], b.text[:200]).ratio()
                if score > best_score:
                    best_score = score
                    best = b
            if best is not None and best_score >= min_ratio:
                pairs.append((a.speaker, best.speaker))
        return pairs

    merged: list[Segment] = []
    prev_segs: list[Segment] = []
    for i, (offset, segs) in enumerate(chunk_results):
        if i > 0:
            boundary = offset
            prev_tail = [s for s in prev_segs if s.start >= boundary - 5.0]
            curr_head = [s for s in segs if s.start < boundary + overlap_s]
            # two passes: strict, then relaxed, so drifted overlap transcriptions still union
            for max_dt, min_ratio in ((15.0, 0.4), (30.0, 0.25)):
                for a_label, b_label in match_labels(prev_tail, curr_head, max_dt, min_ratio):
                    union(a_label, b_label)
            # fallback: pair labels by first appearance in the overlap when counts match
            prev_labels = sorted({s.speaker for s in prev_tail})
            curr_labels = sorted({s.speaker for s in curr_head})
            if prev_labels and len(prev_labels) == len(curr_labels):
                prev_order = []
                for s in sorted(prev_tail, key=lambda s: s.start):
                    if s.speaker not in prev_order:
                        prev_order.append(s.speaker)
                curr_order = []
                for s in sorted(curr_head, key=lambda s: s.start):
                    if s.speaker not in curr_order:
                        curr_order.append(s.speaker)
                for a_label, b_label in zip(prev_order, curr_order):
                    if find(a_label) != find(b_label):
                        union(a_label, b_label)
            # keep the earlier chunk's copy of the overlap; drop the current chunk's head
            merged.extend(s for s in prev_segs if s.start < boundary + overlap_s)
            segs = [s for s in segs if s.start >= boundary + overlap_s]
        prev_segs = segs
    merged.extend(prev_segs)
    merged.sort(key=lambda s: (s.start, s.end))
    remap: dict[str, str] = {}
    for s in merged:
        root = find(s.speaker)
        if root not in remap:
            remap[root] = f"speaker_{len(remap) + 1}"
        s.speaker = remap[root]
    return merged


@workflows.activity(
    name="podcast-transcribe-episode",
    start_to_close_timeout=timedelta(seconds=1800),
    retry_policy_max_attempts=5,
    retry_policy_backoff_coefficient=2.0,
)
async def transcribe_episode(episode: PodcastEpisode) -> list[Segment]:
    client = get_mistral_client()
    audio_bytes = await download_episode_audio(episode.audio_url)
    base_name = slugify(episode.title)[:48] or "episode"
    # Long-audio ASR can loop and re-emit earlier passages with advancing timestamps, so the
    # file is transcribed in frame-aligned ~12 min chunks (60 s overlap) and stitched back.
    chunks = plan_audio_chunks(
        audio_bytes, TRANSCRIBE_CHUNK_STEP_S, TRANSCRIBE_CHUNK_OVERLAP_S
    )
    if not chunks:
        chunks = [(0, len(audio_bytes), 0.0)]
    semaphore = asyncio.Semaphore(TRANSCRIBE_CONCURRENCY)

    async def run_chunk(
        idx: int, start_b: int, end_b: int, offset_s: float
    ) -> tuple[float, list[Segment]]:
        content = audio_bytes[start_b:end_b]
        file_name = f"{base_name}-c{idx:02d}.mp3"

        def _call():
            return client.audio.transcriptions.complete(
                model=TRANSCRIBE_MODEL,
                file={"file_name": file_name, "content": content},
                language="fr",
                diarize=True,
                timestamp_granularities=["segment"],
                context_bias=CONTEXT_BIAS,
            )

        async with semaphore:
            response = await retry_api_call(lambda: asyncio.to_thread(_call))
        segments: list[Segment] = []
        for raw in response.segments or []:
            text = (getattr(raw, "text", "") or "").strip()
            if not text:
                continue
            speaker = getattr(raw, "speaker_id", None) or "speaker_1"
            segments.append(
                Segment(
                    index=0,
                    start=float(getattr(raw, "start", 0.0) or 0.0) + offset_s,
                    end=float(getattr(raw, "end", 0.0) or 0.0) + offset_s,
                    speaker=f"c{idx}:{speaker}",
                    text=text,
                )
            )
        return offset_s, segments

    results = await asyncio.gather(
        *[run_chunk(i, s, e, o) for i, (s, e, o) in enumerate(chunks)]
    )
    segments = stitch_chunk_segments(list(results))
    segments.sort(key=lambda s: (s.start, s.end))
    for index, segment in enumerate(segments):
        segment.index = index
    if not segments:
        raise workflows.WorkflowError(
            "podcast_transcription_empty", non_retryable=True
        )
    return segments


def build_role_sample_listing(segments: list[Segment]) -> str:
    """First ROLE_SAMPLE_PER_LABEL segments of EACH speaker label, so late-appearing
    labels (from chunked diarization) are also judged from their own samples."""
    by_label: dict[str, list[Segment]] = {}
    for s in segments:
        by_label.setdefault(s.speaker, []).append(s)
    lines = []
    for label in sorted(by_label):
        for s in by_label[label][:ROLE_SAMPLE_PER_LABEL]:
            lines.append(f"{s.speaker} @{s.start:.0f}s: {s.text[:220]}")
    return "\n".join(lines)


@workflows.activity(
    name="podcast-assign-speaker-roles",
    start_to_close_timeout=timedelta(seconds=240),
    retry_policy_max_attempts=6,
    retry_policy_backoff_coefficient=2.0,
)
async def assign_speaker_roles(
    segments: list[Segment], episode_title: str
) -> RoleAssignment:
    listing = build_role_sample_listing(segments)
    speakers = sorted({s.speaker for s in segments})
    request = ChatCompletionRequest(
        model=CHAT_MODEL,
        messages=[
            SystemMessage(content=ROLE_SYSTEM_PROMPT),
            UserMessage(
                content=(
                    f"Episode title: {episode_title}\n\n"
                    f"Sample segments per speaker label:\n{listing}\n\n"
                    f"All speaker labels in the full transcript: {', '.join(speakers)}"
                )
            ),
        ],
        temperature=0.0,
        response_format=ResponseFormat.model_validate(
            response_format_from_pydantic_model(RoleAssignment)
        ),
    )
    response = await mistralai_chat_complete(request)
    content = extract_text_content(response.choices[0].message.content)
    roles = RoleAssignment.model_validate_json(extract_json_object(content))
    for speaker in speakers:
        if roles.mapping.get(speaker) not in ("host", "guest"):
            roles.mapping[speaker] = "host" if speaker == speakers[0] else "guest"
    roles.segment_counts = {label: sum(1 for s in segments if s.speaker == label) for label in speakers}
    return roles


@workflows.activity(
    name="podcast-translate-transcript",
    start_to_close_timeout=timedelta(seconds=1800),
    retry_policy_max_attempts=5,
    retry_policy_backoff_coefficient=2.0,
)
async def translate_transcript(
    segments: list[Segment], roles: RoleAssignment, episode_title: str
) -> Transcript:
    turns = merge_turns(segments, roles)
    turns, dropped_duplicates = dedupe_turns(turns)
    batches = plan_translation_batches(turns)
    semaphore = asyncio.Semaphore(TRANSLATE_CONCURRENCY)

    async def run_batch(batch: list[Turn]) -> dict[int, str]:
        listing = "\n".join(f"[{t.idx}] {t.speaker}: {t.text_fr}" for t in batch)
        request = ChatCompletionRequest(
            model=CHAT_MODEL,
            messages=[
                SystemMessage(content=TRANSLATE_SYSTEM_PROMPT),
                UserMessage(
                    content=(
                        f"Episode: {episode_title}\n\n"
                        f"Translate these French segments to English:\n\n{listing}"
                    )
                ),
            ],
            temperature=0.2,
            response_format=ResponseFormat.model_validate(
                response_format_from_pydantic_model(TranslationBatch)
            ),
        )
        async with semaphore:
            response = await retry_api_call(lambda: mistralai_chat_complete(request))
        content = extract_text_content(response.choices[0].message.content)
        translated = TranslationBatch.model_validate_json(extract_json_object(content))
        return {item.i: item.en for item in translated.items}

    batch_results = await asyncio.gather(*[run_batch(batch) for batch in batches])
    for batch, by_index in zip(batches, batch_results):
        for turn in batch:
            turn.text_en = (by_index.get(turn.idx) or "").strip() or turn.text_fr
    return Transcript(
        turns=turns,
        markdown_en=build_markdown(turns, roles, episode_title, "en"),
        markdown_fr=build_markdown(turns, roles, episode_title, "fr"),
        dropped_duplicate_turns=dropped_duplicates,
    )


async def _send_gmail(
    gmail: ToolCallClient,
    recipient: str,
    subject: str,
    body: str,
    attachments: list[dict],
) -> dict:
    result = await gmail.call_tool(
        tool_name="send_email",
        arguments={
            "to": [recipient],
            "subject": subject,
            "body": body,
            "attachments": attachments,
        },
    )
    if isinstance(result, dict):
        structured = result.get("structuredContent")
        if isinstance(structured, dict):
            return structured
        content = result.get("content")
        if isinstance(content, list):
            import json

            for block in content:
                if isinstance(block, dict) and block.get("type") == "text":
                    try:
                        parsed = json.loads(block.get("text", ""))
                        if isinstance(parsed, dict):
                            return parsed
                    except (ValueError, TypeError):
                        continue
        return result
    return {}


async def _push_git_file(
    github: ToolCallClient,
    owner: str,
    repo: str,
    branch: str,
    path: str,
    content: str,
    message: str,
) -> dict:
    result = await github.call_tool(
        tool_name="create_or_update_file",
        arguments={
            "owner": owner,
            "repo": repo,
            "branch": branch,
            "path": path,
            "content": content,
            "message": message,
        },
    )
    if isinstance(result, dict):
        structured = result.get("structuredContent")
        if isinstance(structured, dict):
            return structured
        content_block = result.get("content")
        if isinstance(content_block, list):
            import json

            for block in content_block:
                if isinstance(block, dict) and block.get("type") == "text":
                    try:
                        parsed = json.loads(block.get("text", ""))
                        if isinstance(parsed, dict):
                            return parsed
                    except (ValueError, TypeError):
                        continue
        return result
    return {}


def _part_git_path(output_dir: str, base_filename: str, filename: str) -> str:
    return f"{output_dir}/.staging/{base_filename}/{filename}.b64"


@workflows.activity(
    name="podcast-synthesize-and-deliver-chunk",
    start_to_close_timeout=timedelta(seconds=3600),
    retry_policy_max_attempts=5,
    retry_policy_backoff_coefficient=2.0,
)
async def synthesize_and_deliver_chunk(
    turns: list[Turn],
    chunk_index: int,
    total_chunks: int,
    recipient: str,
    subject: str,
    episode_title: str,
    base_filename: str,
    host_voice_id: str,
    guest_voice_id: str,
    delivery: str,
    git_owner: str,
    git_repo: str,
    git_branch: str,
    git_output_dir: str,
    dry_run: bool,
    gmail: ToolCallClient = Depends(gmail_connector),
    github: ToolCallClient = Depends(github_connector),
) -> ChunkResult:
    client = get_mistral_client()
    buffer = b""
    parts: list[PartInfo] = []

    async def flush() -> None:
        nonlocal buffer
        if not buffer:
            return
        filename = f"{base_filename}-c{chunk_index:02d}p{len(parts) + 1:02d}.mp3"
        git_path: str | None = None
        git_url: str | None = None
        message_id: str | None = None
        if not dry_run:
            if delivery in ("git", "both"):
                git_path = _part_git_path(git_output_dir, base_filename, filename)
                pushed = await _push_git_file(
                    github,
                    git_owner,
                    git_repo,
                    git_branch,
                    git_path,
                    base64.b64encode(buffer).decode(),
                    f"Add staged Voxtral audio part {filename} for {episode_title[:60]}",
                )
                content_info = pushed.get("content") if isinstance(pushed, dict) else None
                if isinstance(content_info, dict):
                    git_url = content_info.get("html_url")
            if delivery in ("email", "both"):
                sent = await _send_gmail(
                    gmail,
                    recipient,
                    f"{subject} — audio part {filename}",
                    (
                        f"Audio part {filename} of the English Voxtral narration of: "
                        f"{episode_title}.\n\nConcatenate all parts in filename order to rebuild "
                        f"the full interview MP3, e.g.: cat {base_filename}-*.mp3 > {base_filename}.mp3"
                    ),
                    [
                        {
                            "filename": filename,
                            "mimeType": "audio/mpeg",
                            "content": base64.b64encode(buffer).decode(),
                        }
                    ],
                )
                message_id = sent.get("id")
        parts.append(
            PartInfo(
                filename=filename,
                bytes=len(buffer),
                git_path=git_path,
                git_url=git_url,
                message_id=message_id,
            )
        )
        buffer = b""

    jobs: list[tuple[str, str]] = []
    for turn in turns:
        voice_id = host_voice_id if turn.role == "host" else guest_voice_id
        for piece in split_text(turn.text_en, MAX_TTS_INPUT_CHARS):
            jobs.append((voice_id, piece))
    semaphore = asyncio.Semaphore(TTS_CONCURRENCY)

    async def synth(voice_id: str, piece: str) -> bytes:
        async with semaphore:
            response = await retry_api_call(
                lambda: client.audio.speech.complete_async(
                    model=TTS_MODEL,
                    input=piece,
                    voice_id=voice_id,
                    response_format="mp3",
                )
            )
        return base64.b64decode(response.audio_data)

    synthesized = await asyncio.gather(*[synth(voice_id, piece) for voice_id, piece in jobs])
    for piece_bytes in synthesized:
        buffer += piece_bytes
        if len(buffer) >= MAX_PART_MP3_BYTES:
            await flush()
    await flush()
    return ChunkResult(
        chunk_index=chunk_index,
        turns_synthesized=len(turns),
        parts=parts,
    )


@workflows.activity(
    name="podcast-deliver-transcript",
    start_to_close_timeout=timedelta(seconds=180),
    retry_policy_max_attempts=5,
    retry_policy_backoff_coefficient=2.0,
)
async def deliver_transcript(
    recipient: str,
    subject: str,
    episode: PodcastEpisode,
    markdown_en: str,
    markdown_fr: str,
    part_count: int,
    delivery: str,
    git_owner: str,
    git_repo: str,
    git_branch: str,
    git_output_dir: str,
    base_filename: str,
    dry_run: bool,
    gmail: ToolCallClient = Depends(gmail_connector),
    github: ToolCallClient = Depends(github_connector),
) -> dict:
    result: dict = {}
    transcript_git_path: str | None = None
    if not dry_run and delivery in ("git", "both"):
        out_dir = f"{git_output_dir}/{base_filename}"
        readme = (
            f"# {episode.title} — English Voxtral narration\n\n"
            f"- Episode page: {episode.page_url}\n"
            f"- Original audio: {episode.audio_url}\n"
            f"- Host voice: preset `{DEFAULT_HOST_VOICE_ID}`-style input; guest voice likewise "
            f"(two distinct voices).\n"
            f"- {part_count} MP3 part(s) staged as `.b64` under `.staging/{base_filename}/`; "
            f"decode and concatenate in filename order:\n\n"
            "```\n"
            f"for f in .staging/{base_filename}/*.b64; do base64 -d \"$f\"; done > {base_filename}-en.mp3\n"
            "```\n"
        )
        for path, content in (
            (f"{out_dir}/transcript-en.md", markdown_en),
            (f"{out_dir}/transcript-fr.md", markdown_fr),
            (f"{out_dir}/README.md", readme),
        ):
            pushed = await _push_git_file(
                github,
                git_owner,
                git_repo,
                git_branch,
                path,
                content,
                f"Add {path.split('/')[-1]} for {episode.title[:60]}",
            )
            if path.endswith("transcript-en.md"):
                content_info = pushed.get("content") if isinstance(pushed, dict) else None
                if isinstance(content_info, dict):
                    transcript_git_path = content_info.get("path")
                    result["transcript_git_url"] = content_info.get("html_url")
    if not dry_run and delivery in ("email", "both"):
        body = (
            f"English (and French) transcript of: {episode.title}\n"
            f"Episode page: {episode.page_url}\n"
            f"Original audio: {episode.audio_url}\n\n"
            f"The English audio narration ({part_count} MP3 part(s), two voices: host and guest) "
            f"is delivered separately (git and/or email parts).\n\n"
            "Attachments: transcript-en.md (English), transcript-fr.md (original French)."
        )
        result["email"] = await _send_gmail(
            gmail,
            recipient,
            f"{subject} — transcript (EN/FR)",
            body,
            [
                {
                    "filename": "transcript-en.md",
                    "mimeType": "text/markdown",
                    "content": base64.b64encode(markdown_en.encode()).decode(),
                },
                {
                    "filename": "transcript-fr.md",
                    "mimeType": "text/markdown",
                    "content": base64.b64encode(markdown_fr.encode()).decode(),
                },
            ],
        )
    result["transcript_git_path"] = transcript_git_path
    return result


@workflows.workflow.define(
    name="podcast-fr-en-voxtral",
    workflow_display_name="Podcast FR→EN Voxtral",
    workflow_description=(
        "One-shot, user-triggered podcast translation + narration: resolves the episode audio "
        "from an Ausha page URL, transcribes it with Voxtral ASR (French, with speaker "
        "diarization), translates the transcript to English, re-voices the interview with "
        "voxtral-mini-tts-3-0 using a different preset voice per speaker, and delivers the "
        "transcript (EN/FR) plus the MP3 audio parts to git (default) and/or the recipient's "
        "Gmail. Git delivery stages base64 parts under <output_dir>/.staging/ via the github_app "
        "connector; the MCP channel is text-only, so binary parts are staged as .b64."
    ),
    on_behalf_of=True,
)
@uses_connectors(gmail_connector, github_connector)
class PodcastFrEnVoxtralWorkflow:
    @workflows.workflow.entrypoint
    async def run(self, input: PodcastVoxtralInput) -> PodcastVoxtralResult:
        if input.delivery not in ("git", "email", "both"):
            raise workflows.WorkflowError("invalid_delivery", non_retryable=True)
        if input.audio_url:
            show_slug, episode_slug = path_slugs(input.episode_page_url)
            episode = PodcastEpisode(
                page_url=input.episode_page_url,
                show_slug=show_slug or "stream",
                episode_slug=episode_slug or slugify(input.audio_url)[-24:],
                title=input.episode_title or title_from_url(input.episode_page_url),
                audio_url=input.audio_url,
                duration_seconds=None,
            )
        else:
            episode = await resolve_episode_audio(input.episode_page_url)
        segments = await transcribe_episode(episode)
        if input.max_segments > 0:
            segments = segments[: input.max_segments]
        roles = await assign_speaker_roles(segments, episode.title)
        transcript = await translate_transcript(segments, roles, episode.title)
        chunks = plan_chunks(transcript.turns)
        subject = f"[Voxtral EN] {episode.title[:80]}"
        base = slugify(episode.title)
        out_dir = f"{input.git_output_dir}/{base}-{workflows.workflow.uuid4().hex[:8]}"
        parts: list[PartInfo] = []
        if not input.transcript_only:
            total = len(chunks)
            for index, chunk in enumerate(chunks, start=1):
                result = await synthesize_and_deliver_chunk(
                    chunk,
                    index,
                    total,
                    input.recipient,
                    subject,
                    episode.title,
                    base,
                    input.host_voice_id,
                    input.guest_voice_id,
                    input.delivery,
                    input.git_owner,
                    input.git_repo,
                    input.git_branch,
                    out_dir,
                    input.dry_run,
                )
                parts.extend(result.parts)
        delivered: dict = {}
        if not input.dry_run:
            delivered = await deliver_transcript(
                input.recipient,
                subject,
                episode,
                transcript.markdown_en,
                transcript.markdown_fr,
                len(parts),
                input.delivery,
                input.git_owner,
                input.git_repo,
                input.git_branch,
                out_dir,
                base,
                input.dry_run,
            )
        email_result = delivered.get("email") if isinstance(delivered.get("email"), dict) else {}
        return PodcastVoxtralResult(
            episode_title=episode.title,
            episode_page_url=episode.page_url,
            audio_url=episode.audio_url,
            segment_count=len(segments),
            turn_count=len(transcript.turns),
            dropped_duplicate_turns=transcript.dropped_duplicate_turns,
            host_name=roles.host_name,
            guest_name=roles.guest_name,
            speaker_mapping=roles.mapping,
            speaker_segment_counts=roles.segment_counts,
            part_count=len(parts),
            parts=parts,
            transcript_en=transcript.markdown_en,
            transcript_fr=transcript.markdown_fr,
            transcript_git_path=delivered.get("transcript_git_path"),
            transcript_message_id=email_result.get("id"),
            delivery=input.delivery,
            git_branch=input.git_branch if input.delivery in ("git", "both") else None,
            git_output_dir=out_dir if input.delivery in ("git", "both") else None,
            dry_run=input.dry_run,
        )
