import {InjectionToken, Signal} from '@angular/core';
import {IDatabaseEntry, IUser, RequiredScopes} from '@kaelteflow/shared';

export interface IAuthService {
  get authedUser(): Signal<IDatabaseEntry<IUser> | undefined>;
  get isAuthorized(): Signal<boolean>;

  hasPermission(requiredScopes: RequiredScopes, mode?: 'all' | 'any'): boolean;
  removeTokens(): void;
}

export const AUTH_SERVICE = new InjectionToken<IAuthService>('AUTH_SERVICE');