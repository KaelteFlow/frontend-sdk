import { InjectionToken, Signal } from '@angular/core';
import { IRealtimeEvent } from '@kaelteflow/shared';
import { Observable } from 'rxjs';

/**
 * Realtime connection to the server for core and modules, only for logged in accounts. Implemented by the app.
 *
 * ```ts
 * private realtime = inject(KF_REALTIME, { optional: true });
 *
 * this.realtime?.channel<{ id: string }>('m/toolpool/tools')
 *   .pipe(takeUntilDestroyed())
 *   .subscribe(({ event, data }) => this.list.reload());
 * ```
 * Events are missed while the connection is lost: load the data again when `connected` becomes `true`.
 */
export interface IRealtimeApi {
  readonly connected: Signal<boolean>;
  /**
   * Events of a channel (`m/<module id>/<name>`), optionally of a single entry. Subscribed as long as somebody listens,
   * also again after an interruption. Without permission nothing arrives, the server checks it all the time.
   */
  channel<T = unknown>(channel: string, key?: string): Observable<IRealtimeEvent<T>>;
  /** Sends a message to the server and resolves with its answer. Rejects without connection or permission. */
  send<T = unknown>(channel: string, data: unknown, key?: string): Promise<T>;
}

export const KF_REALTIME = new InjectionToken<IRealtimeApi>('KF_REALTIME');
