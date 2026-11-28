import {inject, InjectionToken, Pipe, PipeTransform} from '@angular/core';
import {Observable} from 'rxjs';
import { IDatabaseEntry, IFile } from "@kaelteflow/shared";

@Pipe({
  name: 'resolveImageSrc',
})
export class ImageSrcPipe implements PipeTransform {
  private imageSrc_pipe = inject(IMAGE_SRC_PIPE);

  transform(value: string | undefined): Observable<IDatabaseEntry<IFile>> {
    return this.imageSrc_pipe.transform(value);
  }
}

export const IMAGE_SRC_PIPE = new InjectionToken<PipeTransform>("IMAGE_SRC_PIPE");