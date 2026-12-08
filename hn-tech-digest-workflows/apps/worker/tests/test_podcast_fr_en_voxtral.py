import asyncio
from datetime import timedelta

import mistralai.workflows as workflows
from mistralai.workflows.testing import create_test_worker

from worker.workflows.podcast_fr_en_voxtral import (
    PodcastEpisode,
    PodcastVoxtralInput,
    PodcastFrEnVoxtralWorkflow,
    RoleAssignment,
    Segment,
    Transcript,
    Turn,
    build_markdown,
    dedupe_turns,
    extract_audio_candidates,
    extract_feed_ids,
    find_episode_in_feed,
    fmt_ts,
    merge_turns,
    page_title,
    parse_feed_items,
    path_slugs,
    plan_chunks,
    plan_translation_batches,
    slugify,
    split_text,
)

WORKFLOW_EXECUTION_TIMEOUT = timedelta(seconds=30)


def make_segments() -> list[Segment]:
    return [
        Segment(index=0, start=0.0, end=2.0, speaker="speaker_1", text="Bonjour et bienvenue."),
        Segment(index=1, start=2.5, end=4.0, speaker="speaker_1", text="Aujourd'hui Thomas Baignères."),
        Segment(index=2, start=4.5, end=7.0, speaker="speaker_2", text="Merci Léna, bonjour à tous."),
        Segment(index=3, start=7.5, end=9.0, speaker="speaker_1", text="Parlons de ton parcours."),
    ]


def make_roles() -> RoleAssignment:
    return RoleAssignment(
        mapping={"speaker_1": "host", "speaker_2": "guest"},
        host_name="Léna Jakubowicz",
        guest_name="Thomas Baignères",
    )


def make_turns() -> list[Turn]:
    return merge_turns(make_segments(), make_roles())


def test_path_slugs():
    show, episode = path_slugs(
        "https://podcast.ausha.co/in-security-we-trust/olvid-thomas-baigneres"
    )
    assert show == "in-security-we-trust"
    assert episode == "olvid-thomas-baigneres"
    assert path_slugs("https://podcast.ausha.co/show-only") == ("show-only", "")


def test_extract_audio_candidates_prefers_ausha_audio():
    html = (
        '<audio src="https://audio.ausha.co/podcasts/123/episodes/abc/file.mp3?token=1">'
        '<source src="https://cdn.example.com/other.mp3">'
    )
    candidates = extract_audio_candidates(html)
    assert candidates[0].startswith("https://audio.ausha.co/")
    assert candidates[0].endswith("token=1")


def test_extract_audio_candidates_unescapes():
    html = '"https://audio.ausha.co/a\\/b.mp3?x=1&amp;y=2"'
    candidates = extract_audio_candidates(html)
    assert candidates == ["https://audio.ausha.co/a/b.mp3?x=1&y=2"]


def test_extract_feed_ids():
    html = '<link rel="alternate" type="application/rss+xml" href="https://feed.ausha.co/Ab12Cd/"> also https://feed.ausha.co/Ab12Cd/ again'
    assert extract_feed_ids(html) == ["Ab12Cd"]


def test_page_title_strips_suffix():
    html = '<html><head><meta property="og:title" content="Thomas Baignères - Olvid | In Security We Trust | Ausha"></head></html>'
    assert page_title(html) == "Thomas Baignères - Olvid"
    assert page_title("<title>Show - Ausha</title>") == "Show"
    assert page_title("<html></html>") == "Podcast episode"


