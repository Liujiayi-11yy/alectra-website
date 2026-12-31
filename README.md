# Alectra.com — 英文官网（十五项主导航，全部独立页面）

按选定的 **01 · 深蓝蓝图（Precision Blueprint）** 方向制作。全英文、全无衬线字体，纯 HTML / CSS / JS，无构建步骤。

**线上地址：** https://liujiayi-11yy.github.io/alectra-website/

![Alectra.com 四页版总览](previews/overview.png)

本轮新增内容总览：`previews/upgrade-highlights.png`

## 网站页面（19 个独立 HTML 页面；15 个直接主导航入口 + 2 个行业子页 + 2 篇文章详情页）

| 文件 | 导航名称 | 内容 |
|---|---|---|
| `index.html` | Home | 首屏、认证标准、四大能力、数据带、六大行业、**Specialist Builds 三大工艺专题 + 六项 DFM checklist**、品牌摘要、CTA |
| `products.html` | Products | 12 个代表产品 + 分类筛选、四大制造能力规格表、**材料与表面处理指南（6 种 finish + 4 类基材 + solder mask 说明）**、三阶段产能 |
| `about.html` | About | 品牌首屏、发展历程、**Fuyong 工厂实景图集**、**六项认证与合规说明**、价值观、六道质量检验、五步制造流程 |
| `contact.html` | Contact | 直接联系方式、项目咨询表单、**Prototype / Pilot / Production 三阶段指引**、后续流程、**8 条 FAQ** |
| `faq.html` | FAQ | 5 个主题分区、10 条问答、5 张配图、热门问题卡和 Contact us CTA |
| `how-it-works.html` | How It Works | 6 步流程、每步标题 + 一句话 + 配图、Get a Quote CTA |
| `shipping.html` | Shipping | Shipping & Delivery：包装、交期、运费与 EXW/FOB 贸易条款、物流追踪四块内容；未确定事项写明以报价单为准 |
| `industries.html` | Industries | **Industries We Serve 总页**：6 个行业卡片（行业名 + 一句话 + 配图或图标），链接到两个行业子页及行业报价入口 |
| `industrial-control.html` | — | **Industrial Control PCB 子页**：行业用什么板、最在意什么、我们能做什么；底部 Get a Quote |
| `telecom-iot.html` | — | **Telecom & IoT PCB 子页**：行业用什么板、最在意什么、我们能做什么；底部 Get a Quote |
| `selection-guide.html` | Guides | **PCB Selection Guide 选型指南**：六项选择卡片 + 5 步选型路径 + 需求、层叠、材料、表面处理、组装、测试、RFQ 七大章节 + 对比表 + FAQ + 两篇推荐文章 |
| `blog.html` | Blog | **PCB Engineering Blog 博客首页**：最新文章 Hero、两篇带日期/阅读时长的文章卡片、编辑原则、选型指南引导 |
| `blog-pcb-surface-finish-selection.html` | — | 博客文章，**2026-12-15**：How to Choose a PCB Surface Finish（ENIG/HASL/OSP/浸银/浸锡/硬金软金对比） |
| `blog-pcb-stackup-harsh-environments.html` | — | 博客文章，**2026-12-30**：Designing a PCB Stackup for Harsh Environments（材料、层叠、铜平衡、热过孔、行业验证） |
| `price.html`（链接 `/price`） | Price | **PCB Price Calculator 报价器**：浏览器内实时计算，层数、板厚、尺寸、数量、表面处理；显示参考价 USD、价格区间、预计生产天数；可带参数跳转预填 Get a Quote 表单 |
| `privacy.html` | — | **Privacy Policy 隐私政策**：信息收集、用途、法律依据、共享、Calculator、Cookies、保留、安全、跨境、权利、儿童、第三方链接、变更与联系 |
| `terms.html` | — | **Terms of Service 服务条款**：网站使用、参考估价、报价、订单、客户文件与知识产权、付款、交期与交付、取消、售后、保证、责任限制、法规与争议解决 |
| `404.html` | — | **Custom 404 page**：Page not found、Back to Home、Get a Quote + 六个常用页面导航；绝对站内链接确保任意错误路径都能正常加载样式与链接 |
| `quote.html` | Quote | Get a Quote：数量、层数、尺寸、板厚、表面处理、交期、Gerber 文件和邮箱的 RFQ 表单，接入与 Contact 相同的提交渠道 |

