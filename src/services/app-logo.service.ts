import {InjectionToken} from '@angular/core';
import {AppLogoVariant} from '@kaelteflow/shared';

/**
 * Provides the exchangeable app logos from the server manifest (`configuration.logos`).
 *
 * Online the logo is loaded directly from the manifest link, offline (or if the link fails) the
 * locally stored copy is used. `undefined` means: no logo configured/available, the caller shows
 * its bundled fallback logo.
 */
export interface IAppLogoService {
    /** Image source for the variant (reactive, reads signals), `undefined` → use the bundled fallback. */
    src(variant: AppLogoVariant): string | undefined;

    /** Reports that `src` could not be loaded, so the next source (local copy → fallback) is used. */
    reportError(variant: AppLogoVariant, src: string): void;
}

export const APP_LOGO_SERVICE = new InjectionToken<IAppLogoService>('APP_LOGO_SERVICE');
