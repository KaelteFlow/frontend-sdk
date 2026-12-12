import {
  Component,
  ComponentRef,
  computed,
  inject,
  InjectionToken,
  input,
  inputBinding,
  model,
  OnDestroy,
  OnInit,
  Signal,
  signal,
  Type,
  twoWayBinding,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import {DynamicCatalog, DynamicField, DynamicValue, DynamicValues} from '@kaelteflow/shared';

/** What a dynamic fields form offers to its parent (implemented by the core component). */
export interface IDynamicFieldsForm {
  /** No errors (warnings don't count) */
  readonly valid: Signal<boolean>;
  /** "Feld: Pflichtfeld", … – for the hint when saving is not possible */
  readonly errorList: Signal<string[]>;
  /** Empty visible fields with a default ("Standardwerte übernehmen") */
  readonly pendingDefaults: Signal<string[]>;
  /** Fills all empty fields with their defaults, returns the number */
  applyDefaults(): number;
  /** Scrolls to the first invalid field and focuses it */
  focusFirstError(): void;
}

/**
 * Dynamic fields of the core (field catalog "Felder" of the administration) for modules: the form component with
 * live validation, computed fields and read-only display, plus the formatting of values. Provided by the core.
 */
export interface IDynamicFieldsProvider {
  /** Component with the inputs `fieldIds`, `catalog`, `values` (two-way), `lookup`, `readonly`, `showErrors` */
  component: Type<IDynamicFieldsForm>;
  /** Display text of a value: number with format + unit, Ja/Nein, name of the selected option, "–" if empty */
  format(field: DynamicField | undefined, value: DynamicValue | undefined | null): string;
}

export const DYNAMIC_FIELDS_PROVIDER = new InjectionToken<IDynamicFieldsProvider>('DYNAMIC_FIELDS_PROVIDER');

/**
 * Renders the dynamic fields form of the core in a module – same look and rules as master data and protocols of
 * systems (Text, Zahl, Ja/Nein, Auswahl, Gruppe, Umschaltung, berechnete Felder).
 *
 * <kf-dynamic-fields #form [fieldIds]="type.fields" [catalog]="catalog" [(values)]="values" [showErrors]="submitted" />
 * `form.valid()`, `form.errorList()`, `form.focusFirstError()` like the core component.
 */
@Component({
  selector: 'kf-dynamic-fields',
  template: `
    <ng-container #outlet />
    @if (!provider) {
      <p class="text-sm text-gray-500 dark:text-gray-400">Die Felder können hier nicht angezeigt werden.</p>
    }
  `,
})
export class DynamicFieldsHostComponent implements IDynamicFieldsForm, OnInit, OnDestroy {
  protected readonly provider = inject(DYNAMIC_FIELDS_PROVIDER, { optional: true });

  readonly fieldIds = input.required<string[]>();
  readonly catalog = input.required<DynamicCatalog>();
  readonly values = model<Record<string, unknown>>({});
  readonly lookup = input<DynamicValues | undefined>(undefined);
  readonly readonly = input(false);
  readonly showErrors = input(false);

  @ViewChild('outlet', { read: ViewContainerRef, static: true })
  private outlet!: ViewContainerRef;
  private readonly ref = signal<ComponentRef<IDynamicFieldsForm> | undefined>(undefined);

  readonly valid = computed(() => this.ref()?.instance.valid() ?? true);
  readonly errorList = computed(() => this.ref()?.instance.errorList() ?? []);
  readonly pendingDefaults = computed(() => this.ref()?.instance.pendingDefaults() ?? []);

  ngOnInit() {
    if (!this.provider) return;
    this.ref.set(this.outlet.createComponent(this.provider.component, {
      bindings: [
        inputBinding('fieldIds', this.fieldIds),
        inputBinding('catalog', this.catalog),
        twoWayBinding('values', this.values),
        inputBinding('lookup', this.lookup),
        inputBinding('readonly', this.readonly),
        inputBinding('showErrors', this.showErrors),
      ],
    }));
  }

  ngOnDestroy() {
    this.ref()?.destroy();
  }

  applyDefaults(): number {
    return this.ref()?.instance.applyDefaults() ?? 0;
  }

  focusFirstError() {
    this.ref()?.instance.focusFirstError();
  }
}
