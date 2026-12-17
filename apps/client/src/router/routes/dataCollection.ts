import { defineRoute } from '../routeTypes';

export default defineRoute({
  path: '/data-collection',
  component: () => import('@/pages/DataCollectionPage.vue'),
  meta: {
    name: 'navigation.data_collection',
    rank: 15,
    icon: {
      type: 'svg',
      draw: (addPath) => {
        addPath('M4 5h16v14H4z');
        addPath('M8 9h8');
        addPath('M8 13h5');
      },
    },
  },
});
