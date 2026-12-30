# pausemenu.css

**五套有游戏菜单味道的网页主题。HTML 不变，一个 CSS 文件，不用 JavaScript。**

[在线演示](https://jeffyqwang.github.io/pausemenu.css/) · [示例教程页](https://jeffyqwang.github.io/pausemenu.css/guide.html) · [设计笔记](docs/design-notes.zh-CN.md) · [English](README.md)

![演示：同一个页面在 midnight、heist、channel、hud、gilded 五套主题之间切换](docs/demo.gif)

换主题不只是换颜色：版式、列表编号、形状和装饰都会变，HTML 一个字不用改。

![其中四套并排：heist、channel、hud、gilded](docs/themes.png)

## 怎么用

下载 [`pausemenu.css`](pausemenu.css)（压缩后约 10 KB），引入就行：

```html
<link rel="stylesheet" href="pausemenu.css">

<body class="pm" data-theme="midnight">
  <main class="pm-page">
    <h2 class="pm-title">最新文章</h2>
    <ol class="pm-list">
      <li><a href="/post"><small>随笔</small><strong>标题</strong><time>2026-12-22</time></a></li>
    </ol>
    <a class="pm-btn pm-primary" href="/start">开始</a>
  </main>
</body>
```

换主题只要改 `data-theme`。

## 五套主题

| `data-theme` | 样子 | 适合 | 字体 |
|---|---|---|---|
| `midnight` | 一种蓝，斜切色块，超大斜体数字，一弯黄月亮 | 博客、个人站 | Rajdhani |
| `heist` | 黑白红，歪贴纸，网点 | 活动页、作品集、短文案 | Anton |
| `channel` | 黄配黑，电视屏幕，警戒胶带 | 兴趣页面、好玩的小工具 | Rajdhani |
| `hud` | 细线，细字，角括号 | 数据面板、文档 | Exo 2 |
| `gilded` | 近黑底上一种金色，衬线字，罗马数字 | 长文、读书笔记 | Cinzel、Noto Serif |

不附带字体。这些字体在 Google Fonts 上都能免费用，[`index.html`](index.html) 里有一行链接可以全部加载；不加载就用系统字体。中文和日文会按主题选用系统里的粗体、细体或衬线体。

## 组件

| 类名 | 是什么 |
|---|---|
| `pm-page` | 居中的一栏，自动留出各节间距 |
| `pm-bar`、`pm-brand`、`pm-nav`、`pm-switch` | 顶栏、站名、导航、分段切换。当前项用 `aria-current` 或 `aria-pressed="true"` 标出 |
| `pm-hero`、`pm-readout`、`pm-headline` | 头图区：大数字加标题 |
| `pm-title` | 小节标题 |
| `pm-list` | 带编号的链接列表，编号随主题变成 `01`、`LOG 01` 或 `I` |
| `pm-panel`、`pm-tag`、`pm-btn` | 面板、标签、按钮。主要的那个加 `pm-primary` |
| `pm-gauge` | 文字加原生 `<progress>` 进度条 |
| `pm-field`、`pm-check` | 表单项、勾选框 |
| `pm-prose` | 长文：标题、引用、表格、代码 |
| `pm-stack`、`pm-row`、`pm-split`、`pm-footer` | 排版辅助和页脚 |

每一个都在 [`index.html`](index.html) 里用到了，照着抄就行。

### 长页面

做教程、文档、讲解页用。[`guide.html`](guide.html) 是一个完整例子，带计算器。

![示例教程页的两套主题：heist 和 hud](docs/guide.png)

| 类名 | 是什么 |
|---|---|
| `pm-toc` | 停在顶部的目录条 |
| `pm-legend` | 图片的编号说明 |
| `pm-steps` | 时间线，宽屏横排，窄屏竖排 |
| `pm-flow`、`pm-step`、`pm-fork` | 能分叉的流程图，手机上箭头也不会指错 |
| `pm-bars` | 比较数值的长条，用 `--pm-value` 设 0 到 100 |
| `pm-note` | 读者不能错过的那一条 |
| `pm-fold` | 折叠段落，就是原生的 `<details>` |
| `pm-table` | 窄屏时每行变成一小块的表格，列名写在每格的 `data-label` 里 |
| `pm-stats`、`pm-choices` | 实时大数字、可以点选的卡片，做计算器用 |
| `pm-grid` | 等宽分栏 |

样式表本身不带 JavaScript。计算器和「你了解多少」的切换，是 `guide.html` 里的几行脚本。想让插图跟着主题变色，就在内联 SVG 里直接用变量：`fill="var(--pm-block)"`。

## 改成自己的

颜色和字体都是 CSS 变量：

```css
.pm[data-theme="midnight"] {
  --pm-accent: #ffb3d9;
  --pm-block: #b3186d;
}
```

## 使用须知

- 只有深色。
- 演示页的文字对比度不低于 4.5:1，大字不低于 3:1。键盘焦点始终可见；系统设置了减少动态效果时，过渡动画会关掉。
- 在 Chrome 里按 1280 和 390 px 两种宽度检查过，**还没在 Firefox 和 Safari 里检查**。用到的 `:is()`、`:where()`、`isolation`、`clip-path`，现在的主流浏览器都支持。
- 请给 `<html>` 写上 `lang`，中文和日文才会显示各自的字形。

`node tests/check.mjs` 会用本机的 Chrome 检查两个页面、五套主题的对比度、横向溢出和文字截断，并保存截图，不需要装别的东西。

## 来源

气氛来自角色扮演和科幻游戏的菜单。所有 CSS 和形状都是为这个项目写的，不含任何游戏的 logo、角色、截图、图标或字体，与任何游戏或发行商无关。

## 许可证

[MIT](LICENSE)
