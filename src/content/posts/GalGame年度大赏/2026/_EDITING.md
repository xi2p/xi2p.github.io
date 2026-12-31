# 2026 年度大赏的编辑说明

本篇的正文、布局、CSS、配图和封面源文件均在本目录。文章使用 Markdown 文件里的普通 HTML，不依赖专属 Astro 模板。

```text
2026/
├── index.md          元数据、全部正文、HTML 结构、图片与原文链接
├── style.css         排版、颜色、手机和深色模式
├── cover.svg         可编辑封面源文件
├── cover.webp        首页与分类入口使用的封面
├── _export-cover.mjs SVG → WebP 导出脚本
├── images/           本篇引用的作品原配图
├── _DESIGN.md        查询资料、旧版审视、修改理由和后续提示词
├── _EDITING.md       本说明，不作为文章发布
└── _verify.mjs       本篇的完整性检查
```

## 修改文字和链接

打开 `index.md`，直接搜索页面上的文字修改。例如搜索“真甜啊”，即可找到对应段落。没有另外藏在组件里的英文装饰、标题或短评配置。

HTML 段落用 `<p>文字</p>`，加粗用 `<strong>文字</strong>`，链接用 `<a href="地址">文字</a>`。HTML 区块内部的 `**文字**` 不会自动变成粗体。文件顶部的元数据与页面内的标题、日期各有明确文本，改标题或日期时保持两处一致。

## 图片、样式和布局的关联

文章开头直接引用同目录 CSS：

```html
<link rel="stylesheet" href="./style.css">
```

正文的图片与文字直接写在相邻区块中：

```html
<figure class="annual-figure">
  <img src="./images/amairo-chocolata.webp" alt="あまいろショコラータ" width="1280" height="800" loading="lazy">
</figure>
```

图片保持原始比例。换图片后应同时更新 `width`、`height` 和 `alt`。样式由 `style.css` 中相同的 class 名关联；站点的通用加载器只负责发布相对路径资源，不负责决定获奖作品。

正文采用阅读栏、并列短评和日期列表。anemoi 的音乐与原画奖合在一个图文段落中，两个奖名各有 `id` 和 `data-award`。导航的 `href="#music"` 与正文的 `id="music"` 对应，可自由调整结构，不必让每个奖项长得一样。

## 编辑封面

封面用于首页和分类入口；文章正文直接呈现作品感想，不再重复放一张海报。封面路径由文件顶部 `image: ./cover.webp` 指定；年度大赏分类封面也引用同一文件。

`cover.svg` 是可编辑源文件。背景、五张原图、标题、辅助线和奖名均有命名图层。原图以内嵌 PNG 保存，不需要额外找素材；文字仍为文字对象。所有配图保留原始比例，没有生成或重绘人物。

用 SVG 编辑器打开源文件即可修改文字、图片位置和大小。字体使用微软雅黑（Microsoft YaHei）和 Arial；编辑设备缺少字体时可在编辑器里选择本地字体。

保存 SVG 后，在项目根目录用项目的 Node 环境导出：

```powershell
node "src/content/posts/GalGame年度大赏/2026/_export-cover.mjs"
```

脚本只将当前 SVG 导出成 1920 × 1080 的 `cover.webp`，不会重新生成布局或覆盖 SVG。也可用图形编辑器导出同名、同尺寸的 WebP。

## 新增奖项和年度记录

在 `index.md` 里增删对应 HTML 即可。年度记录是本篇内按日期排列的固定列表；加入新记录后更新列表和数量。`_verify.mjs` 会核对当前六项结果、16 篇记录的完整归属和导航目标；主动改变奖项数量或导航时同步调整检查。

新的年度文章可以在新目录使用自己的 HTML、CSS 和封面，不必照搬今年的结构。整理文案时可以参考 `_DESIGN.md` 中的资料与提示词，优先使用自己的原始笔记，不补没有提供的个人经历。

## 预览与发布

在根目录运行 `pnpm dev`，以浏览器里的实际页面为准。普通 Markdown 预览不运行站点资源加载器。发布前运行 `pnpm check`、`pnpm build`、`pnpm verify`，提交并推送 `master` 后由 GitHub Actions 部署。
