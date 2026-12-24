import {InjectionToken} from '@angular/core';
import {DynamicFieldRequestRole} from '@kaelteflow/shared';

/**
 * Nameplate scanner (Typenschild → field values) – implemented in the core, usable by core pages and modules.
 * Photo with the document scanner, on-device text and code recognition, assignment via the Typenschild-Vorlagen of
 * the manufacturer (zones / codes), then labels and regex of the fields. Nothing is saved by the scanner.
 */

export interface INameplateScanRequest {
  /**
   * Fields (ids of the field catalog) the result may contain, e.g. the fields of an Anlagenart.
   * Missing = all fields of the catalog that can be recognized.
   */
  fieldIds?: string[];
  /** Manufacturer (id or name as typed) if already known – otherwise it is recognized on the plate. */
  manufacturer?: string;
  /**
   * Current values. Empty fields are filled directly; other values only after confirmation (dialog), unless
   * `confirmReplace` is `false` – then the result contains them as `conflicts` and `current` stays as it is.
   */
  current?: Record<string, unknown>;
  /** @default true */
  confirmReplace?: boolean;
  /** Upload the photo (purpose "nameplate") and return its id as `photo`. @default true */
  uploadPhoto?: boolean;
  /**
   * Offer to sweep the camera over the plate after the photo (several readings, the most frequent value wins –
   * helps with glare and plates on cylinders). @default true
   */
  sweep?: boolean;
}

/**
 * Where a value came from: barcode / QR code, zone of a template, label or pattern of the field, several readings while
 * sweeping over the plate, guess
 */
export type NameplateValueSource = 'code' | 'zone' | 'label' | 'pattern' | 'sweep' | 'guess';

export interface INameplateScanResult {
  /** `current` with the recognized values merged in */
  values: Record<string, unknown>;
  /** Fields that were filled / changed */
  recognized: string[];
  /** Of those: guessed values that should be checked */
  uncertain: string[];
  /** Recognized values that differ from `current` and were not taken over */
  conflicts: Record<string, unknown>;
  sources: Record<string, NameplateValueSource>;
  /** Values of the fields marked as "Typ" / "Seriennummer" – for modules that don't know the field catalog */
  byRole: Partial<Record<DynamicFieldRequestRole, string>>;
  /** Recognized or given manufacturer; `id` missing = name not in the master data */
  manufacturer?: { id?: string; name: string };
  /** Template that was used */
  template?: { id: string; name: string };
  /** Uploaded photo (file id), to be attached by the caller when saving */
  photo?: string;
  /** Recognized text lines (hint when nothing could be assigned) */
  lines: string[];
}

export interface INameplateScannerService {
  /** `false` outside the native app (web, desktop) */
  readonly supported: boolean;

  /** Resolves with `null` when the user cancels. */
  scan(request?: INameplateScanRequest): Promise<INameplateScanResult | null>;

  /** Opens a stored nameplate photo. */
  openPhoto(fileId: string): void;
}

export const NAMEPLATE_SCANNER_SERVICE = new InjectionToken<INameplateScannerService>('NAMEPLATE_SCANNER_SERVICE');
