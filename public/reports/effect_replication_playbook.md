# Effect Replication Playbook

## 目标

把“看起来像大厂首页”的感觉拆成可执行的工程要素：布局、动效、层级、交互、响应式和来源标注。

## 五层复刻法

1. **Structure**：先复刻信息架构。Hero、CTA、产品演示、证据、功能、转化区的顺序要像。
2. **Rhythm**：复刻滚动节奏。不要每块都一样重，要有强弱、留白和密度变化。
3. **Motion**：复刻动效机制。使用 reveal、marquee、mesh、tilt、counter、tabs、terminal、network 等机制。
4. **Surface**：复刻材质感。玻璃、阴影、边框、高光、渐变、噪点、网格背景都要统一。
5. **Usability**：复刻可用性。移动端、键盘焦点、reduced motion、加载状态和清晰 source annotation。

## 合并到 Just-ShowHomePage 的建议

- 主首页不要一次堆满 150 个效果，选 1 个主视觉 + 2 个 proof 模块 + 1 个设计索引入口。
- `assets/homepage150.css` 和 `assets/homepage150.js` 可作为临时设计系统。
- `/designs/` 可作为公开 showcase：证明项目不是单页 demo，而是 homepage effect library。
