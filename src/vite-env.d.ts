/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Where "Open the portal" links to (the hotel front end). */
  readonly VITE_APP_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
