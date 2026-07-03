# sponsor.alin.run 重做设计文档

- 日期：2026-07-01
- 域名：https://sponsor.alin.run （同时经 wangrunlin.com/sponsor/ 入口）
- 仓库：wangrunlin/sponsor
- 状态：设计已获用户确认；实现计划已生成
- 修订：2026-07-03 采纳两处技术修正——(1) Astro 7 用 `@tailwindcss/vite` + Tailwind v4（`@astrojs/tailwind` 不支持 Astro 7）；(2) 支持者墙用 GitHub Sponsors + 爱发电双源（SponsorKit 17 无原生 Ko-fi provider），Ko-fi 仅作支付入口

## 1. 背景与目标

### 现状
- 纯静态 HTML + 运行时 Tailwind CDN + vanilla JS；`index.html` 用 `eval('`' + template + '`')` 渲染 `templates/sponsor-card.html`。
- 已支持：微信/支付宝个人收款码（图片）、Ko-fi 链接。
- `data/sponsors.json` 有 4 条旧赞赏记录（来源为微信公众号赞赏）。
- 部署在 Vercel，Cloudflare 前置代理。

### 存在的问题（重做要一并解决）
- 安全：`eval()` 渲染 + 未转义拼接 `innerHTML`，存在注入/XSS 面。
- 工程：生产环境用 `cdn.tailwindcss.com`（官方声明仅供开发）；`index.html` 与 `sponsors.html` 渲染逻辑重复。
- 内容：赞赏数据停更（最新一条 2025-01-03）；无中英分流。
- SEO/PWA：缺 `meta description`、canonical、`og:url`、Twitter Card、`sitemap.xml`、`robots.txt`；已备 192/512/maskable 图标但无 web manifest。

### 目标
做一个"简单、优雅、实用"的聚合赞赏/支持页：
1. 聚合国际 + 国内多种支付方式，访客很方便地付款（按语言/地区分流）。
2. 基于最佳实践提升信任与转化（价值主张、资金用途、社会证明、FAQ）。
3. 现代化技术栈、可维护、安全、SEO/PWA 完整。

## 2. 范围

### In scope
- 用 Astro 7 重写整站，替换现有 HTML/eval/CDN 方案。
- 聚合支付矩阵（见 §5），启用/停用由配置驱动。
- 中英双语（en 默认 + zh-cn）与地区分流。
- 支持者墙由 SponsorKit 构建时生成（GitHub Sponsors + 爱发电 + Ko-fi 聚合）。
- SEO / PWA / 可访问性补全。
- 部署迁移到 Cloudflare Pages。
- 单元 / 组件 / E2E 测试与 CI。

### Out of scope（YAGNI）
- 自建后端 / 支付 webhook / 自动对账入库。
- "是否公开赞助"这类需要支付回调的功能（未来可加）。
- 服务端处理自定义金额（Stripe Payment Link 的 pay-what-you-want 已覆盖）。
- 接入 Buy Me a Coffee（不支持中国大陆提现）、Polar（2026 提价且底层依赖 Stripe）。
- 迁移旧的 4 条赞赏记录（直接删除，改用 SponsorKit 自动来源）。

## 3. 架构决策

### 选定方案：纯静态 Astro 站，无运行时后端
- 所有支付方式 = 托管支付链接 / 无代码嵌入按钮 / 二维码图片，前端不放任何密钥、不需要 webhook。
- 支持者墙 = SponsorKit 在**构建时**从 GitHub Sponsors + 爱发电两个来源聚合生成 `sponsors.svg` / `sponsors.json`（SponsorKit 17 无原生 Ko-fi provider，故 Ko-fi 仅作支付入口、不上墙）；由独立 GitHub Action（定时 + 手动触发）生成并提交产物到仓库；页面静态引用该产物。token 仅存于 GitHub Actions Secrets，不进前端、不进 Cloudflare 构建。
- 部署 Cloudflare Pages（与 alin.run 系列域名统一；sponsor.alin.run 本就在 Cloudflare 后面，迁移干净）。

