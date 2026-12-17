/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** E-mail de contato publicado no site. Vazio: o site mostra só o LinkedIn (ADR-0003). */
  readonly PUBLIC_CONTACT_EMAIL?: string;
  /** WhatsApp de contato, só dígitos com DDI e DDD. Vazio: não aparece. */
  readonly PUBLIC_CONTACT_WHATSAPP?: string;
  /** CNPJ exibido no rodapé. Vazio: não aparece. */
  readonly PUBLIC_CNPJ?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
