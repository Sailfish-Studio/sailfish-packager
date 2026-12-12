/// <reference types="vite/client" />

declare module '*.svelte' {
  const component: new (options: {
    target: Element | null;
    props?: Record<string, unknown>;
    anchor?: Node;
    intro?: boolean;
  }) => {$destroy: () => void};
  export default component;
}

declare module '*?unstructure' {
  const messages: Record<string, unknown>;
  export default messages;
}

declare module 'sha.js/sha256' {
  interface Sha256Hash {
    update (data: Uint8Array | string): Sha256Hash;
    digest (encoding: 'hex'): string;
  }
  function createSha256 (): Sha256Hash;
  export default createSha256;
}