### 被否决的备选（决策记录）
- 带后端的统一收银（服务端 Stripe Checkout Session + webhook 自动记录赞助）：赞赏页用不到动态计价/自动发货/精确对账，纯托管链接即可，上后端徒增密钥与运维负担。
- 构建时用 SponsorKit 直接在 Cloudflare Pages 构建里生成：会把 GitHub/afdian token 带进 Cloudflare 构建环境；改为独立 GitHub Action 生成并提交产物，token 只留在 GitHub CI，职责更清晰、可回退。
- 继续用 Vercel：用户要求与 alin.run 子域统一到 Cloudflare。
- Astro 5：已落后两个大版本，采用最新 Astro 7。

## 4. 技术栈
- Astro 7（最新稳定），TypeScript。
- Tailwind CSS v4（**构建期生成**，用 `@tailwindcss/vite` 插件集成；不用 `@astrojs/tailwind`，其 peerDeps 仅支持 Astro 3/4/5 + Tailwind v3，不兼容 Astro 7）。弃用运行时 CDN。
- Astro i18n：`en`（默认，不带前缀）+ `zh-cn`。
- `@astrojs/sitemap`（生成 sitemap）。
- SponsorKit（antfu-collective）：多来源赞助者图片生成。
- 部署：Cloudflare Pages（静态输出 `dist/`）。
- 测试：Vitest（单元/组件）、Playwright（E2E）。

## 5. 支付矩阵

启用/停用仅由 `src/data/payments.ts` 中每个渠道的 `enabled` 字段控制；`enabled:false` 的渠道不渲染，避免死链。

| 分组 | 渠道 | 形态 | 一次性/月度 | 前提 | 初始状态 |
|---|---|---|---|---|---|
| 🌍 国际 | Stripe Payment Link | 托管链接 / Buy Button | 两者（pay-what-you-want + 建议档 $5/$15/$50） | 香港 Stripe 账户（已有） | 启用（主） |
| 🌍 国际 | Ko-fi | 链接/按钮 | 两者（Tip 0% 平台费） | 已有，绑定 Stripe/PayPal 落地 | 启用 |
| 🌍 国际 | GitHub Sponsors | 链接 + SponsorKit SVG | 两者，自带赞助者名单 | 香港受支持，需**香港银行账户**经 Stripe Connect 收款 | 启用（待开通银行账户） |
| 🌍 国际 | PayPal.me | 链接 | 一次性为主 | 需确认 PayPal 账户所属区（大陆账户跨境收款受限） | 待确认后启用 |
| 🌍 国际 | Creem（MoR，替你报税） | 托管 checkout 链接 | 两者，费率 3.9%+$0.40 | 对中国大陆较友好的 MoR，可选备选 | 可选（默认关闭） |
| 🇨🇳 国内 | 爱发电（afdian） | 深链 / 二维码 | 两者（月度方案 + 一次性） | 爱发电创作者账号 | 启用（主） |
| 🇨🇳 国内 | 微信收款码 | 图片二维码 | 一次性（金额手输） | 「收款小账本→保存收款码」长期静态图 | 启用（补充） |
| 🇨🇳 国内 | 支付宝收钱码 | 图片二维码 | 一次性（可设固定金额+备注） | 「收钱码」保存图 | 启用（补充） |

现实约束说明（写入 FAQ / 注释，供实现参考）：
- 微信个人码无法在图片里固定金额、无可靠 web deeplink；移动端引导「长按保存图片 → App 扫一扫相册」。固定档位统一交给爱发电。
- 支付宝收钱码可设固定金额+备注。
- 个人收款码仅作「请我喝咖啡」式赞赏，避免频繁等额多笔触发风控；正式商业收费不走个人码。
- 二维码图片托管在自有对象存储（Cloudflare R2，命令加 `--remote`）或随站打包，避免第三方图床防盗链失效。

