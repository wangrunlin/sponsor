import type { PaymentChannel } from './types'

// TODO placeholders: channels whose config the user still needs to provide stay
// `enabled: false` so the page never renders a dead link (see spec §5/§9/§14).
// Fill the url/image and flip `enabled` to true once confirmed.

export const payments: PaymentChannel[] = [
  // ---------------- International ----------------
  {
    id: 'stripe',
    group: 'intl',
    kind: 'link',
    enabled: false, // TODO: paste Stripe (HK) Payment Link (pay-what-you-want + suggested tiers)
    name: { en: 'Card via Stripe', 'zh-cn': '银行卡（Stripe）' },
    desc: {
      en: 'International cards. Secure hosted checkout, no account needed.',
      'zh-cn': '国际信用卡，托管收银台，无需注册。',
    },
    icon: 'stripe',
    url: '', // TODO
    recurring: true,
  },
  {
    id: 'kofi',
    group: 'intl',
    kind: 'link',
    enabled: true,
    name: { en: 'Ko-fi', 'zh-cn': 'Ko-fi' },
    desc: {
      en: 'Buy me a coffee — 0% platform fee on tips.',
      'zh-cn': '请我喝杯咖啡，打赏 0 平台费。',
    },
    icon: 'kofi',
    url: 'https://ko-fi.com/wangrunlin',
    recurring: true,
  },
  {
    id: 'github',
    group: 'intl',
    kind: 'link',
    enabled: false, // TODO: confirm GitHub Sponsors opened (needs HK bank via Stripe Connect)
    name: { en: 'GitHub Sponsors', 'zh-cn': 'GitHub Sponsors' },
    desc: {
      en: 'Sponsor my open-source work, one-time or monthly.',
      'zh-cn': '赞助我的开源工作，一次性或按月。',
    },
    icon: 'github',
    url: 'https://github.com/sponsors/wangrunlin',
    recurring: true,
  },
  {
    id: 'paypal',
    group: 'intl',
    kind: 'link',
    enabled: false, // TODO: confirm PayPal account region, then set PayPal.me link
    name: { en: 'PayPal', 'zh-cn': 'PayPal' },
    icon: 'paypal',
    url: '', // TODO
  },
  {
    id: 'creem',
    group: 'intl',
    kind: 'link',
    enabled: false, // optional MoR alternative (default off)
    name: { en: 'Creem', 'zh-cn': 'Creem' },
    icon: 'creem',
    url: '', // TODO
    recurring: true,
  },

  // ---------------- China ----------------
  {
    id: 'afdian',
    group: 'cn',
    kind: 'link',
    enabled: false, // TODO: set afdian.com/a/<username> or order/create?plan_id=...
    name: { en: 'Afdian (爱发电)', 'zh-cn': '爱发电' },
    desc: {
      en: 'One-time or monthly support via WeChat / Alipay, hosted by Afdian.',
      'zh-cn': '一次性或月度赞助，微信/支付宝支付，爱发电托管。',
    },
    icon: 'afdian',
    url: '', // TODO
    recurring: true,
  },
  {
    id: 'wechat',
    group: 'cn',
    kind: 'qr',
    enabled: true,
    name: { en: 'WeChat Pay', 'zh-cn': '微信赞赏' },
    icon: 'wechat',
    image: '/images/wechat-sponsor.jpg',
    qrHint: {
      en: 'Long-press to save, then scan from WeChat album.',
      'zh-cn': '长按保存图片，再用微信「扫一扫」相册选图。',
    },
  },
  {
    id: 'alipay',
    group: 'cn',
    kind: 'qr',
    enabled: true,
    name: { en: 'Alipay', 'zh-cn': '支付宝赞赏' },
    icon: 'alipay',
    image: '/images/alipay-sponsor.jpg',
    qrHint: {
      en: 'Scan with Alipay, or long-press to save and scan from album.',
      'zh-cn': '用支付宝扫码，或长按保存后相册识别。',
    },
  },
]

export const enabledPayments = (group?: PaymentChannel['group']) =>
  payments.filter((p) => p.enabled && (group ? p.group === group : true))