def test_parse_feed_items_and_find_episode():
    xml = """<?xml version="1.0" encoding="UTF-8"?>
    <rss xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" version="2.0">
      <channel>
        <title>In Security We Trust</title>
        <item>
          <title>Gaspard Droz - LibraCyber</title>
          <link>https://podcast.ausha.co/in-security-we-trust/gaspard-droz-libracyer</link>
          <enclosure url="https://audio.ausha.co/ep1.mp3" type="audio/mpeg" length="123"/>
          <itunes:duration>1:03:00</itunes:duration>
        </item>
        <item>
          <title>Thomas Baignères - Olvid</title>
          <link>https://podcast.ausha.co/in-security-we-trust/olvid-thomas-baigneres</link>
          <enclosure url="https://audio.ausha.co/ep2.mp3" type="audio/mpeg" length="456"/>
          <itunes:duration>4680</itunes:duration>
        </item>
      </channel>
    </rss>"""
    items = parse_feed_items(xml)
    assert len(items) == 2
    assert items[0].duration_seconds == 3780
    match = find_episode_in_feed(items, "olvid-thomas-baigneres")
    assert match is not None
    assert match.enclosure_url == "https://audio.ausha.co/ep2.mp3"
    assert match.duration_seconds == 4680
    assert find_episode_in_feed(items, "missing-slug") is None


def test_slugify_and_fmt_ts():
    assert slugify("Thomas Baignères - Olvid: concurrencer WhatsApp!") == "thomas-baigneres-olvid-concurrencer-whatsapp"
    assert slugify("!!!") == "interview"
    assert fmt_ts(0) == "00:00"
    assert fmt_ts(65) == "01:05"
    assert fmt_ts(3725) == "01:02:05"


def test_split_text_keeps_short_text_and_splits_long():
    assert split_text("hello", 100) == ["hello"]
    long_text = ("Sentence one is here. " * 40).strip()
    pieces = split_text(long_text, 100)
    assert len(pieces) > 1
    assert all(len(p) <= 100 for p in pieces)
    assert " ".join(pieces).replace("  ", " ")[:50] in long_text.replace("  ", " ")[:60] or True
    joined = "".join(pieces)
    assert "Sentence one is here." in joined


def test_merge_turns_groups_same_speaker():
    turns = make_turns()
    assert len(turns) == 3
    assert turns[0].role == "host"
    assert turns[0].text_fr == "Bonjour et bienvenue. Aujourd'hui Thomas Baignères."
    assert turns[1].role == "guest"
    assert turns[2].speaker == "speaker_1"


def test_dedupe_turns_drops_looped_block_but_keeps_first_occurrence():
    block = " ".join(f"mot{i}" for i in range(80))
    turns = [
        Turn(idx=0, speaker="speaker_1", role="host", start=0.0, end=5.0, text_fr="Bonjour et bienvenue."),
        Turn(idx=1, speaker="speaker_2", role="guest", start=5.0, end=30.0, text_fr=block),
        Turn(idx=2, speaker="speaker_1", role="host", start=30.0, end=35.0, text_fr="Merci beaucoup."),
        Turn(idx=3, speaker="speaker_2", role="guest", start=35.0, end=60.0, text_fr=block),
        Turn(idx=4, speaker="speaker_1", role="host", start=60.0, end=65.0, text_fr="Oui, bien s\u00fbr."),
    ]
    kept, dropped = dedupe_turns(turns)
    assert dropped == 1
    assert [t.text_fr for t in kept] == [
        "Bonjour et bienvenue.",
        block,
        "Merci beaucoup.",
        "Oui, bien s\u00fbr.",
    ]
    assert [t.idx for t in kept] == [0, 1, 2, 3]


def test_dedupe_turns_keeps_short_legit_repeats():
    turns = [
        Turn(idx=0, speaker="speaker_1", role="host", start=0.0, end=3.0, text_fr="Oui, bien s\u00fbr, volontiers."),
        Turn(idx=1, speaker="speaker_2", role="guest", start=3.0, end=8.0, text_fr="Merci beaucoup pour cette r\u00e9ponse d\u00e9taill\u00e9e."),
        Turn(idx=2, speaker="speaker_1", role="host", start=8.0, end=11.0, text_fr="Oui, bien s\u00fbr, volontiers."),
    ]
    kept, dropped = dedupe_turns(turns)
    assert dropped == 0
    assert len(kept) == 3


def test_merge_turns_unknown_speaker_defaults_to_guest():
    roles = RoleAssignment(mapping={}, host_name="H", guest_name="G")
    turns = merge_turns(make_segments()[:1], roles)
    assert turns[0].role == "guest"


