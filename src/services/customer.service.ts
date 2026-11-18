import {InjectionToken} from '@angular/core';
import {Observable} from 'rxjs';
import {
  ICustomer,
  IDatabaseEntry,
  CustomerResponse,
  CustomersResponse,
  UsersResponse, CustomerObjectsResponse
} from '@kaelteflow/shared';

export interface ICustomerService {

  getCustomers(q: string): Observable<CustomersResponse>;

  getCustomer(id: string): Observable<CustomerResponse>;

  getObjects(
    q: string,
    customer: IDatabaseEntry<ICustomer> | string,
  ): Observable<CustomerObjectsResponse>;

  getAccounts(
    q: string,
    customer: IDatabaseEntry<ICustomer> | string,
  ): Observable<UsersResponse>;
}

export const CUSTOMER_SERVICE = new InjectionToken<ICustomerService>('CUSTOMER_SERVICE');