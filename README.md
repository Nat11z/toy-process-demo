# 我们的流程 · 毛绒玩具（静态复刻版）

一个可直接双击打开的静态页面：把「毛绒玩具从创意到量产」的四个步骤做成一页流程说明。
版式、配色、动效沿用原模板，品牌与联系方式等可识别信息已全部替换。

## 怎么用

- **直接看**：双击 `index.html`（或 `[预览网站.bat](预览网站.bat)`），无需服务器、无需联网。
- **放到线上**：整个文件夹丢到任意静态空间（Nginx / OSS / Vercel / GitHub Pages 均可），
  因为资源全是相对路径，放在根目录或子目录都能正常显示。

## 页面结构

```
index.html      唯一页面（HTML + 全部文案）
assets/
  style.css     页面样式（Elementor 导出的合并样式表）
  logo.svg      站点 logo（也用作 favicon）
  app.js        原模板前端脚本（菜单、动效、轮播初始化）
  jquery.min.js / swiper.min.js / hooks.min.js / i18n.min.js
  text-editor.min.js / background-*.min.js
  step-1-idea.webp      第 1 步配图（香蕉 900×736）
  step-2-design.webp    第 2 步配图（刺猬 900×556）
  step-3-sample.webp    第 3 步配图（兔子 755×900）
  step-4-production.webp 第 4 步配图（章鱼 806×900）
  deco-bear.webp        页头装饰（蓝熊）
  cert-*.png / cert-*.webp / cert-*.jpg   认证标志
  Sustainability-bg_*.svg                 背景装饰
  Montserrat-*.ttf                        字体
```

## 已做的脱敏处理

| 原内容 | 现在 |
| --- | --- |
| 品牌名 / 站点 logo | 换成「玩具网页示例」文字 Logo（SVG 笑脸标记） |
| 域名、canonical、og:url | 全部移除；站内链接改为 `#` 或 `index.html` |
| 邮箱 | `service@example.com` |
| 电话 | `tel:00000000000`（数字位补 0） |
| WhatsApp 图标与链接 | 已删除 |
| 社交账号（Facebook / Instagram / LinkedIn） | 已删除 |
| 建站公司 Logo 与署名链接 | 已删除 |
| 客户产品案例轮播（图内是客户品牌） | 已移除 |
| Google Analytics / Ads / Meta Pixel / LinkedIn 埋点 | 已删除 |
| CookieYes 弹窗与脚本 | 已删除 |
| 英文残留（第 4 步、页脚、导航） | 已翻译为中文 |

保留的只有行业资质标志（GRS / SMETA / Intertek / amfori）和流程配图 —— 这两类是「工厂能力」的展示，不含公司身份信息。

## 想改内容时

- **换 Logo**：`assets/logo.svg` 覆盖即可（同时是 favicon）；页头文字 Logo 在 `index.html` 里搜 `tv-logo`。
- **换配图**：直接覆盖 `assets/` 下同名文件即可（`step-1-idea.webp` … `step-4-production.webp`），
  建议按原比例出图：900×736 / 900×556 / 755×900 / 806×900。
- **改文案**：`index.html` 里搜中文即可，都是普通文本节点。
- **改配色**：`assets/style.css` 末尾有 `#tv-patch` 之前的主题变量；页面主色为绿 `#8dc63f`、粉 `#e6007e`、蓝 `#00a0e9`。

> 提示：这个页面自带一套 Elementor 类名，如果并进别的站点，建议放在独立目录或 iframe 里，避免样式互相影响。

## 说明

- 本页是对某英国毛绒玩具厂「Our Process」页面的版式复刻，仅作模板用途；正式上线前请替换为自己的配图与文案。
- 页面里所有链接都是 `#`（单页演示），表单未接后端。
