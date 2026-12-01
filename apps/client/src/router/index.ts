import type { RouteDefinition } from './routeTypes';

export type RouteModule = {
  default: RouteDefinition;
};

export type RouteModuleLoader = () => Promise<RouteModule>;

export const routeLoaders: Record<string, RouteModuleLoader> = import.meta.glob<RouteModule>(
  './routes/**/*.ts',
);

let routeDefinitionsPromise: Promise<RouteDefinition[]> | null = null;

export async function loadRouteDefinitions(): Promise<RouteDefinition[]> {
  routeDefinitionsPromise ??= Promise.all(
    Object.values(routeLoaders).map(async (loadRoute) => (await loadRoute()).default),
  ).then((routes) =>
    [...routes].sort(
      (left, right) =>
        left.meta.rank - right.meta.rank || left.meta.name.localeCompare(right.meta.name),
    ),
  );

  return routeDefinitionsPromise;
}
