# 2026 年度大赏的编辑说明

本目录就是这篇专题的全部源文件。专题使用 **Markdown 文件里的普通 HTML + CSS**，没有专属 Astro 组件，也没有固定的奖项模板。

```text
2026/
├── index.md       文章元数据、全部可见文字、页面结构和配图引用
├── style.css      颜色、字体、布局、手机适配
├── cover.svg      可编辑封面源文件（文字、图片、裁切框分层）
├── cover.webp     网页使用的封面导出图
├── _export-cover.mjs  将 SVG 导出为 WebP
├── images/        本篇使用的全部作品配图
├── _EDITING.md    本说明，不会作为文章发布
└── _verify.mjs    本篇的内容完整性检查，不会作为文章发布
```

## 改文字或删除英文装饰

直接在 `index.md` 搜索网页上的文字。例如搜索 `THE SWEETEST EVERYDAY`，会看到：

```html
<span>THE SWEETEST EVERYDAY</span>
```

删除这一行，就删除了这句英文。改其他标题、短评、正文也是直接修改本文件；不需要再去 `src/components/` 找配置。

正文已经写成 HTML 段落。普通段落用 `<p>文字</p>`，加粗用 `<strong>文字</strong>`，链接用 `<a href="地址">文字</a>`。HTML 区块内部直接写 `**加粗**` 不会自动变成粗体。

## 图片与 CSS 怎么关联

文件开头直接引用同目录的样式：

```html
<link rel="stylesheet" href="./style.css">
```

每个奖项的图片与正文就在同一个 `<section>` 中，图片明确指定文件：

```html
<img src="./images/amairo-chocolata.webp" alt="あまいろショコラータ作品配图">
```

换图可以替换图片文件，或修改 `src`。如果新图片尺寸不同，也应更新图片标签的 `width` 和 `height`。修改封面时，文件顶部的 `image` 字段与封面 `<img>` 的 `src` 要对应；首页分类封面配置在 `src/content/categories/galgame-awards.md`。

站点的通用资源加载器会把这些相对路径转换成可发布的资源地址，并将 CSS 链接放进网页头部。目录中的 CSS 和图片都会随构建发布；不要编辑 `dist/` 里的生成文件。

## 编辑封面

封面的可编辑源文件是同目录的 `cover.svg`。背景、五张作品原图、矩形裁切框、分隔线、标题和年份都有独立对象，图层也已命名；图片以内嵌 PNG 保存，打开 SVG 不需要另找素材。文字保留为文字对象，没有转成轮廓。没有使用图片生成模型。

用 SVG 编辑器打开 `cover.svg`，可选择文字修改内容，也可移动、缩放图片或调整裁切框。字体使用 Windows 常见的宋体（SimSun）、Times New Roman 和 Arial；如果编辑设备缺少字体，在编辑器中选择相应的本地字体后再导出。

网页使用的是 `cover.webp`。修改并保存 SVG 后，在项目根目录用项目的 Node 环境运行：

```powershell
node "src/content/posts/GalGame年度大赏/2026/_export-cover.mjs"
```

脚本只把当前 SVG 导出成 1920 × 1080 的 WebP，不会重新生成布局或覆盖 SVG。也可以在图片编辑器里导出同名 WebP；保持尺寸不变即可。文章封面与首页分类封面都会使用更新后的 `cover.webp`。

## 改布局、奖项数量或记录列表

`style.css` 控制视觉效果，`index.md` 控制 HTML 结构。六个奖项都直接写在文档里，可分别修改、增删或调整顺序。导航链接的 `href="#comfort"` 与对应区块的 `id="comfort"` 要一致。

16 篇全年记录也是本篇内的 HTML 卡片，形成这次年度回顾的快照；不再依赖组件自动拼接。新增记录时手动增加卡片、更新数量。`_verify.mjs` 会检查本篇当前的六项奖项、年度记录与链接；主动调整奖项数量时同步修改这里的预期。

明年的文章可以完全重新设计：在另一目录创建自己的 `index.md`、CSS 和图片，不需要沿用今年的类名、奖项或排列。

## 本地预览与发布

在项目根目录运行 `pnpm dev`，然后用浏览器打开终端显示的地址。编辑器的普通 Markdown 预览不会运行站点的资源加载器，最终效果以浏览器预览为准。

发布前运行 `pnpm check`、`pnpm build`、`pnpm verify`。提交并推送到 `master` 后，GitHub Actions 自动部署。
