"""Build the editorial paper pairs in Markdown from the site's publication cache."""

import json
import re
from html import escape

import yaml
from publications_lib import DATA_DIR, DEFAULT_CACHE

MARKER = re.compile(r"^<!-- paper-pairs: ([a-z0-9 -]+) -->$", re.MULTILINE)
VENUES = {
    "IEEE Transactions on Knowledge and Data Engineering": "TKDE",
    "Mechanical Systems and Signal Processing": "MSSP",
    "Proceedings of the VLDB Endowment": "PVLDB",
    "Science China Information Sciences": "SCIS",
    "The VLDB Journal": "VLDB Journal",
}


def paper_link(record, copy, *, show_year):
    """One row, one destination. Keep full bibliographic titles available on hover."""
    title, summary = copy
    url = record["url"]
    if not url or not url.startswith("https://"):
        raise ValueError(f"Missing HTTPS paper link for {record['id']}")
    venue = VENUES.get(record["venue"], record["venue"])
    if show_year:
        venue += f" · {record['year']}"
    summary = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", escape(summary))
    return (
        f'<a class="study-link" href="{escape(url)}" title="{escape(record["title"])}">'
        f'<span class="study-line"><strong>{escape(title)}</strong>'
        f'<span class="study-meta">{escape(venue)} ↗</span></span>'
        f'<span class="study-summary">{summary}</span></a>'
    )


def on_page_markdown(markdown, page, **kwargs):
    if "<!-- paper-pairs:" not in markdown:
        return markdown

    data = yaml.safe_load((DATA_DIR / "highlights.yml").read_text(encoding="utf-8"))
    cache = json.loads(DEFAULT_CACHE.read_text(encoding="utf-8"))
    records = {row["id"]: row for row in cache["records"]}

    def render(match):
        cards = []
        for name in match[1].split():
            group = data["pairs"][name]
            first, second = group["papers"]
            rows = [
                paper_link(
                    records[key], data["papers"][key], show_year=not page.is_homepage
                )
                for key in (first, second)
            ]
            cards.append(
                f'<section class="study-card" id="{name}">'
                f"<h3>{escape(group['question'])}</h3>{''.join(rows)}</section>"
            )
        return "\n".join(cards)

    return MARKER.sub(render, markdown)
