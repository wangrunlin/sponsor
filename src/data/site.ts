import type { AmountTier, FaqItem, ProductLink, SocialLink } from './types'

export const site = {
  name: 'Leo Wang',
  handle: 'wangrunlin',
  domain: 'sponsor.alin.run',
  avatar: 'https://github.com/wangrunlin.png',
  portfolio: 'https://alin.run',
}

export const social: SocialLink[] = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/wangrunlin', icon: 'github' },
  { id: 'x', label: 'X', url: 'https://x.com/wangrunlin_', icon: 'x' },
]

export const products: ProductLink[] = [
  {
    name: 'AIVideoGenerator.Best',
    url: 'https://aivideogenerator.best',
    desc: { en: 'AI-powered video generation', 'zh-cn': 'AI 视频生成' },
  },
  {
    name: 'MakeImg.AI',
    url: 'https://makeimg.ai',
    desc: { en: 'AI image generation tool', 'zh-cn': 'AI 图像生成工具' },
  },
]

// Suggested amounts (anchoring). These are guidance only — clicking routes to a
// provider. Final numbers TBD with the user (spec §6/§14).
export const amountTiers: AmountTier[] = [
  { intl: '$5', cn: '¥18' },
  { intl: '$15', cn: '¥50' },
  { intl: '$50', cn: '¥128' },
]

export const faq: FaqItem[] = [
  {
    q: { en: 'Where do the fees go?', 'zh-cn': '手续费去哪了？' },
    a: {
      en: 'Each provider charges a small processing fee. Tips via Ko-fi have no platform fee.',
      'zh-cn': '各渠道会收取少量支付手续费；Ko-fi 打赏无平台费。',
    },
  },
  {
    q: { en: 'What does my support fund?', 'zh-cn': '我的支持用于什么？' },
    a: {
      en: 'It covers GPU/API costs for my AI tools and keeps them free for everyone.',
      'zh-cn': '用于覆盖我 AI 工具的 GPU/API 成本，并让它们对所有人保持免费。',
    },
  },
  {
    q: { en: 'Do I need an account to pay?', 'zh-cn': '付款需要注册账号吗？' },
    a: {
      en: 'No. Card, WeChat and Alipay all work without creating an account.',
      'zh-cn': '不需要。银行卡、微信、支付宝都可直接支付。',
    },
  },
]
