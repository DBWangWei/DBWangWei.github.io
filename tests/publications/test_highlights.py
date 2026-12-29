"""Check the editorial cards against the public bibliography and built site."""

import json
import re
import subprocess
from html import unescape
from pathlib import Path

import yaml


def test_publication_highlights(tmp_path):
    site = tmp_path / "built"
    subprocess.run(["mkdocs", "build", "--site-dir", str(site)], check=True)
    source = Path("data/publications")
    cache = json.loads((source / "publications.cache.json").read_text(encoding="utf-8"))
    records = {record["id"]: record for record in cache["records"]}
    pairs = yaml.safe_load((source / "highlights.yml").read_text(encoding="utf-8"))[
        "pairs"
    ]
    used = set()

    for page in Path("docs").rglob("*.md"):
        marker = re.search(
            r"<!-- paper-pairs: (.+?) -->", page.read_text(encoding="utf-8")
        )
        if not marker:
            continue
        keys = marker[1].split()
        used.update(keys)
        dest = site / page.relative_to("docs").with_suffix("")
        home = page == Path("docs/index.md")
        html = ((site if home else dest) / "index.html").read_text(encoding="utf-8")
        assert "<!-- paper-pairs:" not in html
        urls = re.findall(r'<a class="study-link" href="([^"]+)"', html)
        ids = [paper for key in keys for paper in pairs[key]["papers"]]
        assert len(ids) == len(set(ids)) == 2 * len(keys)
        assert [unescape(url) for url in urls] == [
            records[paper]["url"] for paper in ids
        ]
        assert html.count('<section class="study-card"') == len(keys)
        if home:
            assert len(keys) == 3
            year = re.search(r"Latest accepted papers <span>(\d+)</span>", html)[1]
            assert all(str(records[key]["year"]) == year for key in ids)
    assert used == set(pairs)

    guide = site / "intro/topics/index.html"
    assert guide.read_bytes() == Path("docs/intro/topics/index.html").read_bytes()
    anchors = re.findall(r'"anchor":"(pub-[a-z0-9-]+)"', guide.read_text(encoding="utf-8"))
    assert anchors and len(anchors) == len(set(anchors))
    homepage = (site / "index.html").read_text(encoding="utf-8")
    assert 'href="intro/topics/"' in homepage and 'href="intro/topics/?view=jigsaw"' in homepage
    for name in ("matrix.svg", "jigsaw.svg"):
        assert (guide.parent / name).is_file()
    assert 'href="weiw-photo.jpg"' in homepage and 'src="weiw-photo.jpg"' not in homepage
    for width in (480, 720, 1080):
        photo = f"assets/weiw-{width}.webp"
        assert photo in homepage and (site / photo).stat().st_size < (site / "weiw-photo.jpg").stat().st_size

    for name, count in [
        ("publications", "all_count"),
        ("publications_selected", "selected_count"),
    ]:
        html = (site / "intro" / name / "index.html").read_text(encoding="utf-8")
        entries = re.findall(r'class="pub-entry" [^>]*data-venue="([^"]+)"', html)
        assert len(entries) == cache["summary"][count]
        options = re.findall(r'<option value="([^"]+)">', html)
        assert sorted(options) == sorted(set(entries))
        ids = set(re.findall(r'id="(pub-[a-z0-9-]+)"', html))
        links = re.findall(r'href="\.\./topics/\?paper=(pub-[a-z0-9-]+)"', html)
        assert sorted(links) == sorted(ids.intersection(anchors))
        if name == "publications":
            assert set(anchors) <= ids
