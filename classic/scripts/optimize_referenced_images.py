"""Convert every referenced JPEG/PNG in the legacy site to WebP.

This script deliberately does not delete source files. It converts, verifies,
rewrites top-level HTML references, and writes a manifest. Source deletion is a
separate, post-validation step so a failed conversion cannot damage the site.
"""

from __future__ import annotations

import argparse
from html.parser import HTMLParser
import json
from pathlib import Path
import re

from PIL import Image, ImageOps


SITE_ROOT = Path(__file__).resolve().parents[1]
IMAGE_ROOT = (SITE_ROOT / "assets" / "images").resolve()
MANIFEST_PATH = SITE_ROOT / "image_conversion_manifest.json"
CONVERTIBLE_SUFFIXES = {".jpg", ".jpeg", ".png"}


class ImageReferenceParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.references: set[str] = set()

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attributes = dict(attrs)
        if tag in {"img", "source"}:
            source = attributes.get("src")
            if source:
                self.references.add(source)
        style = attributes.get("style") or ""
        self.references.update(
            re.findall(r"url\(['\"]?([^'\")]+)", style)
        )


def is_inside(path: Path, parent: Path) -> bool:
    try:
        path.relative_to(parent)
        return True
    except ValueError:
        return False


def collect_references(html_files: list[Path]) -> set[str]:
    references: set[str] = set()
    for html_file in html_files:
        parser = ImageReferenceParser()
        parser.feed(html_file.read_text(encoding="utf-8"))
        references.update(
            reference
            for reference in parser.references
            if reference.startswith("assets/images/")
        )
    return references


def convert(source: Path, destination: Path, max_width: int, quality: int) -> dict:
    preserve_losslessly = (
        "qrcode" in {part.lower() for part in source.parts}
        or source.stem.lower().startswith("logo")
    )
    temporary = destination.with_name(destination.name + ".tmp")
    temporary.parent.mkdir(parents=True, exist_ok=True)

    with Image.open(source) as opened:
        image = ImageOps.exif_transpose(opened)
        mode = "RGBA" if "A" in image.getbands() else "RGB"
        image = image.convert(mode)
        if image.width > max_width:
            height = round(image.height * max_width / image.width)
            image = image.resize((max_width, height), Image.Resampling.LANCZOS)
        save_options = {"format": "WEBP", "method": 6}
        if preserve_losslessly:
            save_options["lossless"] = True
        else:
            save_options["quality"] = quality
        image.save(temporary, **save_options)

    with Image.open(temporary) as verified:
        verified.verify()
    with Image.open(temporary) as verified:
        width, height = verified.size
        if width <= 0 or height <= 0 or verified.format != "WEBP":
            raise ValueError(f"Invalid WebP output: {temporary}")

    temporary.replace(destination)
    return {
        "source": source.relative_to(SITE_ROOT).as_posix(),
        "destination": destination.relative_to(SITE_ROOT).as_posix(),
        "source_bytes": source.stat().st_size,
        "destination_bytes": destination.stat().st_size,
        "width": width,
        "height": height,
        "lossless": preserve_losslessly,
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--max-width", type=int, default=1600)
    parser.add_argument("--quality", type=int, default=78)
    args = parser.parse_args()

    html_files = sorted(SITE_ROOT.glob("*.html"))
    references = collect_references(html_files)
    convertible = sorted(
        reference
        for reference in references
        if Path(reference).suffix.lower() in CONVERTIBLE_SUFFIXES
    )
    if not convertible:
        recovered: list[dict] = []
        for reference in sorted(references):
            if Path(reference).suffix.lower() != ".webp":
                continue
            destination = (SITE_ROOT / reference).resolve()
            if not is_inside(destination, IMAGE_ROOT) or not destination.exists():
                continue
            with Image.open(destination) as image:
                image.verify()
            with Image.open(destination) as image:
                width, height = image.size
            for source in destination.parent.iterdir():
                if (
                    source.is_file()
                    and source.stem == destination.stem
                    and source.suffix.lower() in CONVERTIBLE_SUFFIXES
                ):
                    recovered.append(
                        {
                            "source": source.relative_to(SITE_ROOT).as_posix(),
                            "destination": destination.relative_to(SITE_ROOT).as_posix(),
                            "source_bytes": source.stat().st_size,
                            "destination_bytes": destination.stat().st_size,
                            "width": width,
                            "height": height,
                            "lossless": (
                                "qrcode" in {part.lower() for part in source.parts}
                                or source.stem.lower().startswith("logo")
                            ),
                        }
                    )
        if not recovered:
            print("No referenced JPEG or PNG files require conversion.")
            return
        payload = {
            "site_root": str(SITE_ROOT),
            "count": len(recovered),
            "source_bytes": sum(entry["source_bytes"] for entry in recovered),
            "destination_bytes": sum(entry["destination_bytes"] for entry in recovered),
            "recovered_after_conversion": True,
            "entries": recovered,
        }
        MANIFEST_PATH.write_text(
            json.dumps(payload, ensure_ascii=False, indent=2),
            encoding="utf-8",
            newline="\n",
        )
        print(f"Recovered {len(recovered)} source mappings.")
        print(f"Manifest: {MANIFEST_PATH.relative_to(SITE_ROOT)}")
        return

    manifest: list[dict] = []
    replacements: dict[str, str] = {}
    destinations: set[Path] = set()
    for reference in convertible:
        source = (SITE_ROOT / reference).resolve()
        destination = source.with_suffix(".webp")
        if not is_inside(source, IMAGE_ROOT) or not is_inside(destination, IMAGE_ROOT):
            raise ValueError(f"Refusing path outside image root: {source}")
        if not source.exists():
            raise FileNotFoundError(source)
        if destination in destinations:
            raise ValueError(f"Destination collision: {destination}")
        destinations.add(destination)
        entry = convert(source, destination, args.max_width, args.quality)
        manifest.append(entry)
        replacements[reference] = entry["destination"]
        print(
            f"{entry['source']} -> {entry['destination']}  "
            f"{entry['source_bytes'] / 1024:.0f} KB -> "
            f"{entry['destination_bytes'] / 1024:.0f} KB"
        )

    for html_file in html_files:
        original = html_file.read_text(encoding="utf-8")
        updated = original
        for source, destination in replacements.items():
            updated = updated.replace(source, destination)
        if updated != original:
            html_file.write_text(updated, encoding="utf-8", newline="\n")

    remaining = [
        source
        for source in replacements
        if any(source in html_file.read_text(encoding="utf-8") for html_file in html_files)
    ]
    if remaining:
        raise RuntimeError(f"References were not fully rewritten: {remaining}")

    payload = {
        "site_root": str(SITE_ROOT),
        "count": len(manifest),
        "source_bytes": sum(entry["source_bytes"] for entry in manifest),
        "destination_bytes": sum(entry["destination_bytes"] for entry in manifest),
        "entries": manifest,
    }
    MANIFEST_PATH.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2),
        encoding="utf-8",
        newline="\n",
    )
    print(f"Manifest: {MANIFEST_PATH.relative_to(SITE_ROOT)}")


if __name__ == "__main__":
    main()
