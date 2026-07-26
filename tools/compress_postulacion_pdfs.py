"""Create send-ready PDF copies without touching originals.

Scanned pages are rasterized at a conservative resolution and encoded as JPEG.
If this does not reduce the file size, the source PDF is copied unchanged.
"""

from __future__ import annotations

import shutil
import subprocess
import tempfile
from argparse import ArgumentParser
from pathlib import Path

from PIL import Image


DEFAULT_SOURCE_ROOT = Path(r"E:\portafolio\postulacion")
DEFAULT_OUTPUT_ROOT = Path(r"D:\DEV\DesarrolloWeb\Astro.js\portafolio-JB\artifacts\PDF_Comprimidos_Postulacion")
POPPLER = Path(r"C:\Users\jonat\.cache\codex-runtimes\codex-primary-runtime\dependencies\native\poppler\Library\bin\pdftoppm.exe")
DPI = 170
JPEG_QUALITY = 84


def compressed_copy(source: Path, destination: Path) -> tuple[int, int, str]:
    destination.parent.mkdir(parents=True, exist_ok=True)
    before = source.stat().st_size
    with tempfile.TemporaryDirectory(prefix="pdf-compress-") as temp_dir:
        prefix = Path(temp_dir) / "page"
        subprocess.run(
            [str(POPPLER), "-jpeg", "-r", str(DPI), "-jpegopt", f"quality={JPEG_QUALITY},optimize=y,progressive=y", str(source), str(prefix)],
            check=True,
            capture_output=True,
        )
        pages = sorted(Path(temp_dir).glob("page-*.jpg"))
        if not pages:
            raise RuntimeError(f"No pages were rendered for {source}")
        images = []
        try:
            for page in pages:
                with Image.open(page) as image:
                    images.append(image.convert("RGB").copy())
            first, *rest = images
            first.save(destination, "PDF", save_all=True, append_images=rest, resolution=DPI)
        finally:
            for image in images:
                image.close()

    after = destination.stat().st_size
    if after >= before * 0.95:
        shutil.copy2(source, destination)
        return before, before, "original (no hubo reducción útil)"
    return before, after, "comprimido"


def main():
    parser = ArgumentParser()
    parser.add_argument("source", nargs="?", type=Path, default=DEFAULT_SOURCE_ROOT)
    parser.add_argument("output", nargs="?", type=Path, default=DEFAULT_OUTPUT_ROOT)
    args = parser.parse_args()
    source_root = args.source.resolve()
    output_root = args.output.resolve()
    if output_root.exists():
        shutil.rmtree(output_root)
    reports = []
    for source in sorted(source_root.rglob("*.pdf")):
        if output_root in source.parents:
            continue
        rel = source.relative_to(source_root)
        before, after, status = compressed_copy(source, output_root / rel)
        reports.append((rel.as_posix(), before, after, status))
    print("ARCHIVO\tANTES_MB\tDESPUES_MB\tESTADO")
    for path, before, after, status in reports:
        print(f"{path}\t{before / 1_048_576:.2f}\t{after / 1_048_576:.2f}\t{status}")
    print(f"TOTAL\t{sum(x[1] for x in reports) / 1_048_576:.2f}\t{sum(x[2] for x in reports) / 1_048_576:.2f}")


if __name__ == "__main__":
    main()
