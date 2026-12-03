#!/usr/bin/env python3
"""Assemble staged base64 MP3 parts into one clean, player-friendly MP3.

The podcast-fr-en-voxtral workflow pushes audio parts to git as `.b64` files
(the github_app MCP channel is text-only). This script decodes the parts in
filename order, concatenates them, strips stray mid-file ID3v2 tags left by
the per-turn TTS files, and writes a single proper Xing header so players
report the real total duration instead of the first part's duration.

Usage:
    python3 tools/assemble_podcast_mp3.py --parts-dir DIR --output out.mp3
    python3 tools/assemble_podcast_mp3.py --parts a.b64 b.b64 --output out.mp3
"""

import argparse
import base64
import struct
import sys
from pathlib import Path

BITRATES = {
    1: [None, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, None],
    2: [None, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, None],
}
SAMPLERATES = {3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000]}


def id3v2_size(buf: bytes, i: int) -> int:
    return (
        ((buf[i + 6] & 0x7F) << 21)
        | ((buf[i + 7] & 0x7F) << 14)
        | ((buf[i + 8] & 0x7F) << 7)
        | (buf[i + 9] & 0x7F)
    )


def parse_frame(buf: bytes, i: int, n: int):
    """Return (frame_len, samples, samplerate, version, channel_mode) or None."""
    if i + 4 > n or buf[i] != 0xFF or (buf[i + 1] & 0xE0) != 0xE0:
        return None
    b1, b2, b3 = buf[i + 1], buf[i + 2], buf[i + 3]
    ver = (b1 >> 3) & 0x3
    layer = (b1 >> 1) & 0x3
    br_idx = (b2 >> 4) & 0xF
    sr_idx = (b2 >> 2) & 0x3
    pad = (b2 >> 1) & 0x1
    ch = (b3 >> 6) & 0x3
    if layer != 1 or br_idx in (0, 15) or sr_idx == 3:
        return None
    br = BITRATES[1 if ver == 3 else 2][br_idx] * 1000
    sr = SAMPLERATES[ver][sr_idx]
    flen = (144 * br // sr + pad) if ver == 3 else (72 * br // sr + pad)
    samples = 1152 if ver == 3 else 576
    return flen, samples, sr, ver, ch


def side_info_size(version: int, channel_mode: int) -> int:
    if version == 3:
        return 17 if channel_mode == 3 else 32
    return 9 if channel_mode == 3 else 17


def clean_stream(data: bytes):
    """Strip all ID3v2 tags except a leading one.

    Returns (audio, frames, seconds, lead_id3, first_header).
    """
    n = len(data)
    pos = 0
    lead_id3 = b""
    if data[:3] == b"ID3":
        size = id3v2_size(data, 0)
        lead_id3 = data[: 10 + size]
        pos = 10 + size
    audio = bytearray()
    frames = 0
    seconds = 0.0
    first_header = None
    i = pos
    skipped = 0
    while i < n - 4:
        if data[i : i + 3] == b"ID3":
            i += 10 + id3v2_size(data, i)
            continue
        parsed = parse_frame(data, i, n)
        if parsed is None:
            skipped += 1
            i += 1
            continue
        flen, samples, sr, ver, ch = parsed
        if first_header is None:
            first_header = data[i : i + 4]
        audio += data[i : i + flen]
        frames += 1
        seconds += samples / sr
        i += flen
    if skipped:
        print(f"warning: skipped {skipped} non-frame bytes", file=sys.stderr)
    return bytes(audio), frames, seconds, lead_id3, first_header


def build_xing_frame(first_header: bytes, frames: int, stream_bytes: int) -> bytes:
    b1, b2, b3 = first_header[1], first_header[2], first_header[3]
    ver = (b1 >> 3) & 0x3
    br_idx = (b2 >> 4) & 0xF
    sr_idx = (b2 >> 2) & 0x3
    pad = (b2 >> 1) & 0x1
    ch = (b3 >> 6) & 0x3
    br = BITRATES[1 if ver == 3 else 2][br_idx] * 1000
    sr = SAMPLERATES[ver][sr_idx]
    flen = (144 * br // sr + pad) if ver == 3 else (72 * br // sr + pad)
    frame = bytearray(first_header)
    frame += b"\x00" * side_info_size(ver, ch)
    frame += b"Xing"
    frame += struct.pack(">I", 0x0007)  # flags: frames | bytes | TOC
    frame += struct.pack(">I", frames)
    frame += struct.pack(">I", stream_bytes)
    frame += bytes(((i * 256) // 100) & 0xFF for i in range(100))
    assert len(frame) <= flen, (len(frame), flen)
    frame += b"\x00" * (flen - len(frame))
    return bytes(frame)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--parts", nargs="*", default=None, help="explicit .b64 part files, in order")
    ap.add_argument("--parts-dir", default=None, help="directory with .b64 parts (sorted by name)")
    ap.add_argument("--output", required=True, help="output .mp3 path")
    args = ap.parse_args()

    if args.parts:
        part_paths = [Path(p) for p in args.parts]
    elif args.parts_dir:
        part_paths = sorted(Path(args.parts_dir).glob("*.b64"))
    else:
        ap.error("pass --parts or --parts-dir")
    if not part_paths:
        ap.error("no .b64 parts found")

    blob = bytearray()
    for p in part_paths:
        blob += base64.b64decode(p.read_bytes())
    print(f"decoded {len(part_paths)} parts, {len(blob)} bytes")

    audio, frames, seconds, lead_id3, first_header = clean_stream(bytes(blob))
    print(f"audio frames: {frames}, duration: {seconds:.1f}s = {seconds / 60:.1f} min")
    xing = build_xing_frame(first_header, frames, len(audio))
    out = lead_id3 + xing + audio
    Path(args.output).write_bytes(out)
    print(f"wrote {args.output} ({len(out)} bytes, Xing header for {frames} frames)")


if __name__ == "__main__":
    main()
