/// <reference types="react-router" />

interface ImportMetaEnv {
  readonly MODE: 'development' | 'production' | 'test'
  readonly APP_API_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
