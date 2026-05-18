<div align="center">

# Just ShowHomePage

**Homepage Showcase Design / 首页展示设计画廊**

[![Pages](https://img.shields.io/badge/GitHub%20Pages-Live-38bdf8?style=flat-square)](https://just-agent.github.io/Just-ShowHomePage/)
[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square)](https://vite.dev/)
[![Case](https://img.shields.io/badge/Case-Agent--Job--Interview-f97316?style=flat-square)](https://harzva.github.io/Agent-Job-Interview/interview/)

接入 `just-showhomepage-150` 的 150 个首页效果原型，再把真实项目所需的表达收敛成 **18 个稳态 homepage 模式**。  
第一版仍围绕真实项目 **Agent-Job-Interview** 展开：公司、岗位、题库、来源、同步状态都来自实际应用场景。

[在线预览](https://just-agent.github.io/Just-ShowHomePage/) ·
[150 效果库](https://just-agent.github.io/Just-ShowHomePage/150/) ·
[可搜索设计索引](https://just-agent.github.io/Just-ShowHomePage/designs/) ·
[真实应用场景](https://harzva.github.io/Agent-Job-Interview/interview/) ·
[DeepSeek 页面](https://harzva.github.io/Agent-Job-Interview/interview/#/deepseek)

<img src="assets/readme/homepage-gallery.png" alt="Just ShowHomePage preview" width="920" />

</div>

## 收尾优化

- 本地仓库位置已迁到：`D:\study\code\0ai\产品\07-mobile-app\Just-ShowHomePage`。
- 接入参考包：`D:\study\code\0ai\产品\07-mobile-app\just-showhomepage-150`。
- 150 个静态原型随 Vite `public/` 一起发布：`/150/`、`/designs/`、`/reports/`、`/data/`、`/review/`。
- 从 24 个偏“效果清单”的模式，收敛为 **18 个更适合落地的首页结构**。
- 删除重复表达：合并 ticker / conveyor / coverflow / 旋转类展示。
- 修复细节：移动端横向溢出、3D 卡片遮字、轨道元素重叠、滚动区域撑宽。
- 保留 **20 个 AI / Coding 首页参考样本**，并新增 **150 个跨行业 homepage effect replicas** 的搜索库。
- README 中每个展示方式保留实际网页截图，方便在 GitHub 首页直接比较。

## 150 效果库

<img src="assets/readme/homepage-150-pack.png" alt="Just ShowHomePage 150 effect library" width="920" />

| 入口 | 说明 |
|---|---|
| [150 效果库入口](https://just-agent.github.io/Just-ShowHomePage/150/) | 从参考包迁入的主入口，展示整体研究包。 |
| [可搜索设计索引](https://just-agent.github.io/Just-ShowHomePage/designs/) | 150 个首页原型，可按来源、行业和效果类型检索。 |
| [研究报告](https://just-agent.github.io/Just-ShowHomePage/reports/homepage_150_research_report.md) | 150 个公开 homepage 的来源、模式、动效和复制边界。 |
| [合并 shortlist](https://just-agent.github.io/Just-ShowHomePage/reports/final_merge_shortlist.md) | 更适合反哺主站的 Apple、Stripe、GitHub、Vercel、Linear、Perplexity、Cursor 等候选。 |

## 展示方式

| Preview | # | 中文名称 / English term | 适合场景 |
|---|---:|---|---|
| <img src="assets/readme/patterns/01-clarity-hero.png" width="220" alt="清晰命题首屏" /> | 01 | **清晰命题首屏**<br />Clarity Hero | 先讲清产品价值，再给用户主要行动。 |
| <img src="assets/readme/patterns/02-product-console.png" width="220" alt="产品界面主视觉" /> | 02 | **产品界面主视觉**<br />Product Console Hero | 用真实界面证明可用性，适合开发者工具和数据产品。 |
| <img src="assets/readme/patterns/03-prompt-composer.png" width="220" alt="输入优先首页" /> | 03 | **输入优先首页**<br />Prompt / Search First | 搜索、问答、题库类产品的第一行动入口。 |
| <img src="assets/readme/patterns/04-logo-strip.png" width="220" alt="来源 Logo 展示带" /> | 04 | **来源 Logo 展示带**<br />Source Logo Strip | 展示数据来源、合作方和生态接入。 |
| <img src="assets/readme/patterns/05-bento-grid.png" width="220" alt="信息拼图" /> | 05 | **信息拼图**<br />Bento Grid | 聚合指标、入口和更新信息。 |
| <img src="assets/readme/patterns/06-workflow-steps.png" width="220" alt="任务流步骤" /> | 06 | **任务流步骤**<br />Workflow Steps | 解释 Agent 如何从数据进入行动。 |
| <img src="assets/readme/patterns/07-job-board.png" width="220" alt="岗位看板预览" /> | 07 | **岗位看板预览**<br />Job Board Preview | 让用户立即看到真实内容。 |
| <img src="assets/readme/patterns/08-comparison-table.png" width="220" alt="公司对比表" /> | 08 | **公司对比表**<br />Comparison Table | 对比岗位数、题库数、来源和同步日期。 |
| <img src="assets/readme/patterns/09-proof-wall.png" width="220" alt="证据墙" /> | 09 | **证据墙**<br />Proof Wall | 把数字、来源、同步记录集中成可信证明。 |
| <img src="assets/readme/patterns/10-audience-tiles.png" width="220" alt="人群入口卡" /> | 10 | **人群入口卡**<br />Audience Tiles | 给算法、工程、产品、校招等不同用户分流。 |
| <img src="assets/readme/patterns/11-timeline-feed.png" width="220" alt="同步更新流" /> | 11 | **同步更新流**<br />Timeline Feed | 让自动化同步过程可见。 |
| <img src="assets/readme/patterns/12-skill-map.png" width="220" alt="技能图谱" /> | 12 | **技能图谱**<br />Skill Map | 表达岗位、技能、题库之间的关系。 |
| <img src="assets/readme/patterns/13-location-distribution.png" width="220" alt="城市分布" /> | 13 | **城市分布**<br />Location Distribution | 展示岗位地域集中度。 |
| <img src="assets/readme/patterns/14-theme-lab.png" width="220" alt="主题实验室" /> | 14 | **主题实验室**<br />Theme Lab | 静态比较多套视觉方向。 |
| <img src="assets/readme/patterns/15-vertical-stream.png" width="220" alt="垂直岗位流" /> | 15 | **垂直岗位流**<br />Vertical Job Stream | 克制表达实时更新，hover 可暂停。 |
| <img src="assets/readme/patterns/16-three-d-deck.png" width="220" alt="3D 叠层卡片" /> | 16 | **3D 叠层卡片**<br />3D Layered Deck | 增加空间记忆点，同时避免旋转遮字。 |
| <img src="assets/readme/patterns/17-ecosystem-orbit.png" width="220" alt="生态轨道" /> | 17 | **生态轨道**<br />Ecosystem Orbit | 展示数据源、能力和题库之间的关系。 |
| <img src="assets/readme/patterns/18-scrollytelling.png" width="220" alt="滚动叙事" /> | 18 | **滚动叙事**<br />Scrollytelling | 用滚动逐步解释复杂产品流程。 |

## 参考样本

| 产品 | 提炼方向 |
|---|---|
| [Claude](https://claude.ai/) | 极简命题 + 对话入口 |
| [Anthropic](https://www.anthropic.com/) | 研究叙事 + 信任感 |
| [OpenAI](https://openai.com/) | 品牌级 Hero + 产品入口 |
| [OpenAI Codex](https://openai.com/codex/) | 开发者任务流 |
| [GitHub Copilot](https://github.com/features/copilot) | IDE 场景证明 |
| [Microsoft Copilot](https://copilot.microsoft.com/) | 大按钮 + 多场景入口 |
| [Google Gemini](https://gemini.google.com/) | 输入优先 |
| [Cursor](https://cursor.com/) | 一句话命题 + 编辑器界面 |
| [Devin](https://devin.ai/) | AI 员工角色化 |
| [Perplexity](https://www.perplexity.ai/) | 搜索框首页 |
| [Mistral AI](https://mistral.ai/) | 企业能力矩阵 |
| [Cohere](https://cohere.com/) | 企业信任 + 用例导向 |
| [Hugging Face](https://huggingface.co/) | 社区内容墙 |
| [Replicate](https://replicate.com/) | API / 模型市场 |
| [Vercel AI](https://vercel.com/ai) | 代码片段 + 部署路径 |
| [LangChain](https://www.langchain.com/) | 平台架构图 |
| [Replit](https://replit.com/) | 从 idea 到 app |
| [Bolt](https://bolt.new/) | Prompt-to-app |
| [Windsurf](https://windsurf.com/) | Agent IDE 工作区 |
| [Meta AI](https://www.meta.ai/) | 消费级 AI 入口 |

## 本地开发

```bash
npm install
npm run dev
```

构建：

```bash
npm run build
```

> Windows 路径如果包含 `&`，本地 `npm run` 可能被 shell 误解析；可以直接调用 `node node_modules/vite/bin/vite.js build`。

## 部署

`.github/workflows/pages.yml` 会在 `main` 分支 push 时自动构建并部署到：

```text
https://just-agent.github.io/Just-ShowHomePage/
```
