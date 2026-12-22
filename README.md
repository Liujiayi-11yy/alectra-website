# Alectra.com — 英文官网（四页版）

按你选定的 **01 · 深蓝蓝图（Precision Blueprint）** 方向制作。全英文、全无衬线字体，纯 HTML / CSS / JS，无构建步骤。

**线上地址：** https://liujiayi-11yy.github.io/alectra-website/

## 四个页面

| 文件 | 导航名称 | 内容 |
|---|---|---|
| `index.html` | Home | 首页：首屏、认证标准、四大能力、数据带、六大行业、品牌摘要、CTA |
| `products.html` | Products | 产品：12 个代表产品、可筛选产品目录、四大制造能力规格表、三阶段产能 |
| `about.html` | About | 关于：品牌首屏、发展历程、四大价值观、六道质量检验、五步制造流程 |
| `contact.html` | Contact | 联系：直接联系方式、项目咨询表单、后续流程、常见问题 |

四个页面共用同一套顶部导航（Home / Products / About / Contact）、全屏移动菜单和五栏页脚。当前页面会在导航中高亮，并带有 `aria-current="page"`。

## 交互功能

- **Products 筛选**：按 All / Industrial / IoT & Telecom / Consumer & Audio / Fabrication 筛选产品卡片；按钮原生可聚焦，使用 `aria-pressed` 和实时状态文本。
- **产品关联询价**：每张产品卡的 “Request a quote” 会带着 `interest` 和 `product` 参数跳到 Contact 页面，自动选中对应需求并把产品名带入项目描述。
- **项目表单**：姓名、邮箱、项目描述必填校验；出错时聚焦首个错误字段并显示行内错误。通过后生成预填邮件并调用系统邮件客户端。
- **质量检验 / FAQ**：原生 `<details>` 手风琴，一次展开一项。
- **移动菜单**：原生 `<dialog>`，支持 Escape、焦点返回、锁定页面滚动。
- **动效**：首屏入场、滚动显现、数字递增、流程连线生长、图片悬停缩放；完整支持 `prefers-reduced-motion`。

## 品牌与字体

- Logo 为 **Alectra.com** 字标 + 自绘的电路风 “A” 图标。
- 站点正文全部为英文，没有中文文案，也没有使用任何衬线字体。
- 字体：**Space Grotesk**（标题）、**DM Sans**（正文）、**JetBrains Mono**（标签与数据），全部本地 woff2。
- 字体栈预留思源黑体 / 微软雅黑等无衬线中文回退，后续即使添加中文也不会落到衬线字体。

## 联系表单说明

当前是纯静态站：点击 **Create email brief** 后会打开一封发给 `sales@alectra.com` 的预填邮件，页面明确提示 “Nothing is sent until you press Send”。

要改为后端接口提交，把 `assets/js/main.js` 中提交成功后的 `window.location.href = mailto` 换成你的接口请求即可。请确认 `sales@alectra.com` 邮箱已启用。

## 发布前请核对

页面里的能力、认证与数据（2–32 层、80,000 CPH、100% AOI、45,000 m²、IATF 16949、UL 796 等）来自你提供的《深信大·素材包》中的华兴官网资料。正式上线前请确认它们适用于 Alectra.com 的实际经营主体，尤其是认证、产能数字与行业资质。

## 文件结构

```text
Alectra.com/
├── index.html          # Home
├── products.html       # Products
├── about.html          # About
├── contact.html        # Contact
├── README.md
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   ├── fonts/
│   └── img/
│       └── products/   # 产品目录图片
└── preview.png         # 首页桌面首屏预览
```

之前的单文件版本 `Alectra.com.html` 是单页版历史文件；四页站以本目录为准。