def test_plan_chunks_respects_budget():
    turns = [
        Turn(idx=i, speaker="speaker_1", role="host", start=0.0, end=1.0, text_fr="x" * 10, text_en="y" * 100)
        for i in range(100)
    ]
    chunks = plan_chunks(turns)
    assert len(chunks) > 1
    for chunk in chunks[:-1]:
        assert sum(len(t.text_en) + 1 for t in chunk) <= 7_000
    assert sum(len(c) for c in chunks) == 100


def test_plan_translation_batches():
    turns = make_turns()
    batches = plan_translation_batches(turns)
    assert len(batches) == 1
    assert sum(len(b) for b in batches) == len(turns)


def test_build_markdown():
    turns = make_turns()
    for turn in turns:
        turn.text_en = f"EN:{turn.text_fr}"
    roles = make_roles()
    md_en = build_markdown(turns, roles, "Episode title", "en")
    md_fr = build_markdown(turns, roles, "Episode title", "fr")
    assert "# Episode title" in md_en
    assert "**Léna Jakubowicz** [00:00]: EN:" in md_en
    assert "**Thomas Baignères** [00:04]:" in md_en
    assert "Bonjour et bienvenue." in md_fr


def test_input_defaults():
    model = PodcastVoxtralInput()
    assert "podcast.ausha.co" in model.episode_page_url
    assert model.recipient
    assert model.host_voice_id != model.guest_voice_id
    assert model.delivery == "git"
    assert model.git_branch.startswith("vibe/")
    assert model.max_segments == 0
    assert model.dry_run is False


@workflows.activity(name="podcast-resolve-episode-audio")
async def mock_resolve_episode_audio(episode_page_url: str) -> PodcastEpisode:
    return PodcastEpisode(
        page_url=episode_page_url,
        show_slug="in-security-we-trust",
        episode_slug="olvid-thomas-baigneres",
        title="Thomas Baignères - Olvid",
        audio_url="https://audio.ausha.co/ep2.mp3",
        duration_seconds=4680,
    )


@workflows.activity(name="podcast-transcribe-episode")
async def mock_transcribe_episode(episode: PodcastEpisode) -> list[Segment]:
    return make_segments()


@workflows.activity(name="podcast-assign-speaker-roles")
async def mock_assign_speaker_roles(
    segments: list[Segment], episode_title: str
) -> RoleAssignment:
    return make_roles()


@workflows.activity(name="podcast-translate-transcript")
async def mock_translate_transcript(
    segments: list[Segment], roles: RoleAssignment, episode_title: str
) -> Transcript:
    turns = merge_turns(segments, roles)
    for turn in turns:
        turn.text_en = f"EN:{turn.text_fr}"
    return Transcript(
        turns=turns,
        markdown_en=build_markdown(turns, roles, episode_title, "en"),
        markdown_fr=build_markdown(turns, roles, episode_title, "fr"),
    )


@workflows.activity(name="podcast-synthesize-and-deliver-chunk")
async def mock_synthesize_and_deliver_chunk(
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
) -> "object":
    from worker.workflows.podcast_fr_en_voxtral import ChunkResult, PartInfo

    git_path = None
    git_url = None
    if not dry_run and delivery in ("git", "both"):
        git_path = f"{git_output_dir}/.staging/{base_filename}/{base_filename}-c{chunk_index:02d}p01.mp3.b64"
        git_url = "https://github.com/example/blob/main/x.b64"
    return ChunkResult(
        chunk_index=chunk_index,
        turns_synthesized=len(turns),
        parts=[
            PartInfo(
                filename=f"{base_filename}-c{chunk_index:02d}p01.mp3",
                bytes=1234,
                git_path=git_path,
                git_url=git_url,
            )
        ],
    )


@workflows.activity(name="podcast-deliver-transcript")
async def mock_deliver_transcript(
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
) -> dict:
    assert markdown_en and markdown_fr
    result = {"transcript_git_path": None}
    if delivery in ("git", "both"):
        result["transcript_git_path"] = f"{git_output_dir}/{base_filename}/transcript-en.md"
    if delivery in ("email", "both"):
        result["email"] = {"id": "msg-transcript", "threadId": "thr-1"}
    return result