十五个主导航入口共用同一套 Header（桌面 + 手机菜单均 15 项）和五栏 Footer；当前页面会在导航中高亮并带 `aria-current="page"`。Privacy、Terms、404 也已作为独立链接出现在桌面和手机菜单中。两个行业子页沿用同一套 Header / Footer，并在 Industries 项高亮；两篇文章页在 Blog 项高亮。

## 新增支持页面

- `faq.html` — **Frequently Asked Questions**：5 个主题分区、10 条问答、每区配图、顶部热门问题卡、底部 Contact us CTA。
- `how-it-works.html` — **How It Works**：六步流程（Inquiry → Quote → Prototype → Confirmation → Production → Shipping），每步一个标题 + 一句话 + 配图，底部 Get a Quote CTA。
- 两个页面都已加入全站 Header 桌面导航、手机菜单、Footer 的 Explore 栏、sitemap.xml 和 llms.txt。

另有 **Privacy Policy** 和 **Terms of Use** 两个法律/信任页面，从 Footer 的 Company 栏进入，也可直接打开 `privacy.html` / `terms.html`。它们不计入主导航。

## SEO 与分享优化（本轮新增）

- **Canonical 修正**：六个页面的 canonical、`og:url`、`og:image` 全部指向当前 GitHub Pages 最终 URL。以后若绑定 `alectra.com`，需要把这些地址同步改成自定义域名。
- **JSON-LD**：全站 `Organization` + `WebSite` + 页面类型；Products 增加 `OfferCatalog` 和 4 个 `Service`，内页增加 `BreadcrumbList`。
- **Sitemap**：`sitemap.xml` 包含 6 个正式页面 URL；`robots.txt` 声明 Sitemap 并屏蔽带 `?interest=` 的询价预填参数页。
- **Social preview**：每页新增 1200×630 的 `og:image`（`assets/img/og/`）和 Twitter Card 标签。
- **Meta**：Products description 从 181 字符缩到 143；新增 robots、author、og:site_name、og:locale。
- **内部链接清理**：主导航/Footer 的 Home 链接统一为 `./`；产品卡预填信息改用 `#interest=…&product=…` 的 URL fragment，不产生可爬取的 query 参数页；Sitemap 只列出干净 URL。旧的 `?interest=` 链接仍兼容。
- **AI 可读性**：仓库根目录有 `llms.txt`，概括主要页面和制造能力。它是可选项，不是 Google 排名因素。
- **性能细节**：预加载两款主要 woff2 字体；新增的厂图和材料图使用 WebP，并设置宽高与懒加载。

> GitHub Pages 项目站共享 `github.io` 的根域名，所以 `robots.txt` 只有在绑定独立域名后才能控制域名根目录；`https://liujiayi-11yy.github.io/alectra-website/robots.txt` 与 `sitemap.xml` 本身可访问。

## 交互功能

- **Products 筛选**：按 All / Industrial / IoT & Telecom / Consumer & Audio / Fabrication 筛选 12 张产品卡；`aria-pressed` 和状态文案同步。
- **产品关联询价**：产品卡的 “Request a quote” 用 URL fragment 带着 `interest` 和 `product` 跳到 Contact，自动滚到表单、选中需求并预填项目描述。
- **项目表单**：姓名、邮箱、项目描述必填校验；通过后由浏览器并行提交给 FormSubmit（发送到 `2280910143@qq.com`）和班级统一询盘系统（按真实姓名 `刘佳怡` 归属），页面内显示发送结果，不跳转、不打开邮件客户端。两者都确认接收才显示完整成功；邮箱已发送但班级系统未确认时显示黄色提示，避免访客重复提交；邮箱发送失败时显示红色提示并提供直接发邮件的备用链接。
- **质量检验 / FAQ**：原生 `<details>` 手风琴，一次展开一项；Contact 现在有 8 条 FAQ。
- **移动菜单**：原生 `<dialog>`，支持 Escape、焦点返回和锁定页面滚动。
- **动效**：首屏入场、滚动显现、数字递增、流程连线生长、图片悬停缩放；支持 `prefers-reduced-motion`。

