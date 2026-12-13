# Copies content/*.md into assets/content.js so index.html also works when opened from disk.
import json, pathlib
root = pathlib.Path(__file__).parent
pages = {p.stem: p.read_text(encoding="utf-8") for p in sorted((root / "content").glob("*.md"))}
(root / "assets/content.js").write_text("window.CONTENT=" + json.dumps(pages) + ";\n", encoding="utf-8")
