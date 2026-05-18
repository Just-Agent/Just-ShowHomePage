# Homepage Quality Checklist · v0.6.0

用于检查 Just‑ShowHomePage 的最终首页候选是否真正达到可发布质量。

## 1. 首屏

- [ ] 一句话价值主张足够清晰，3 秒内能看懂项目用途。
- [ ] CTA 不超过 2 个主按钮，主次关系明显。
- [ ] 首屏视觉不是装饰，而是在解释产品能力。
- [ ] 首屏动效不会遮挡文字或降低可读性。

## 2. 动效

- [ ] 动效优先使用 transform / opacity。
- [ ] 不依赖大视频和外部重型素材。
- [ ] 支持 `prefers-reduced-motion`。
- [ ] hover、active、focus-visible、copy feedback 都有反馈。
- [ ] 移动端不会触发过度 hover/tilt 交互。

## 3. 信息架构

- [ ] Hero 后面立刻出现 demo / proof / source-backed evidence。
- [ ] 关键模块顺序是：价值主张 → 产品演示 → 使用场景 → 可信背书 → 开始使用。
- [ ] 每个 section 都能独立表达一个用户问题。
- [ ] README、报告和页面源码互相对应。

## 4. 移动端

- [ ] 360px 宽度下没有横向滚动。
- [ ] 底部 dock 不遮挡主要内容。
- [ ] 所有按钮高度适合触控。
- [ ] 首屏文案不会挤压主视觉。

## 5. 开源发布

- [ ] 无未授权品牌素材、字体、图片、视频。
- [ ] 官方来源只用于研究标注和效果复刻说明。
- [ ] package.json / README / CHANGELOG 版本一致。
- [ ] smoke test 能检查数量、来源、动效降级和核心交互。