## 品牌与字体

- Logo 为 **Alectra.com** 字标 + 自绘的电路风 “A” 图标。
- 站点正文全部为英文，没有中文文案，也没有使用任何衬线字体。
- 字体：**Space Grotesk**（标题）、**DM Sans**（正文）、**JetBrains Mono**（标签与数据），全部本地 woff2。

## 联系表单说明

当前是纯静态站，询盘通过 FormSubmit 的 AJAX 接口投递到 `2280910143@qq.com`，同时提交到班级统一询盘系统 `https://inquiry-proxy.cpu152650311.workers.dev/inquiry`，`source` 按站点所有者要求填真实姓名 `刘佳怡`（不使用数字站点编号）。全站公开的联系邮箱也已同步为该地址。点击 **Send inquiry** 后，页面会显示 Sending…，两个接收方都成功后显示 Thank you 并清空表单；邮箱成功但班级系统未确认时显示黄色提示；邮箱失败则显示错误提示和邮件备用链接。`assets/js/main.js` 负责校验、蜜罐检查、提交与状态展示。

**上线后首次启用：** 需要先打开 `2280910143@qq.com` 收件箱中 FormSubmit 发来的激活邮件并点击确认链接（检查垃圾邮件）。未激活期间提交会被 FormSubmit 暂存，激活后补发；激活是一次性的。若更改收件邮箱，需要重新激活。需要修改收件地址时，请同时更新 `contact.html` 的表单 `action`、公开的 `mailto:`/纯文本邮箱，以及 `assets/js/main.js` 中的 `INQUIRY_EMAIL`。

## 发布前请核对

页面里的能力、认证与数据（2–32 层、80,000 CPH、100% AOI、45,000 m²、600+ employees、IATF 16949、UL 796 等）来自提供的《深信大·素材包》里的华兴官网资料。正式上线前请确认这些数据、认证范围及适用主体确实适用于 **Alectra.com 的实际经营主体**。认证卡片已写明“证书范围和有效性以报价时确认为准”。Privacy / Terms 是通用网站文本，正式使用前请按实际经营主体与当地法律再审核。

## 文件结构

```text
Alectra.com/
├── index.html
├── products.html
├── about.html
├── contact.html
├── privacy.html
├── terms.html
├── sitemap.xml
├── robots.txt
├── llms.txt
├── README.md
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   ├── fonts/
│   └── img/
│       ├── og/                 # 4 张 1200×630 社交分享图
│       ├── about-*.webp        # 工厂实景图集
│       └── products/           # 12 张产品图
└── previews/                   # 桌面 / 手机首屏、overview、upgrade-highlights
```

之前的单文件版本 `Alectra.com.html` 是历史单页文件；新版以本目录为准。

## Industry card photos from the supplied asset library

These replace the previous Automotive and Medical icon placeholders and use the user's own supplied material pack (no external stock photos).

- Automotive — `assets/img/industries/automotive-control-board.webp`, cropped/resized/WebP-encoded from `深信大-素材包-20261222/06-更多产品实拍/新版网页_PCBA_DSC06332.webp`. A representative control-board assembly; the source pack does not confirm its exact end-industry.
- Medical — `assets/img/industries/medical-display-board.webp`, cropped/resized/WebP-encoded from `深信大-素材包-20261222/06-更多产品实拍/新版网页_原图_DSC00188.webp`. A representative LCD display/control board; the source pack does not confirm its exact end-industry.

## Resources pages added 2026-12-30

