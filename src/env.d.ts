/// <reference types="vite/client" />
declare const __VERSION__: string;
declare module "*.md?raw" {
  const text: string;
  export default text;
}
