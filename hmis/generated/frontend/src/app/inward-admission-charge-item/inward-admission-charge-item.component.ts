import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AdmissionChargeItemControllerApi } from '../api/admission-charge-item-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-admission-charge-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
      <br>
      <br>
      <br>
      <br>
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): p:autoComplete bound to filterItem not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="filterAdmissionType" formControlName="filterAdmissionType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to filterAdmissionType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="filterPaymentMethod" formControlName="filterPaymentMethod">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of paymentMethodForAdmissionOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to filterPaymentMethod not reproduced: class -->
      <button type="button" (click)="search()" [disabled]="submitting()">Search</button>
      <button type="button" (click)="clearFilters()" [disabled]="submitting()">Clear</button>
      <!-- TODO(widget): p:dataTable bound to admissionChargeItemController.items not emitted: table_attributes_unsupported (stickyHeader) -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">New</button>
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of paymentMethodForAdmissionOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <!-- TODO(widget): p:inputNumber bound to price not emitted: widget_not_proven -->
      <!-- TODO(widget): p:inputNumber bound to qty not emitted: widget_not_proven -->
      <!-- TODO(widget): p:inputNumber bound to orderNo not emitted: widget_not_proven -->
      <!-- TODO(p:commandButton class=ui-button-info ui-button-outlined w-100 event=action process=&#64;this acFilterItem selFilterAdmissionType selFilterPaymentMethod update=tblAdmissionCharges) bound to admissionChargeItemController.search: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary w-100 event=action process=&#64;this update=acFilterItem selFilterAdmissionType selFilterPaymentMethod tblAdmissionCharges) bound to admissionChargeItemController.clearFilters: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info ui-button-outlined event=action process=&#64;this update=:formAdmissionCharges:gpChargeDetail) bound to offset:8270: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=btnSaveCharge gpChargeDetail update=tblAdmissionCharges gpChargeDetail growl) bound to admissionChargeItemController.saveSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info ui-button-outlined mx-2 event=action process=btnAddCharge update=gpChargeDetail) bound to admissionChargeItemController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-danger event=action onclick=if (!confirm(&#39;Retire this admission charge?&#39;)) return false; process=btnDeleteCharge update=tblAdmissionCharges gpChargeDetail growl) bound to admissionChargeItemController.delete: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InwardAdmissionChargeItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    filterAdmissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    filterPaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected admissionChargeItemController: { filterPaymentMethod: PaymentMethod | null } = { filterPaymentMethod: null };

  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly admissionChargeItemControllerApi: AdmissionChargeItemControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.admissionChargeItemControllerApi.getFilterPaymentMethod().subscribe({
      next: (value) => { this.admissionChargeItemController.filterPaymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('admissionChargeItemController.filterPaymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('filterPaymentMethod', this.paymentMethodForAdmissionOptions(), (item) => item.value);
    this.defaultFirstOption('paymentMethod', this.paymentMethodForAdmissionOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected search(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: admissionChargeItemController.search
    // business logic not yet extracted for search — see eir::uir's module docs
    console.warn("search: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearFilters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: admissionChargeItemController.clearFilters
    // business logic not yet extracted for clearFilters — see eir::uir's module docs
    console.warn("clearFilters: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: admissionChargeItemController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: admissionChargeItemController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
