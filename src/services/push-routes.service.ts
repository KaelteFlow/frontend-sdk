import { InjectionToken } from '@angular/core';

/**
 * Where a tap on a push notification leads to. The server sends `data: { type, id }`; modules register their own
 * types (e.g. `register('tool', id => ['/m/toolpool/tools', id])`). Implemented by the app.
 */
export interface KfPushRouteRegistry {
  /** Registers (or replaces) the route for notifications of the type `type`. */
  register(type: string, route: (id: string) => any[]): void;
}

export const KF_PUSH_ROUTES = new InjectionToken<KfPushRouteRegistry>('KF_PUSH_ROUTES');
