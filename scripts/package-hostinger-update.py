"""Package a code-only Hostinger update from the production build.

Run after `npm run build`. Existing artwork in public_html/assets is retained.
Use --all when a release adds or changes public images or other static assets.
"""

from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile
import argparse

parser = argparse.ArgumentParser()
parser.add_argument("output", type=Path)
parser.add_argument("--all", action="store_true", help="Include every built asset")
parser.add_argument("--include", action="append", default=[], help="Also include this folder of dist, such as assets/reviews")
args = parser.parse_args()

dist = Path(__file__).resolve().parents[1] / "dist"
if not (dist / "index.html").is_file():
    raise SystemExit("Production build missing: run npm run build first")

code_suffixes = {".html", ".js", ".css", ".xml", ".php", ".txt", ".json", ".md", ".svg"}
files = [p for p in dist.rglob("*") if p.is_file() and (args.all or p.suffix.lower() in code_suffixes or p.name == ".htaccess" or any(p.is_relative_to(dist / folder) for folder in args.include))]
args.output.parent.mkdir(parents=True, exist_ok=True)
with ZipFile(args.output, "w", ZIP_DEFLATED, compresslevel=9) as archive:
    for file in sorted(files):
        archive.write(file, file.relative_to(dist).as_posix())
print(f"Packaged {len(files)} files: {args.output} ({args.output.stat().st_size:,} bytes)")
