"""Create the lightweight image set used by the iterated legacy website.

Only photographs reviewed for composition and file integrity are included.
The original App image archive is never modified.
"""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageOps


SITE_ROOT = Path(__file__).resolve().parents[1]

CURATED_IMAGES = {
    "update/meeting-briefing.webp": "2/中期开会/LJYL6270.JPG",
    "update/meeting-discussion.webp": "2/中期开会/LJYL6276.JPG",
    "update/cooperative-interview.webp": "2/辣椒合作社负责人/辣椒生产合作社负责人访谈 (1).JPG",
    "update/lake-water.webp": "乌梁素海/乌梁素海正式用/LJYL6326.JPG",
    "update/lake-birds.webp": "乌梁素海/乌梁素海正式用/LJYL6394.JPG",
    "update/lake-reeds.webp": "乌梁素海/乌梁素海正式用/LJYL6405.JPG",
    "update/lake-boat.webp": "乌梁素海/乌梁素海正式用/LJYL6412.JPG",
    "update/lake-exhibit.webp": "乌梁素海/乌梁素海正式用/LJYL6442.JPG",
    "update/lake-team.webp": "乌梁素海/乌梁素海正式用/LJYL6502.JPG",
}


def convert(source: Path, destination: Path, max_width: int, quality: int) -> None:
    if not source.exists():
        raise FileNotFoundError(source)

    destination.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(source) as image:
        image = ImageOps.exif_transpose(image).convert("RGB")
        if image.width > max_width:
            new_height = round(image.height * max_width / image.width)
            image = image.resize((max_width, new_height), Image.Resampling.LANCZOS)
        image.save(destination, "WEBP", quality=quality, method=6)

    print(f"{destination.relative_to(SITE_ROOT)}: {destination.stat().st_size / 1024:.0f} KB")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--app-images",
        type=Path,
        default=Path(r"D:\ustb-social-practice-app\images"),
    )
    parser.add_argument("--max-width", type=int, default=1920)
    parser.add_argument("--quality", type=int, default=82)
    args = parser.parse_args()

    output_root = SITE_ROOT / "assets" / "images"
    for output, relative_source in CURATED_IMAGES.items():
        convert(
            args.app_images / relative_source,
            output_root / output,
            args.max_width,
            args.quality,
        )


if __name__ == "__main__":
    main()
