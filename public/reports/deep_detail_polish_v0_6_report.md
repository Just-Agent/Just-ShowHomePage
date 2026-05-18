# Just‑ShowHomePage · v0.6.0 Deep Detail Polish Report

本轮不再增加首页数量，仍然保持 150 个 homepage 设计页面，目标是把上一版从“能看”继续推进到“像一个可发布的设计系统”。

## 本轮覆盖范围

- 覆盖 150 / 150 个设计页面。
- 每页新增 v0.6 深度细节区块。
- 每页新增首屏运行质感条：Paint / Motion / Mobile / Source。
- 每页新增上一页 / 下一页 / 返回索引导航。
- 全局新增 ⌘K / Ctrl+K 命令面板。
- 全局新增浮动工具：打开命令面板、回到顶部。
- 全局新增 active anchor section feedback。
- 强化移动端 safe-area dock，避免底部刘海/手势区域遮挡。
- 强化 loader 容错：window load 与 timeout 双保险，防止 file:// 或慢加载卡住。
- 更新 smoke test，检查 150 页 v0.6 标记、runtime-strip、deep-polish、page-flow、命令面板和报告。

## 这轮为什么重要

上一版已经完成了大规模页面生成和基础 polish，但真实开源首页还需要：

1. **可浏览性**：150 个页面不能靠文件夹一个个点，必须有索引、过滤、上一页下一页和命令面板。
2. **可合并性**：每个页面要明确哪些效果可以复制到主站，而不是只有视觉展示。
3. **移动端手感**：底部 dock、safe-area、触控按钮和动效降级都要考虑。
4. **真实发布心智**：需要有验收清单、质量报告、自动测试和版本记录。

## 新增交互

- `⌘K` / `Ctrl+K`：打开命令面板。
- `/`：在设计索引中聚焦搜索框。
- `Esc`：关闭命令面板或清空索引搜索。
- 浮动 `↑`：回到顶部。
- source callout 内可复制官方来源 URL。

## 建议下一步

不建议继续增加数量。下一步应该从 150 个页面中挑 3–5 个最适合 Just‑ShowHomePage 的方向，合并为真正的生产主页：

- Apple / Tesla 类：适合产品发布型强首屏。
- Stripe / Vercel 类：适合开发者工具与基础设施叙事。
- GitHub / Linear 类：适合开源项目、开发工作流、Agent-native 工具。
- Perplexity / Glean 类：适合搜索入口、知识库、RAG/Agent 产品。
- Figma / Framer 类：适合设计感、模板墙、作品展示。
