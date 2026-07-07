/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL?: string;
  readonly PUBLIC_SEO_TITLE?: string;
  readonly PUBLIC_SEO_DESCRIPTION?: string;
  readonly PUBLIC_SEO_KEYWORDS?: string;
  readonly PUBLIC_SEO_AUTHOR?: string;
  readonly PUBLIC_OTEL_EXPORTER_OTLP_TRACES_ENDPOINT?: string;
  readonly PUBLIC_LINKEDIN_URL?: string;
  readonly PUBLIC_CONTACT_EMAIL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
