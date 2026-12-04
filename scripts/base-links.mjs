export function baseLinks(base) {
  return () => ({
    name: 'phoxel-base-links',
    element: { filter: [], visit(node, context) {
      for (const key of ['href', 'src']) {
        const value = node.properties?.[key];
        if (typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') && base && !value.startsWith(base + '/')) context.setProperty(node, key, base + value);
      }
    } },
  });
}
