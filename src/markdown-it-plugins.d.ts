// markdown-it's plugins for ==highlight==, ~sub~ and ^sup^ have no types of their own
declare module "markdown-it-mark" {
  const plugin: (md: any) => void;
  export default plugin;
}
declare module "markdown-it-sub" {
  const plugin: (md: any) => void;
  export default plugin;
}
declare module "markdown-it-sup" {
  const plugin: (md: any) => void;
  export default plugin;
}
