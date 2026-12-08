import {InjectionToken, Signal} from '@angular/core';

export type LabelPrinterState = 'disconnected' | 'connecting' | 'connected' | 'printing';

export interface ILabelPrinterInfo {
  /** Model name, e.g. `B1`. */
  model?: string;
  /** Printer resolution in dots per millimeter (e.g. 8 for 203 dpi). */
  dotsPerMm: number;
  /** Width of the print head in dots (maximum label width across the head). */
  printheadPixels: number;
  batteryPercent?: number;
}

export interface ILabelPrintPage {
  /** Black on white label image, 1 canvas pixel = 1 printer dot. */
  canvas: HTMLCanvasElement;
  /** Copies of this page. @default 1 */
  quantity?: number;
}

export interface ILabelPrintOptions {
  /**
   * Rotate the canvas by 90° before printing (label roll orientation).
   * Without this option the canvas is rotated automatically only if it doesn't fit the print head.
   */
  rotate?: boolean;
  /** Print density (printer specific range); printer default when omitted. */
  density?: number;
  /** Called with the overall progress (0..1). */
  onProgress?: (progress: number) => void;
}

export interface ILabelPrinterService {
  readonly state: Signal<LabelPrinterState>;
  readonly printer: Signal<ILabelPrinterInfo | null>;

  /** `false` if no supported connection type (Bluetooth) is available on this device. */
  isSupported(): Promise<boolean>;

  /** Opens the device picker and connects to a label printer. */
  connect(): Promise<ILabelPrinterInfo>;

  disconnect(): Promise<void>;

  /** Prints the given pages as one print job (connects first if necessary). */
  print(pages: ILabelPrintPage[], options?: ILabelPrintOptions): Promise<void>;
}

export const LABEL_PRINTER_SERVICE = new InjectionToken<ILabelPrinterService>('LABEL_PRINTER_SERVICE');
