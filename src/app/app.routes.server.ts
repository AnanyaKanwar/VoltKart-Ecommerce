import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'product/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => {
      // Return empty array - product details are rendered on-demand
      return [];
    }
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