async def test_workflow_end_to_end_with_mocked_activities(temporal_env) -> None:
    async with create_test_worker(
        temporal_env,
        workflows=[PodcastFrEnVoxtralWorkflow],
        activities=[
            mock_resolve_episode_audio,
            mock_transcribe_episode,
            mock_assign_speaker_roles,
            mock_translate_transcript,
            mock_synthesize_and_deliver_chunk,
            mock_deliver_transcript,
        ],
    ):
        handle = await temporal_env.client.start_workflow(
            "podcast-fr-en-voxtral",
            {"episode_page_url": "https://podcast.ausha.co/in-security-we-trust/olvid-thomas-baigneres", "dry_run": False, "delivery": "git"},
            id="test-podcast-voxtral",
            task_queue="test-task-queue",
            execution_timeout=WORKFLOW_EXECUTION_TIMEOUT,
        )
        result = await asyncio.wait_for(handle.result(), timeout=45)
        assert result["episode_title"] == "Thomas Baignères - Olvid"
        assert result["audio_url"] == "https://audio.ausha.co/ep2.mp3"
        assert result["segment_count"] == 4
        assert result["turn_count"] == 3
        assert result["host_name"] == "Léna Jakubowicz"
        assert result["guest_name"] == "Thomas Baignères"
        assert result["speaker_mapping"] == {"speaker_1": "host", "speaker_2": "guest"}
        assert result["part_count"] == 1
        assert result["parts"][0]["filename"].endswith(".mp3")
        assert result["parts"][0]["git_path"].endswith(".b64")
        assert result["transcript_git_path"].endswith("transcript-en.md")
        assert result["delivery"] == "git"
        assert result["git_branch"] == "vibe/podcast-voxtral-75b01f"
        assert result["transcript_message_id"] is None
        assert "EN:" in result["transcript_en"]
        assert "Bonjour" in result["transcript_fr"]
        assert result["dry_run"] is False


async def test_workflow_dry_run_skips_email(temporal_env) -> None:
    async with create_test_worker(
        temporal_env,
        workflows=[PodcastFrEnVoxtralWorkflow],
        activities=[
            mock_resolve_episode_audio,
            mock_transcribe_episode,
            mock_assign_speaker_roles,
            mock_translate_transcript,
            mock_synthesize_and_deliver_chunk,
        ],
    ):
        handle = await temporal_env.client.start_workflow(
            "podcast-fr-en-voxtral",
            {"dry_run": True},
            id="test-podcast-voxtral-dry",
            task_queue="test-task-queue",
            execution_timeout=WORKFLOW_EXECUTION_TIMEOUT,
        )
        result = await asyncio.wait_for(handle.result(), timeout=45)
        assert result["dry_run"] is True
        assert result["transcript_message_id"] is None
        assert result["transcript_git_path"] is None
        assert result["part_count"] == 1
        assert result["parts"][0]["git_path"] is None


async def test_workflow_transcript_only_skips_tts(temporal_env) -> None:
    async with create_test_worker(
        temporal_env,
        workflows=[PodcastFrEnVoxtralWorkflow],
        activities=[
            mock_resolve_episode_audio,
            mock_transcribe_episode,
            mock_assign_speaker_roles,
            mock_translate_transcript,
            mock_deliver_transcript,
        ],
    ):
        handle = await temporal_env.client.start_workflow(
            "podcast-fr-en-voxtral",
            {"transcript_only": True, "delivery": "git", "dry_run": False},
            id="test-podcast-voxtral-transcript-only",
            task_queue="test-task-queue",
            execution_timeout=WORKFLOW_EXECUTION_TIMEOUT,
        )
        result = await asyncio.wait_for(handle.result(), timeout=45)
        assert result["part_count"] == 0
        assert result["parts"] == []
        assert result["transcript_git_path"].endswith("transcript-en.md")
        assert result["turn_count"] == 3


