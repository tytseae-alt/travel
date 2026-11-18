#!/usr/bin/env python3
"""Download verified Wikimedia Commons photos into images/places/<id>/N.jpg"""
import subprocess
import time
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "images" / "places"
MANIFEST = Path(__file__).resolve().parent / "photo_manifest.tsv"


def main():
    ROOT.mkdir(parents=True, exist_ok=True)
    lines = [ln.strip() for ln in MANIFEST.read_text().splitlines() if ln.strip() and not ln.startswith("#")]
    counts = {}
    ok = fail = 0
    for line in lines:
        place, fname = line.split("|", 1)
        counts[place] = counts.get(place, 0) + 1
        n = counts[place]
        outdir = ROOT / place
        outdir.mkdir(parents=True, exist_ok=True)
        out = outdir / f"{n}.jpg"
        url = (
            "https://commons.wikimedia.org/wiki/Special:FilePath/"
            + urllib.parse.quote(fname)
            + "?width=1400"
        )
        subprocess.run(
            ["curl", "-sL", "-A", "Mozilla/5.0", "--max-time", "90", "-o", str(out), url],
            check=False,
        )
        head = out.read_bytes()[:8] if out.exists() else b""
        if head.startswith(b"\xff\xd8") or head.startswith(b"\x89PNG"):
            print(f"OK {place}/{n}.jpg")
            ok += 1
        else:
            print(f"FAIL {place}/{n} <- {fname[:70]}")
            if out.exists():
                out.unlink()
            fail += 1
            counts[place] -= 1
        time.sleep(0.12)

    # reindex
    for place_dir in sorted(ROOT.iterdir()):
        if not place_dir.is_dir():
            continue
        files = sorted(
            [p for p in place_dir.glob("*.jpg")],
            key=lambda p: int(p.stem) if p.stem.isdigit() else 999,
        )
        tmp = []
        for i, p in enumerate(files, 1):
            t = place_dir / f"_tmp_{i}.jpg"
            p.rename(t)
            tmp.append(t)
        for i, p in enumerate(tmp, 1):
            p.rename(place_dir / f"{i}.jpg")
        print(f"{place_dir.name}: {len(tmp)} photos")

    print(f"\nDONE ok={ok} fail={fail}")


if __name__ == "__main__":
    main()
