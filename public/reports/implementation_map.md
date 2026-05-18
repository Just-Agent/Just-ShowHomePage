# Implementation Map for Just-ShowHomePage

## Recommended merge strategy

1. 先把 `src/index.html`、`assets/homepage150.css`、`assets/homepage150.js` 作为新主页候选放到当前仓库的 Pages 根目录或 `docs/` 目录。
2. 把 `designs/` 放到 `gallery/` 或 `examples/homepage-gallery/`，作为官网灵感库。
3. README 顶部加入：
   - Live Demo
   - 150 homepage references
   - Motion pattern taxonomy
   - Source annotation and originality statement
4. GitHub Actions 加一个静态检查：运行 `python scripts/smoke.py`，防止页面数量、来源标注、reduced-motion 支持被破坏。
5. 选出 3 个最佳路线做真正主站：
   - Developer/agent route: GitHub + Vercel + Linear + Cursor + Supabase
   - Premium visual route: Apple + Stripe + Framer + Webflow + Canva
   - AI platform route: OpenAI + Anthropic + Hugging Face + Cloudflare + Shopify agent commerce

## Suggested final homepage sections

1. Hero: one sentence positioning Just-ShowHomePage as an agent-native homepage showcase.
2. Live product demo: animated browser frame showing source → design → deploy.
3. 150 gallery: searchable cards.
4. Motion taxonomy: 10 families with examples.
5. Source report: explain research boundary.
6. GitHub CTA: star, fork, open issue, deploy with Pages.
