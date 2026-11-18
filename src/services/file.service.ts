import {InjectionToken} from '@angular/core';
import {Observable} from 'rxjs';
import {FileResponse} from '@kaelteflow/shared';

export interface IFileService {
  getFile(id: string): Observable<FileResponse>;
}

export const FILE_SERVICE = new InjectionToken<IFileService>('FILE_SERVICE');