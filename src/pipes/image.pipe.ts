import {inject, InjectionToken, Pipe, PipeTransform} from '@angular/core';
import {Observable} from 'rxjs';
import { IDatabaseEntry, IFile } from '@kaelteflow/shared';

@Pipe({
  name: 'image',
})
export class ImagePipe implements PipeTransform {
  private image_pipe = inject(IMAGE_PIPE);

  transform(value: string | undefined): Observable<IDatabaseEntry<IFile>> {
    return this.image_pipe.transform(value);
  }
}

export const IMAGE_PIPE = new InjectionToken<PipeTransform>('IMAGE_PIPE');
