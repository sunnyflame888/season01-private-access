# Season 01 Private Access — 第一季私人通行证营销战略策划书

小程序私域销售 + 会员邀请码增长方案

## 如何打开

1. 直接双击 `index.html` 在浏览器中打开
2. 推荐使用 Chrome / Edge / Firefox
3. 页面为单文件 Web Deck，无需服务器

## 如何导出 PDF

1. 在浏览器中打开 `index.html`
2. 按 `Ctrl + P`（Mac: `Cmd + P`）
3. 目标打印机选择"另存为 PDF"
4. 建议设置：
   - 纸张：A4
   - 边距：默认
   - 背景图形：**勾选**（保留深色页面背景）
   - 缩放：默认（100%）
5. 每个章节会独立成页，导航栏在打印时自动隐藏

## 如何修改文字内容

1. 打开 `index.html`
2. 每个章节以 `<section class="deck" id="sXX">` 标记
3. 直接修改对应章节内的文字
4. 英文标题在 `deck__title-en` 类中
5. 中文标题在 `deck__title-cn` 类中
6. 引用文字在 `deck__quote` 类中

## 如何替换图片

1. 将图片放入 `assets/images/` 目录
2. 在 `index.html` 中找到对应位置
3. 替换 `product-card__placeholder` 区域为 `<img>` 标签：
   ```html
   <img src="assets/images/your-image.jpg" alt="描述" style="width:100%; height:120px; object-fit:cover;">
   ```
4. 封面背景图同理替换

## 文件结构

```
season01-private-access/
├── index.html          # 主页面（18 个章节）
├── css/
│   ├── style.css       # 视觉系统：颜色、字体、布局、组件
│   └── print.css       # 打印/PDF 导出逻辑
├── js/
│   └── main.js         # 导航高亮、滚动交互、决策卡状态切换
├── assets/
│   └── images/         # 图片资源目录
└── README.md           # 本文件
```

## CSS 修改指南

### 颜色系统
在 `css/style.css` 顶部的 `:root` 变量中修改：
- `--c-black` / `--c-ink`：深色文字和背景
- `--c-bone` / `--c-white`：浅色背景
- `--c-olive`：主强调色（深橄榄绿）
- `--c-gold`：次强调色（金棕色）
- `--c-rule`：分隔线颜色

### 字体系统
在 `:root` 变量中修改：
- `--font-display`：标题字体（默认 Georgia + Noto Serif SC）
- `--font-body`：正文字体（默认系统字体 + Noto Sans SC）
- `--font-mono`：等宽字体（默认 JetBrains Mono）

### 字号
在 `:root` 变量中修改 `--fs-xs` 到 `--fs-4xl`

### 组件样式
- 卡片：`.card` / `.tier-card` / `.product-card` / `.kpi-card` / `.decision-card`
- 流程图：`.flow` / `.flow-step`
- 时间轴：`.timeline` / `.timeline__phase`
- 引用：`.deck__quote`
- Do/Don't 对照：`.compliance`

## print.css 如何影响导出

- `@media print` 规则仅在打印/PDF 时生效
- 自动隐藏导航栏和返回顶部按钮
- 每个 `.deck` / `.cover` / `.closing` 强制分页（`page-break-after: always`）
- 卡片和表格设置 `page-break-inside: avoid` 防止截断
- 深色页面保留背景色（需勾选"背景图形"选项）
- 字号在打印时适当缩小以适应 A4 页面

## 后续如何扩展页面

1. 在 `index.html` 中复制一个 `<section class="deck">` 块
2. 修改 `id`（如 `s19`）和章节编号
3. 在导航 `.nav__links` 中添加对应链接
4. 在 `css/style.css` 中如需新组件样式，按 BEM 命名添加
5. 在 `css/print.css` 中确保新组件有 `page-break-inside: avoid`

## 已知限制

1. 深色页面在打印时需要勾选"背景图形"选项才能正确显示
2. 部分浏览器打印预览可能对 CSS Grid 布局有细微差异
3. 决策卡片的状态切换不会在 PDF 中保留（仅交互功能）
4. 手机端浏览时部分复杂布局（架构图、闭环图）会简化为单列
5. 中文连字和排版细节依赖浏览器和系统字体支持

## 检查清单

- [ ] 18 个章节页面完整
- [ ] 顶部导航可跳转且高亮当前章节
- [ ] 打印预览无严重截断
- [ ] 无 TRAE AI 水印或生成标识
- [ ] 无蓝紫科技风配色
- [ ] 无促销廉价感
- [ ] 会员机制、奖励机制完整
- [ ] 90 天执行计划完整
- [ ] KPI 指标体系完整
- [ ] 合规与风险控制完整
- [ ] 合伙人决策事项完整
