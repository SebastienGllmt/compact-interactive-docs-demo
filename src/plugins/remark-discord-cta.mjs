/**
 * Remark plugin: insert <DiscordCTA /> after the first paragraph
 * in every blog post. DiscordCTA is registered globally via
 * src/theme/MDXComponents.tsx, so MDX resolves it without an import.
 */
export default function remarkDiscordCTA() {
  return (tree) => {
    const idx = tree.children.findIndex((node) => node.type === 'paragraph');
    if (idx < 0) return;
    tree.children.splice(idx + 1, 0, {
      type: 'mdxJsxFlowElement',
      name: 'DiscordCTA',
      attributes: [],
      children: [],
    });
  };
}
