export const routeLoaders = {
  '/services': () => import('./pages/Services'),
  '/history': () => import('./pages/History'),
  '/resources': () => import('./pages/Resources'),
  '/open-position': () => import('./pages/OpenPosition'),
  '/contact': () => import('./pages/Contact'),
};

export function prefetchRoute(to) {
  if (!to) return;
  const path = to.split('#')[0];
  routeLoaders[path]?.();
}
