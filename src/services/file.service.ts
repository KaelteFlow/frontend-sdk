import {InjectionToken} from '@angular/core';
import {Observable} from 'rxjs';
import {FileResponse, FileWithDownload, IDatabaseEntry} from '@kaelteflow/shared';

export interface IFileService {
  getFile(id: string): Observable<FileResponse>;

  /** Uploads a file (chunked) and resolves with the stored file entry. */
  upload(file: File | Blob, name?: string): Observable<IDatabaseEntry<FileWithDownload>>;
}

export const FILE_SERVICE = new InjectionToken<IFileService>('FILE_SERVICE');
