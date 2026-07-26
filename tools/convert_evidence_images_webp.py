from pathlib import Path

from PIL import Image


ROOT = Path(r"D:\DEV\DesarrolloWeb\Astro.js\portafolio-JB\public\evidencias")


def main():
    converted = []
    for source in sorted(ROOT.iterdir()):
        if not source.is_file() or source.suffix.lower() not in {".jpg", ".jpeg", ".png"}:
            continue
        destination = source.with_suffix(".webp")
        with Image.open(source) as image:
            has_alpha = "A" in image.getbands()
            if has_alpha:
                image.save(destination, "WEBP", lossless=True, method=6)
            else:
                image.convert("RGB").save(destination, "WEBP", quality=88, method=6)
        converted.append((source.name, destination.name, source.stat().st_size, destination.stat().st_size))
    print("ORIGEN\tWEBP\tANTES_MB\tDESPUES_MB")
    for before, after, size_before, size_after in converted:
        print(f"{before}\t{after}\t{size_before / 1_048_576:.2f}\t{size_after / 1_048_576:.2f}")


if __name__ == "__main__":
    main()
