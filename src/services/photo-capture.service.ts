import {InjectionToken} from '@angular/core';

export interface IPhotoCaptureRequest {
  title: string;
  description?: string;
  /**
   * Width / height of the resulting photos, e.g. `4 / 5`.
   * Values below 1 = portrait. The preview shows exactly this crop.
   */
  aspectRatio: number;
  /** Maximum number of photos in one session. @default 10 */
  maxPhotos?: number;
  /** Longest side of the resulting JPEGs in pixels. @default 2400 */
  maxSide?: number;
}

export interface IPhotoCaptureService {
  /** `false` on devices without camera UI (e.g. desktop) – use a file input there. */
  isSupported(): Promise<boolean>;

  /**
   * Opens the camera UI. Several photos can be taken and removed again before confirming.
   * Resolves with the photos (JPEG, cropped to the aspect ratio) or `null` when cancelled.
   */
  capture(request: IPhotoCaptureRequest): Promise<Blob[] | null>;
}

export const PHOTO_CAPTURE_SERVICE = new InjectionToken<IPhotoCaptureService>('PHOTO_CAPTURE_SERVICE');
