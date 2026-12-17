"""Package the current StockLens dashboard only."""
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
WEBSITE = ROOT / "website"
PRODUCT_ASSETS = (
    "dashboard.css", "event-dashboard.mjs", "event-ranking.mjs",
    "market-csv.mjs", "news-ai.mjs", "request-context.mjs", "universe.mjs",
)

def build():
    target = ROOT / ".site"
    if target.exists():
        shutil.rmtree(target)
    (target / "research").mkdir(parents=True)
    for name in (".nojekyll", "index.html"):
        shutil.copyfile(WEBSITE / name, target / name)
    for name in PRODUCT_ASSETS:
        shutil.copyfile(WEBSITE / "research" / name, target / "research" / name)
    print("Static site ready in .site")

if __name__ == "__main__":
    build()

