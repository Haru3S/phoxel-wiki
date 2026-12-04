import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

export const onRequest = defineRouteMiddleware(context => {
  context.locals.starlightRoute.entry.data.banner = { content: 'Development website. Not an official Phoxel Wiki launch.' };
  // Topic boundaries must compare mounted URLs, not bare content IDs.
  // This also protects pagination when the same registry is built at a project base.
  if (context.locals.starlightSidebarTopics?.isPageWithTopic) {
    const route = context.locals.starlightRoute;
    const links: Array<{ href: string }> = [];
    function collect(entries: typeof route.sidebar) {
      for (const entry of entries) {
        if (entry.type === 'link') links.push(entry);
        else collect(entry.entries);
      }
    }
    collect(route.sidebar);
    const path = context.url.pathname.replace(/\/$/, '');
    const index = links.findIndex(link => new URL(link.href, context.url).pathname.replace(/\/$/, '') === path);
    if (index === 0) route.pagination.prev = undefined;
    if (index >= 0 && index === links.length - 1) route.pagination.next = undefined;
  }
  // Astro emits the native error page as 404.html even with trailingSlash: always.
  if (context.locals.starlightRoute.id === '404') {
    for (const item of context.locals.starlightRoute.head) {
      if (item.tag === 'link' && item.attrs?.rel === 'canonical') {
        item.attrs.href = new URL(import.meta.env.BASE_URL.replace(/\/$/, '') + '/404.html', context.site).href;
      }
    }
  }
});
