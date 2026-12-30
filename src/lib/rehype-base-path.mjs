// Prefixes root-relative URLs ("/...") in rendered Markdown with the site base path,
// so content links keep working when the site lives in a sub-folder (GitHub Pages project site).
export function rehypeBasePath({ base = '/' } = {}) {
  const prefix = base.replace(/\/$/, '');
  const fix = (value) =>
    typeof value === 'string' && prefix && value.startsWith('/') && !value.startsWith('//') && !value.startsWith(prefix + '/')
      ? prefix + value
      : value;
  const walk = (node) => {
    if (node.type === 'element' && node.properties) {
      if ('href' in node.properties) node.properties.href = fix(node.properties.href);
      if ('src' in node.properties) node.properties.src = fix(node.properties.src);
    }
    (node.children || []).forEach(walk);
  };
  return (tree) => walk(tree);
}
