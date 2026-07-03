import type { Lang } from '../data/types'

export const defaultLang: Lang = 'en'

export const ui = {
  en: {
    'meta.title': 'Support Leo Wang',
    'meta.desc': 'Support my open-source and indie work — pick any payment method below.',
    'hero.tagline': 'I build AI tools and ship in public.',
    'hero.body': 'If my work has helped you, a small tip keeps the tools free and the servers running.',
    'hero.cta': 'Choose how to support',
    'amount.title': 'Pick an amount',
    'amount.once': 'One-time',
    'amount.monthly': 'Monthly',
    'amount.custom': 'or any amount you like',
    'impact.title': 'What your support enables',
    'impact.body': 'Covers GPU / API costs for AI video & image generation, and keeps the tools free for everyone.',
    'pay.intl': 'International',
    'pay.cn': 'China',
    'pay.empty': 'More methods coming soon.',
    'wall.title': 'Supporters',
    'trust.title': 'Who you are supporting',
    'trust.noSignup': 'No account needed to pay.',
    'faq.title': 'FAQ',
    'footer.cta': 'Thank you for your support',
    'lang.switch': '中文',
  },
  'zh-cn': {
    'meta.title': '支持 Leo Wang',
    'meta.desc': '支持我的开源与独立开发——从下面任选一种支付方式。',
    'hero.tagline': '我做 AI 工具，公开构建。',
    'hero.body': '如果我的作品帮到了你，一点心意就能让工具保持免费、服务器继续运转。',
    'hero.cta': '选择支持方式',
    'amount.title': '选择金额',
    'amount.once': '一次性',
    'amount.monthly': '每月',
    'amount.custom': '或任意你喜欢的金额',
    'impact.title': '你的支持用于什么',
    'impact.body': '覆盖 AI 视频与图像生成的 GPU / API 成本，并让工具对所有人保持免费。',
    'pay.intl': '国际',
    'pay.cn': '国内',
    'pay.empty': '更多方式即将上线。',
    'wall.title': '支持者',
    'trust.title': '你在支持谁',
    'trust.noSignup': '付款无需注册账号。',
    'faq.title': '常见问题',
    'footer.cta': '感谢你的支持',
    'lang.switch': 'EN',
  },
} as const

export type UiKey = keyof (typeof ui)['en']
