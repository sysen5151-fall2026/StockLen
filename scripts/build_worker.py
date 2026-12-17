"""Embed the StockLens site and data routes in a dependency-free Worker module."""
import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def main(source, target):
    types = {".html": "text/html", ".css": "text/css", ".mjs": "text/javascript"}
    paths = sorted(path for path in source.rglob("*") if path.is_file() and path.suffix in types)
    assets = {"/" + path.relative_to(source).as_posix(): [types[path.suffix], path.read_text(encoding="utf-8")] for path in paths}
    provider = (ROOT / "server" / "market-api.mjs").read_text(encoding="utf-8")
    shared = (ROOT / "website" / "research" / "news-ai.mjs").read_text(encoding="utf-8")
    provider = provider.replace("import { containedAnalysis, projectAiEvidence } from '../website/research/news-ai.mjs';\n", "", 1)
    context = (ROOT / "website" / "research" / "request-context.mjs").read_text(encoding="utf-8")
    provider = provider.replace("import { RESEARCH_POLICY, configurationIdFor, readResearchContext, bindResearchResponse } from '../website/research/request-context.mjs';\n", "", 1)
    universe = (ROOT / "website" / "research" / "universe.mjs").read_text(encoding="utf-8")
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(context + "\n" + shared + "\n" + provider + "\n" + universe + "\nconst buildCommit = " + json.dumps(os.environ.get("STOCKLENS_BUILD_COMMIT", "local-unpinned")) + ";\nconst assets = " + json.dumps(assets) + """
const api = createMarketApi(universe);
export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname === '/api/build-version' && request.method === 'GET') {
      return Response.json({commit:buildCommit}, {headers:{'Cache-Control':'no-store'}});
    }
    const result = await api(request, env);
    if (result) return result;
    const path = new URL(request.url).pathname;
    const asset = assets[path === '/' ? '/index.html' : path];
    if (!asset) return new Response('Not found', { status: 404 });
    return new Response(asset[1], {
      headers: { 'Content-Type': asset[0] + '; charset=utf-8', 'X-Content-Type-Options': 'nosniff' },
    });
  },
};
""", encoding="utf-8")


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]))


