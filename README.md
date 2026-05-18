<div align="center">

# Just ShowHomePage

**Homepage Showcase Design / 首页展示设计画廊**

[![Pages](https://img.shields.io/badge/GitHub%20Pages-Live-38bdf8?style=flat-square)](https://just-agent.github.io/Just-ShowHomePage/)
[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square)](https://vite.dev/)
[![Case](https://img.shields.io/badge/Case-Agent--Job--Interview-f97316?style=flat-square)](https://harzva.github.io/Agent-Job-Interview/interview/)

一个专门收集首页展示方式的 UI 画廊。第一版全部围绕真实项目  
**Agent-Job-Interview** 展开：公司、岗位、题库、来源、同步状态都来自实际应用场景。

[在线预览](https://just-agent.github.io/Just-ShowHomePage/) ·
[真实应用场景](https://harzva.github.io/Agent-Job-Interview/interview/) ·
[DeepSeek 页面](https://harzva.github.io/Agent-Job-Interview/interview/#/deepseek)

<img src="assets/readme/homepage-gallery.png" alt="Just ShowHomePage preview" width="920" />

</div>

## 展示方式

| # | 中文名称 | English term | 适合场景 |
|---|---|---|---|
| 01 | 主题预览轮播 | Theme Preview Carousel | 展示多套首页视觉方向 |
| 02 | 岗位流动展示带 | Company Job Marquee | 表达实时更新、数据接入 |
| 03 | 信息拼图 | Bento Grid | 首屏聚合核心数据和入口 |
| 04 | 公司墙 | Company Wall / Logo Cloud | 稳定展示公司或品牌列表 |
| 05 | 岗位看板预览 | Job Board Preview | 让用户直接看到真实内容 |
| 06 | 公司对比表 | Comparison Table | 对比岗位数、题库数、来源 |
| 07 | 同步更新流 | Timeline Feed | 展示自动化同步过程 |
| 08 | 岗位能力矩阵 | Radar / Matrix | 表达岗位分布和能力象限 |
| 09 | 焦点推荐卡 | Spotlight Cards | 聚焦少量关键入口 |
| 10 | 技能图谱 | Skill Graph / Knowledge Map | 连接岗位、技能和题库 |
| 11 | 搜索优先首页 | Search First / Command Palette | 信息量大时快速定位 |
| 12 | 城市分布 | Location Distribution | 展示岗位地域集中度 |
| 13 | 堆叠卡片 | Stacked Cards | 移动端浏览和轻量展示 |
| 14 | 滚动叙事 | Scrollytelling | 解释抓取、标注、绑定、路线 |

## 真实应用关系

这个仓库负责展示 **Homepage Showcase Design** 的各种表达方式；  
[Agent-Job-Interview](https://harzva.github.io/Agent-Job-Interview/interview/) 负责真实业务：Agent / 大模型岗位、官方来源、题库绑定和自动同步。

每个展示模块都有“查看真实应用”按钮，会跳转到 Agent-Job-Interview 的 GitHub Pages：

- 首页展示和公司入口：`/interview/`
- DeepSeek 岗位页：`/interview/#/deepseek`
- 小米岗位页：`/interview/#/xiaomi`
- 通用题库：`/interview/#/general`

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