## 6. 信息架构 / 页面结构
单页，自上而下 7 个区块：
1. Hero：头像 + 一句价值主张（做什么产品 / 为何值得支持）+ 单一主 CTA。
2. 金额建议：3-4 档预设（对海外 $5/$15/$50，对中文可对应 ¥18/¥50/¥128）+ 自定义说明；一次性 / 月度切换。预设仅作引导锚定，点击后进入对应渠道。
3. 「你的支持用于什么」：具体承诺（覆盖 AI 视频生成的 GPU/API 成本、保持工具对所有人免费），替代空泛感谢。
4. 支付方式分区：🌍 国际 / 🇨🇳 国内 两组；按 `navigator.language` / Astro i18n 路由决定默认展开的组，用户可手动 EN/中文切换。
5. 支持者墙：SponsorKit 生成的 SVG（GitHub Sponsors + 爱发电两个来源）。起步阶段可隐藏数字，仅展示头像；无数据时优雅降级为不渲染或占位文案。
6. 信任信号 + 作品：真人头像、真实身份、GitHub/X、产品链接（aivideogenerator.best、makeimg.ai 等）、安全支付徽标、「无需注册即可支付」。
7. FAQ：手续费去哪了、资金用途、能否开发票/收据、订阅如何取消。

底部复述主 CTA。移动端优先：金额按钮与二维码做大易点。

## 7. 组件与数据模型

### 数据（配置驱动，可独立测试）
- `src/data/payments.ts`：
  ```ts
  type PaymentGroup = 'intl' | 'cn'
  type PaymentKind = 'link' | 'qr' | 'embed'
  interface PaymentChannel {
    id: string
    group: PaymentGroup
    kind: PaymentKind
    enabled: boolean
    name: Record<'en' | 'zh-cn', string>
    desc?: Record<'en' | 'zh-cn', string>
    icon: string            // 图标标识
    url?: string            // link/embed
    image?: string          // qr 图片路径
    recurring?: boolean
  }
  ```
- `src/data/site.ts`：站点信息、社交链接、产品链接、FAQ 条目。
- `src/i18n/ui.ts`：`en` / `zh-cn` 文案字典（key 双语对齐）。

### 组件（每个职责单一、接口清晰）
| 组件 | 职责 | 依赖 |
|---|---|---|
| `Hero` | 头像 + 价值主张 + 主 CTA | site, i18n |
| `AmountSuggestion` | 档位与一次性/月度切换 | i18n |
| `SupportImpact` | 资金用途承诺 | i18n |
| `PaymentGroup` | 渲染一组渠道（intl/cn） | payments, PaymentCard |
| `PaymentCard` | 单渠道三态渲染（link/qr/embed） | 单个 PaymentChannel |
| `SupporterWall` | 嵌 SponsorKit SVG，空数据降级 | public/sponsors.svg |
| `TrustSignals` | 头像/身份/社交/产品/徽标 | site |
| `Faq` | 折叠式 FAQ | site, i18n |
| `LanguageSwitch` | EN/中文切换与默认分流 | Astro i18n |

### SponsorKit 集成
- `sponsor.config.ts`：配置 GitHub Sponsors + 爱发电（afdian）两个来源、分层与样式（SponsorKit 17 无原生 Ko-fi provider；若确需 Ko-fi 会员上墙，需在 `onSponsorsFetched` 自定义注入，作为后续增强）。
- `.github/workflows/sponsors.yml`：`schedule`（如每日）+ `workflow_dispatch` 触发；运行 SponsorKit 生成 `public/sponsors.svg` + `public/sponsors.json`，`git commit` 回仓库。
- Secrets：`SPONSORKIT_GITHUB_TOKEN`、`SPONSORKIT_AFDIAN_USER_ID` / `SPONSORKIT_AFDIAN_TOKEN` 等，仅存 GitHub Actions Secrets。
- 生成失败时保留上一版已提交的 SVG，页面不受影响。

