/// <reference types="vite/client" />

/** Date de compilation AAAA-MM-JJ, injectée par vite.config.ts. */
declare const __BUILD_DATE__: string;

declare module "*.vue" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent<{}, {}, unknown>;
  export default component;
}

