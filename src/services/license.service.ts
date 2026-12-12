import { InjectionToken, Signal } from '@angular/core';

/** License state as seen by the app (incl. the verification of the server). */
export type KfAppLicenseState =
  | 'checking'
  | 'valid'
  | 'warning'
  | 'readOnly'
  | 'missing'
  | 'untrusted'
  | 'identityChanged'
  | 'unreachable';

export type KfLicenseLimitKind = 'users' | 'customers' | 'objects';

/**
 * License of the connected server for modules (read only, UI hints). The server enforces limits and the read-only
 * mode, the app only adapts the interface. Implemented by the app.
 */
export interface KfLicenseApi {
  readonly state: Signal<KfAppLicenseState>;
  /** `true` in the states `valid` and `warning` */
  readonly canWrite: Signal<boolean>;
  hasFeature(feature: string): boolean;
  /** Limit of the license, `null` = unlimited */
  limit(kind: KfLicenseLimitKind): number | null;
  /** Free places, `null` = unlimited */
  remaining(kind: KfLicenseLimitKind): number | null;
  /** `canWrite()` and a free place left */
  canCreate(kind: KfLicenseLimitKind): boolean;
}

export const KF_LICENSE_API = new InjectionToken<KfLicenseApi>('KF_LICENSE_API');
