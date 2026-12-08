import {InjectionToken, Signal} from '@angular/core';
import {IServerManifest} from '@kaelteflow/shared';

/**
 * Manifest of the connected server (name, configuration, company data …), provided by the core.
 * `undefined` until it has been loaded.
 */
export const SERVER_MANIFEST = new InjectionToken<Signal<IServerManifest | undefined>>('SERVER_MANIFEST');
