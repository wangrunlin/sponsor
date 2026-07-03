export type Lang = 'en' | 'zh-cn'

export type PaymentGroup = 'intl' | 'cn'
export type PaymentKind = 'link' | 'qr' | 'embed'

export interface PaymentChannel {
  /** stable id, used for keys and testing */
  id: string
  group: PaymentGroup
  kind: PaymentKind
  /** channels with unknown/placeholder config stay false to avoid dead links */
  enabled: boolean
  name: Record<Lang, string>
  desc?: Record<Lang, string>
  /** icon identifier (inline svg map) */
  icon: string
  /** for kind 'link' | 'embed' */
  url?: string
  /** for kind 'qr': path under /public */
  image?: string
  /** hint shown for QR channels on mobile */
  qrHint?: Record<Lang, string>
  recurring?: boolean
}

export interface AmountTier {
  intl: string
  cn: string
}

export interface FaqItem {
  q: Record<Lang, string>
  a: Record<Lang, string>
}

export interface SocialLink {
  id: string
  label: string
  url: string
  icon: string
}

export interface ProductLink {
  name: string
  url: string
  desc: Record<Lang, string>
}