## 8. 安全
- 移除 `eval()` 与字符串模板拼接 `innerHTML`：改用 Astro 组件渲染，内容默认 HTML 转义，消除注入/XSS 面。
- 前端零支付密钥：所有支付都是托管链接/嵌入按钮/二维码。
- SponsorKit token 仅在 GitHub CI，不进前端、不进 Cloudflare 构建。
- Tailwind 生产化，移除运行时 CDN 外部依赖。

## 9. 错误处理与降级
- 未启用渠道（`enabled:false`）不渲染，杜绝死链。
- SponsorKit 产物缺失/生成失败 → `SupporterWall` 回退到上一版 SVG 或占位，不崩。
- 二维码图片走自有存储/随站打包，避免外链失效。
- 外链在新标签打开并加 `rel="noopener noreferrer"`。

## 10. SEO / PWA / 可访问性
- SEO：设置 `site: 'https://sponsor.alin.run'`，补 `meta description`、canonical、Open Graph（`og:url`、`og:image`）、Twitter Card；`@astrojs/sitemap` 生成 `sitemap.xml`；补 `robots.txt`。
- 双域名（sponsor.alin.run 与 wangrunlin.com/sponsor/）：canonical 统一指向 `sponsor.alin.run`，避免重复内容。
- PWA：新增 `manifest.webmanifest` 并 `<link rel="manifest">` 引用现有 192/512/maskable 图标。
- 可访问性：支付分区/切换用语义化（`role=tablist`、`aria-selected`）、图片 `alt`、对比度达标、键盘可达。

## 11. 部署与 CI/CD
- Cloudflare Pages：构建 `astro build` → 输出 `dist/`；绑定自定义域 `sponsor.alin.run`。
- DNS/路由：sponsor.alin.run 从 Vercel 切到 Cloudflare Pages；保留 wangrunlin.com/sponsor/ 入口（Cloudflare 路由 rewrite 或说明其归属）。
- 两条独立 workflow：
  1. `sponsors.yml`：定时/手动生成并提交 SponsorKit 产物。
  2. 部署由 Cloudflare Pages 的 Git 集成在 push 时自动触发（或 `deploy.yml` 调 Wrangler）。

## 12. 测试策略
- 单元（Vitest）：`payments.ts` 配置校验（每个 `enabled` 渠道含必需字段、`url`/`image` 合法、`group` 合法）；i18n 字典 en/zh-cn key 对齐。
- 组件：`PaymentCard` 三态渲染；`SupporterWall` 空数据降级；`LanguageSwitch` 行为。
- E2E（Playwright）：页面加载；语言切换；国际/国内分区可见；每个启用渠道链接指向正确 host / 二维码存在；无 console 错误；Lighthouse 基本可访问性与 SEO。
- CI：`astro build` + `astro check` + 单元/组件测试 + 链接检查。目标覆盖率对齐用户 80% 标准（scale 到静态站的合理范围）。

## 13. 迁移与清理步骤（概览，细节留给实现计划）
1. 新建 Astro 7 项目骨架，迁移图标/OG 资源。
2. 实现数据配置 + 组件 + i18n + 页面。
3. 接入 SponsorKit + GitHub Action。
4. 删除旧 `index.html`/`sponsors.html`/`templates/`/`data/sponsors.json`/运行时 CDN。
5. 配置 Cloudflare Pages 部署并切换 sponsor.alin.run。
6. 清理 `.github/FUNDING.yml` 中未使用的默认注释字段。

## 14. 开放问题 / 待确认（实现前需用户补齐）
- PayPal 账户所属区确认后决定是否启用 PayPal.me。
- Creem 是否启用（默认关闭）。
- Stripe Payment Link 的建议金额档最终数值 + 是否加月度订阅 Link。
- GitHub Sponsors：是否已/将开通（需香港银行账户经 Stripe Connect）。
- 爱发电用户名 / 具体 `plan_id`（做「直接赞助 ¥X」深链）。
- SponsorKit 所需 token（GitHub、afdian）。
- 微信/支付宝收款码的最新静态图（正确的"收款码/收钱码"，非动态付款码）。
- 是否保留 wangrunlin.com/sponsor/ 入口，以及其路由方式。
