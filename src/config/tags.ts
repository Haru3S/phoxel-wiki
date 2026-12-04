export const vocabulary: Record<string, string> = {
  authoring: 'Authoring', overview: 'Overview', development: 'Development',
  installation: 'Installation', configuration: 'Configuration', troubleshooting: 'Troubleshooting',
};
export function normalizeTags(tags: string[]) {
  const normalized = [...new Set(tags.map(t => t.trim().toLowerCase().replace(/[\s_]+/g, '-')))];
  for (const tag of normalized) if (!Object.hasOwn(vocabulary, tag)) throw new Error(`Unknown tag: ${tag}. Use the shared vocabulary.`);
  return normalized;
}