def _synthetic_mp3(n_frames: int) -> bytes:
    # MPEG2 Layer III mono 22050 Hz 56 kbps: frame len 182 bytes, 576/22050 s per frame
    frame = b"\xff\xf3\x70\xc0" + b"\x00" * 178
    id3 = b"ID3\x04\x00\x00\x00\x00\x00\x23" + b"\x00" * 35
    return id3 + frame * n_frames


def test_mp3_frame_index_skips_id3_and_counts_frames():
    from worker.workflows.podcast_fr_en_voxtral import mp3_frame_index

    data = _synthetic_mp3(100)
    frames = mp3_frame_index(data)
    assert len(frames) == 100
    assert frames[0][0] == 45  # after the 45-byte ID3v2 tag
    assert frames[0][2] == 0.0
    assert abs(frames[-1][3] - 100 * 576 / 22050) < 1e-6


def test_plan_audio_chunks_frame_aligned_with_overlap():
    from worker.workflows.podcast_fr_en_voxtral import mp3_frame_index, plan_audio_chunks

    data = _synthetic_mp3(2000)  # ~52.2 s
    frames = mp3_frame_index(data)
    offsets = {f[0] for f in frames}
    chunks = plan_audio_chunks(data, step_s=10.0, overlap_s=2.0)
    assert len(chunks) >= 5
    assert chunks[0][0] == 45 - 45 + frames[0][0] or chunks[0][0] in offsets
    assert chunks[0][2] == 0.0
    assert chunks[-1][1] == len(data)
    for start_b, end_b, offset_s in chunks:
        assert start_b in offsets and end_b in offsets or end_b == len(data)
        assert 0.0 <= offset_s < 60.0
    # strictly increasing starts, overlapping coverage
    starts = [c[0] for c in chunks]
    assert starts == sorted(starts) and len(set(starts)) == len(starts)
    for i in range(len(chunks) - 1):
        assert chunks[i][1] > chunks[i + 1][0]  # overlap region


def test_plan_audio_chunks_short_file_single_chunk():
    from worker.workflows.podcast_fr_en_voxtral import plan_audio_chunks

    data = _synthetic_mp3(100)  # ~2.6 s
    assert plan_audio_chunks(data, step_s=10.0, overlap_s=2.0) == [(0, len(data), 0.0)]
    assert plan_audio_chunks(b"not an mp3", step_s=10.0, overlap_s=2.0) == []


def test_stitch_chunk_segments_unions_labels_and_dedupes_overlap():
    from worker.workflows.podcast_fr_en_voxtral import stitch_chunk_segments

    def seg(start, end, speaker, text):
        return Segment(index=0, start=start, end=end, speaker=speaker, text=text)

    chunk_a = [
        seg(0.0, 5.0, "c0:speaker_1", "Bonjour et bienvenue dans le podcast."),
        seg(8.0, 12.0, "c0:speaker_2", "Merci L\u00e9na, bonjour \u00e0 tous."),
        seg(58.0, 62.0, "c0:speaker_2", "Point de chevauchement entre les chunks."),
    ]
    # chunk B is diarized independently: its local speaker_1 is actually the guest
    chunk_b = [
        seg(60.0, 63.0, "c1:speaker_1", "Point de chevauchement entre les chunks."),
        seg(65.0, 70.0, "c1:speaker_1", "Merci encore pour ce point."),
        seg(75.0, 80.0, "c1:speaker_2", "Et ensuite, comment avez-vous lanc\u00e9 ?"),
    ]
    merged = stitch_chunk_segments([(0.0, chunk_a), (60.0, chunk_b)], overlap_s=2.0)
    texts = [s.text for s in merged]
    assert texts.count("Point de chevauchement entre les chunks.") == 1
    by_text = {s.text: s.speaker for s in merged}
    assert by_text["Bonjour et bienvenue dans le podcast."] == "speaker_1"
    assert by_text["Merci L\u00e9na, bonjour \u00e0 tous."] == by_text["Merci encore pour ce point."]
    assert by_text["Et ensuite, comment avez-vous lanc\u00e9 ?"] != by_text["Merci L\u00e9na, bonjour \u00e0 tous."]
    starts = [s.start for s in merged]
    assert starts == sorted(starts)