- `selection-guide.html` — **PCB Selection Guide**：参照 ProtoExpress/Altium 指南的「索引 + 热门主题 + 工作流 + 细读指南」结构，包含 6 个选型决策卡片、5 步选型流程、需求/层叠与过孔/材料与铜厚/表面处理/组装/测试/报价文件 7 个章节、材料表、表面处理表、FAQ 和 2 篇推荐文章。所有数据均沿用本站已有的能力范围（2–32 层、0.1 mm microvia、1–12oz 铜、±5% TDR 阻抗等）。
- `blog.html` — **PCB Engineering Blog**：参照 PCBWay/AdvancedPCB 的博客索引结构，包含精选最新文章 Hero、主题导航、两篇文章卡片、编辑原则、选型指南引导和 CTA。
- `blog-pcb-surface-finish-selection.html` — 发布于 **2026-12-15**，约 1,500 词；比较六种表面处理并给出选型步骤、制图注意事项与 FAQ。
- `blog-pcb-stackup-harsh-environments.html` — 发布于 **2026-12-30**，约 1,900 词；覆盖环境需求、层压材料、回流路径、铜与热过孔、行业验证重点、发布清单与 FAQ。
- 共享 CSS 追加在 `assets/css/styles.css` 末尾（`RESOURCES — PCB SELECTION GUIDE, ENGINEERING BLOG & ARTICLES` 段）。
- 新页面已加入 Header、手机菜单、Footer、sitemap.xml 与 llms.txt；样式表链接统一加 `?v=20261230-resources` 版本参数。主导航在 1320px 以下自动切换为手机抽屉菜单。

## Legal, trust and price calculator pages added 2026-12-31

- `privacy.html` — 重建为完整 Privacy Policy，日期 **December 31, 2026**。按 PCBWay / JLCPCB 常见隐私结构组织，但文案为本站原创；新增信息收集分类、法律依据、共享、Cookie/分析、保留、安全、跨境、权利、儿童、第三方链接、变更和联系等章节，并补充报价器本地计算与表单预填说明。
- `terms.html` — 重建并改名为 **Terms of Service**，日期 **December 31, 2026**。按 JLCPCB / NextPCB 条款结构组织但未照抄；覆盖参考估价非约束、书面报价、订单确认、客户文件与知识产权、付款/税费、交期/交付、取消/变更、质量/售后、保证、责任限制、网站 IP、第三方服务、隐私、变更、适用法律与争议解决。
- `price.html` — 路由 `/price`（GitHub Pages 可直接访问），交互式裸板报价器。输入层数、板厚、尺寸、数量、表面处理后实时显示 USD 参考价、参考区间、预计生产天数；点击 “Send configuration for a firm quote” 会把参数带入 `quote.html` 并预填数量/层数/尺寸/板厚/表面处理及参考备注；纯前端计算，不收集付款信息。
- `404.html` — GitHub Pages 自定义 404。使用 `/alectra-website/` 绝对路径的 CSS/JS 与导航，保证在任意错误 URL 下仍可正常显示；包含 `noindex, follow`。
- `assets/js/calculator.js` — 报价器逻辑；`assets/js/main.js` 末尾新增报价器参数预填 quote 表单的代码。`quote.html` 左侧新增报价器入口提示。
- 导航新增 **Price**（桌面/手机菜单共 12 项），Footer Explore 新增 **Price calculator**，法律链接文案改为 **Privacy Policy / Terms of Service**；所有页面样式表版本为 `?v=20261231-legal-price`。
- 新增 OG 分享图：`assets/img/og/price.jpg`、`privacy.jpg`、`terms.jpg`。Sitemap 加入 `/price` 并更新法律页 lastmod；404 未加入 sitemap。

## Final all-pages menu update (2026-12-31)

- 主菜单现在有 **15 个直接链接**：Home / Products / Industries / Guides / Blog / About / Contact / How It Works / FAQ / Shipping / Price / Quote / Privacy / Terms / 404。
- Privacy、Terms、404 不再只在 Footer，也全部进入桌面导航与手机抽屉菜单；对应页面在各自导航项高亮。
- 为容纳更长的菜单，桌面导航间距更紧凑，手机菜单字号与行距同步压缩；390px / 375px 下 15 项全部可见（320px 菜单可纵向滚动）。
- 全站 CSS 引用升级为 `?v=20261231-all-pages-menu`；19 个页面桌面/手机全部通过 0 横向溢出检查。
