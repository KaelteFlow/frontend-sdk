import {Component, EventEmitter, Input, Output} from '@angular/core';
import {DataService} from '../../services/data.service';
import { ButtonComponent } from '@kaelteflow-intern/frontend-theme';
import {NgxFileDropEntry, NgxFileDropModule} from 'ngx-file-drop';
import {from, map, mergeMap, switchMap, take, toArray} from 'rxjs';
import {HttpClient, HttpResponse} from '@angular/common/http';
import SparkMD5 from 'spark-md5';
import {
  CreateFileUploadResponse,
  FileResponse,
  FileWithDownload,
  IDatabaseEntry
} from '@kaelteflow/shared';

@Component({
  selector: 'app-file-upload',
  imports: [ButtonComponent, NgxFileDropModule],
  templateUrl: './file-upload.component.html',
  styleUrl: './file-upload.component.css',
})
export class FileUploadComponent {
  @Input()
  type!: 'file-input' | 'button' | 'dropzone';

  @Input()
  accept!: string | string[];

  @Input()
  multiple: boolean = false;

  @Input()
  allowFolders: boolean = false;

  @Input()
  disabled: boolean = false;

  @Input()
  document?: IDatabaseEntry<FileWithDownload>;

  @Output()
  documentChange = new EventEmitter<IDatabaseEntry<FileWithDownload>>();

  constructor(
    protected dataService: DataService,
    protected http: HttpClient,
  ) {}

  private uploadFile(file: File) {
    from(this.calculateMD5(file))
      .pipe(
        // 1. Initialen Request ausführen
        switchMap((hash) =>
          this.dataService.post<
            CreateFileUploadResponse,
            { size: number; type: string; name: string; hash: string }
          >('v1/files/upload', {
            data: {
              size: file.size,
              type: file.type,
              name: file.name,
              hash,
            },
          }),
        ),
        take(1),
        // 2. Parts hochladen & ID mitführen
        switchMap((response0) => {
          const documentId = response0.data._id;

          return from(response0.data.parts).pipe(
            mergeMap((part) => {
              const filePart = file.slice(part.start, part.end);
              const formData = new FormData();
              formData.append('file', filePart, file.name);

              return this.http
                .put<HttpResponse<null>>(part.url, formData, { observe: 'response' })
                .pipe(
                  map((res) => ({
                    part: part.part,
                    etag:
                      res.headers.get('etag') || res.headers.get('ETag') || res.headers.get('Etag'),
                  })),
                );
            }, 3), // Max 3 parallele Uploads
            toArray(), // Wartet, bis alle Parts hochgeladen sind
            // Packt das ETag-Array und die documentId zusammen
            map((eTags) => ({ documentId, parts: eTags })),
          );
        }),
        // 3. Complete-Request ausführen
        switchMap(({ documentId, parts }) =>
          this.dataService.post<
            FileResponse,
            { parts: Array<{ part: number; etag: string | null }> }
          >('v1/files/upload/{0}/complete', {
            data: { parts },
            params: [documentId],
          }),
        ),
      )
      .subscribe({
        next: (response1) => {
          this.document = response1.data;
          this.documentChange.emit(this.document);
        },
        error: (err) => console.error('Upload fehlgeschlagen:', err),
      });
  }

  private calculateMD5(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const chunkSize = 2097152; // 2MB Chunks
      const chunks = Math.ceil(file.size / chunkSize);
      const spark = new SparkMD5.ArrayBuffer();
      const fileReader = new FileReader();
      let currentChunk = 0;

      fileReader.onload = (e) => {
        if (e.target?.result) {
          spark.append(e.target.result as ArrayBuffer);
          currentChunk++;

          if (currentChunk < chunks) {
            loadNext();
          } else {
            resolve(spark.end()); // Liefert den fertigen MD5-Hex-Hash
          }
        }
      };

      fileReader.onerror = (error) => reject(error);

      function loadNext() {
        const start = currentChunk * chunkSize;
        const end = Math.min(start + chunkSize, file.size);
        fileReader.readAsArrayBuffer(file.slice(start, end));
      }

      loadNext();
    });
  }

  protected fileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files) return;

    for (let i = 0; i < input.files.length; i++) this.uploadFile(input.files.item(i)!);
  }

  protected async dropped(droppedFiles: NgxFileDropEntry[]) {
    if (!this.multiple && droppedFiles.length > 1) return;

    for (const droppedFile of droppedFiles) {
      if (!droppedFile.fileEntry.isFile) continue;
      const droppedFileEntry = droppedFile.fileEntry as FileSystemFileEntry;

      const file: File = await new Promise((resolve, reject) =>
        droppedFileEntry.file(resolve, reject),
      );
      this.uploadFile(file);
    }
  }
}