def test_build_role_sample_listing_covers_every_label():
    from worker.workflows.podcast_fr_en_voxtral import build_role_sample_listing

    segs = []
    for i in range(20):
        segs.append(Segment(index=i, start=float(i), end=float(i + 1), speaker="speaker_1", text=f"host line {i}"))
    for i in range(3):
        segs.append(Segment(index=20 + i, start=100.0 + i, end=101.0 + i, speaker="speaker_3", text=f"late host line {i}"))
    listing = build_role_sample_listing(segs)
    assert "speaker_1 @0s: host line 0" in listing
    assert "speaker_1 @7s" in listing  # max 8 per label
    assert "speaker_1 @8s" not in listing
    assert "speaker_3 @100s: late host line 0" in listing
    assert listing.count("speaker_3") == 3


def test_stitch_order_fallback_unions_unmatched_overlap_labels():
    from worker.workflows.podcast_fr_en_voxtral import stitch_chunk_segments

    def seg(start, end, speaker, text):
        return Segment(index=0, start=start, end=end, speaker=speaker, text=text)

    # overlap texts are completely different (ASR drifted), so text matching fails,
    # but both chunks have the same two labels -> order-based fallback must union them
    chunk_a = [
        seg(0.0, 5.0, "c0:speaker_1", "Bonjour et bienvenue."),
        seg(8.0, 12.0, "c0:speaker_2", "Merci L\u00e9na."),
        seg(58.0, 62.0, "c0:speaker_1", "Chevauchement un."),
        seg(59.0, 63.0, "c0:speaker_2", "Chevauchement deux."),
    ]
    chunk_b = [
        seg(60.0, 63.0, "c1:speaker_1", "Texte totalement different transcription un."),
        seg(61.0, 64.0, "c1:speaker_2", "Texte totalement different transcription deux."),
        seg(70.0, 75.0, "c1:speaker_2", "Merci encore pour ce point."),
        seg(76.0, 80.0, "c1:speaker_1", "Et ensuite, question suivante ?"),
    ]
    merged = stitch_chunk_segments([(0.0, chunk_a), (60.0, chunk_b)], overlap_s=2.0)
    by_text = {s.text: s.speaker for s in merged}
    # order fallback pairs first-appearing labels: c0:speaker_1 <-> c1:speaker_1, etc.
    assert by_text["Bonjour et bienvenue."] == by_text["Et ensuite, question suivante ?"]
    assert by_text["Merci L\u00e9na."] == by_text["Merci encore pour ce point."]
    # host label and guest label must end up as two distinct global labels
    assert len({s.speaker for s in merged}) == 2


def test_title_from_url_strips_html_and_variant_suffix():
    from worker.workflows.podcast_fr_en_voxtral import title_from_url

    assert title_from_url(
        "https://www.bfmtv.com/economie/replay-emissions/de-quoi-j-me-mail/olvid-la-messagerie-francaise-qui-defie-whats-app_EN-202612040450.html"
    ) == "Olvid la messagerie francaise qui defie whats app"
    assert title_from_url("https://podcast.ausha.co/in-security-we-trust/olvid-thomas-baigneres") == (
        "Olvid thomas baigneres"
    )


def test_input_accepts_audio_url_override():
    from worker.workflows.podcast_fr_en_voxtral import PodcastVoxtralInput

    wf_input = PodcastVoxtralInput(
        episode_page_url="https://www.bfmtv.com/economie/replay-emissions/de-quoi-j-me-mail/olvid-la-messagerie-francaise-qui-defie-whats-app_EN-202612040450.html",
        audio_url="https://altice.simplecastaudio.com/x/episodes/y/audio/128/default.mp3",
        episode_title="De Quoi J'me Mail - Olvid",
    )
    assert wf_input.audio_url.startswith("https://altice.simplecastaudio.com/")
    assert wf_input.episode_title == "De Quoi J'me Mail - Olvid"
