"""Check a downloaded blog-dist against its commit and generated pages."""

import gzip
import json
import sys
from pathlib import Path
from urllib.parse import unquote
from xml.etree import ElementTree


def check_links(label, links, expected):
    actual = {unquote(link) for link in links}
    if actual != expected or len(actual) != len(links):
        raise SystemExit(
            f"{label} 链接不一致，缺少 {sorted(expected - actual)}，"
            f"多出 {sorted(actual - expected)}，重复 {len(links) - len(actual)} 项"
        )
    print(f"{label} 通过，共 {len(actual)} 项")


def verify(root, commit):
    if (root / "__build.txt").read_bytes() != f"{commit}\n".encode():
        raise SystemExit(f"__build.txt 与提交 {commit} 不一致")
    print(f"网页包提交号已确认 {commit}")

    pages = {
        "/" + page.relative_to(root).as_posix().removesuffix("index.html")
        for page in root.rglob("index.html")
    }
    posts = {path for path in pages if path.startswith("/posts/")}
    rss = ElementTree.parse(root / "rss.xml")
    site = rss.findtext("channel/link", "").rstrip("/")
    if not site.startswith("https://"):
        raise SystemExit("RSS 中缺少有效的 HTTPS 站点地址")
    links = [item.findtext("link", "") for item in rss.findall("channel/item")]
    check_links("RSS 文章", links, {site + path for path in posts})

    maps = list(root.glob("sitemap-[0-9]*.xml"))
    index = ElementTree.parse(root / "sitemap-index.xml")
    entries = [loc.text for loc in index.findall("{*}sitemap/{*}loc")]
    check_links("站点地图索引", entries, {f"{site}/{path.name}" for path in maps})
    urls = [
        loc.text
        for path in maps
        for loc in ElementTree.parse(path).findall("{*}url/{*}loc")
    ]
    check_links("站点地图页面", urls, {site + path for path in pages})

    search = root / "pagefind"
    languages = json.loads((search / "pagefind-entry.json").read_bytes())["languages"]
    fragments = []
    for path in (search / "fragment").glob("*.pf_fragment"):
        # Pagefind prefixes the decompressed JSON with its format marker.
        data = gzip.decompress(path.read_bytes()).removeprefix(b"pagefind_dcd")
        fragments.append(json.loads(data)["url"])
    if sum(lang["page_count"] for lang in languages.values()) != len(fragments):
        raise SystemExit("Pagefind 声明的页面总数与搜索片段数量不一致")
    check_links("Pagefind 收录页面", fragments, posts | {"/about/"})


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit("用法：python3 scripts/verify-blog-dist.py <解压目录> <完整提交号>")
    verify(Path(sys.argv[1]), sys.argv[2])
