import {InjectionToken} from '@angular/core';
import {Observable} from "rxjs";
import {UserResponse, UsersResponse} from '@kaelteflow/shared';

export interface IUserService {
  getUsers(q: string): Observable<UsersResponse>;

  getUser(id: string): Observable<UserResponse>;
}

export const USER_SERVICE = new InjectionToken<IUserService>("USER_SERVICE");