import {InjectionToken} from "@angular/core";
import {Observable} from 'rxjs';
import {
  CustomerObject,
  CustomerObjectResponse,
  CustomerObjectsResponse,
  IDatabaseEntry,
  UsersResponse
} from '@kaelteflow/shared';

export interface IObjectsService {

  getObjects(q: string): Observable<CustomerObjectsResponse>;

  getObject(id: string): Observable<CustomerObjectResponse>;

  getAccounts(
      q: string,
      customerObject: IDatabaseEntry<CustomerObject>,
  ): Observable<UsersResponse>;
}

export const CUSTOMER_OBJECT_SERVICE = new InjectionToken<IObjectsService>('CUSTOMER_OBJECT_SERVICE');
