import {InjectionToken} from '@angular/core';

/**
 * Code formats a capture request may ask for.
 * Kept independent of any scanner implementation (ML Kit, BarcodeDetector, ...).
 */
export type CaptureCodeFormat = 'qr' | 'datamatrix' | 'code128';

/** A code that has to be present on the captured photo. */
export interface ICaptureSlot {
  /** Stable key, e.g. `top` / `bottom`. */
  key: string;
  /** Human readable label shown in the scanner, e.g. `Deckel`. */
  label: string;
  /** Optional short hint shown below the label. */
  hint?: string;
  /** Decides whether a detected raw value belongs to this slot. */
  match: (raw: string) => boolean;
  /**
   * Optional slots don't block the confirmation on their own.
   * Use {@link ICaptureRequest.validate} for conditional requirements.
   */
  optional?: boolean;
}

/**
 * Fallback if a code can't be detected: the user types the number printed on the label.
 * Results are flagged as manual so the caller can mark them in its history.
 */
export interface ICaptureManualEntry {
  /** Label of the input, e.g. `Nummer vom Aufkleber`. */
  label: string;
  placeholder?: string;
  /**
   * Maps the typed text to codes for the given (missing) slot keys.
   * Return an error message if the input is invalid.
   */
  resolve: (input: string, missingSlots: string[]) => Record<string, string> | string;
}

export interface ICaptureRequest {
  title: string;
  description?: string;
  /** Codes that must all be detected on the same photo. */
  slots: ICaptureSlot[];
  /** Illustration shown to the user (image URL or `data:` URL, e.g. an SVG sketch). */
  illustration?: string;
  formats?: CaptureCodeFormat[];
  /**
   * Additional, domain specific validation once all slots are detected
   * (e.g. "all codes belong to the same item"). Return an error message or `null`.
   */
  validate?: (codes: Record<string, string>) => string | null;
  /** Enables typing the code by hand when it can't be detected (offered on the review after a manual shot). */
  manualEntry?: ICaptureManualEntry;
}

export interface ICaptureResult {
  /** The proof photo (JPEG). */
  photo: Blob;
  /** Slot key -> detected raw value. */
  codes: Record<string, string>;
  /** Slot keys whose code was typed by hand (fallback), not detected on the photo. */
  manualSlots: string[];
}

/** Feedback of the caller for a scanned code in continuous scan mode. */
export interface IScanFeedback {
  /**
   * - `accepted`: added (shown in the list of the scanner)
   * - `rejected`: valid code but not usable (message is shown)
   * - `ignored`: not relevant / duplicate (nothing shown)
   * - `finish`: close the scanner immediately (e.g. the caller continues with another flow)
   */
  status: 'accepted' | 'rejected' | 'ignored' | 'finish';
  /** Label for the list (accepted) or the toast (rejected). */
  label?: string;
  message?: string;
  /** Optionally replaces the scanner title / description (e.g. once a mode was decided). */
  title?: string;
  description?: string;
}

export interface IScanRequest {
  title: string;
  description?: string;
  formats?: CaptureCodeFormat[];
  /** Name of the collected list, e.g. `Warenkorb`. */
  listTitle?: string;
  /** Font Awesome icon (without `fa-`) of the list, e.g. `cart-shopping`. */
  listIcon?: string;
  /** Label of the finish button, e.g. `Weiter zur Buchung`. */
  doneLabel?: string;
  /** Called once per distinct code; the scanner shows the feedback. `manual` = typed by hand (fallback). */
  onCode: (raw: string, source: 'scan' | 'manual') => Promise<IScanFeedback>;
  /**
   * Fallback if a code can't be scanned: after a few seconds without result the user can type the
   * number printed on the label. `toRaw` converts it into the raw code value (or `null` if invalid).
   */
  manualEntry?: {
    label: string;
    placeholder?: string;
    toRaw: (input: string) => string | null;
    invalidMessage?: string;
  };
  /** Called when the user removes an accepted entry in the scanner list. */
  onRemove?: (raw: string) => void;
}

export interface ICodeCaptureService {
  /** `false` on devices without camera based code capture (e.g. desktop). */
  isSupported(): Promise<boolean>;

  /**
   * Opens a live camera window. A proof photo is taken automatically as soon as all
   * required codes are visible in the same frame; a manual shutter appears after a few seconds.
   * Resolves with `null` when the user cancels.
   */
  capture(request: ICaptureRequest): Promise<ICaptureResult | null>;

  /**
   * Continuous scanning (no photo), e.g. to collect several items.
   * Resolves with the accepted raw values when the user finishes (or a feedback returned `finish`),
   * `null` when cancelled.
   */
  scan(request: IScanRequest): Promise<string[] | null>;
}

export const CODE_CAPTURE_SERVICE = new InjectionToken<ICodeCaptureService>('CODE_CAPTURE_SERVICE');
