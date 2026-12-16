export interface FeedbackItem {
  label: string
  value: string
  url?: string
}

export interface Feedback {
  title: string
  note?: string
  closing?: string
  items: FeedbackItem[]
}

export interface ServiceTabI18n {
  repoAddressLabel: string
  usageExampleTitle: string
  supportedTitle: string
  updatedAtLabel: string
  emptyState: string
}

export interface PypiI18n extends ServiceTabI18n {
  columns: {
    package: string
    version: string
    abi: string
    platform: string
  }
}

export interface NpmI18n extends ServiceTabI18n {
  columns: {
    package: string
    version: string
    platform: string
    base: string
    patch: string
  }
  incrementLabels: {
    type: string
    file: string
    pr: string
  }
}

export interface ServicesI18n {
  title: string
  pypi: PypiI18n
  npm: NpmI18n
}

export interface I18nData {
  intro: {
    title: string
    paragraphs: string[]
  }
  seo: {
    /** 首页 &lt;title&gt; 与 og:title，建议约 60 字符内 */
    title: string
    /** 首页 meta description 与 Open Graph，建议约 150 字符内 */
    description: string
  }
  feedback: Feedback
  services: ServicesI18n
}

// --- JSON data types ---

export interface SupportedSoftwareItem {
  name: string
  version: string[]
  abi: string[]
  platform: string
}

export type SupportedSoftwareByArch = Record<string, SupportedSoftwareItem[]>

export interface PypiJsonData {
  updated_at?: string
  supportedSoftware: SupportedSoftwareByArch
}

export interface NpmSoftwareItem {
  name: string
  version: string
  arch: string | string[]
  base: string
  patch?: string | null
  increments?: NpmSoftwareIncrement[]
}

interface NpmSoftwareIncrement {
  increment: string
  patch: string | null
  pr: string
}
