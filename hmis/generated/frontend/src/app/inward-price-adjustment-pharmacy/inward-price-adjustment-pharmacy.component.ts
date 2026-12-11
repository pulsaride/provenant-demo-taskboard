import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardPriceAdjustmntControllerApi } from '../api/inward-price-adjustmnt-controller.api';
import { RoomCategoryControllerApi } from '../api/room-category-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-price-adjustment-pharmacy',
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
      <button type="button" (click)="addForAllCategory()" [disabled]="submitting()">Add For All Category</button>
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Add</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <!-- TODO(widget): p:autoComplete bound to category not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select</option>
        @for (item of paymentMethodForAdmissionOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="roomCategory" formControlName="roomCategory">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to roomCategory not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromPrice" type="text" formControlName="fromPrice" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to fromPrice not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toPrice" type="text" formControlName="toPrice" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to toPrice not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="margin" type="text" formControlName="margin" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to margin not reproduced: autocomplete -->
      <!-- TODO(widget): p:autoComplete bound to creditCompany not emitted: widget_attributes_unsupported (maxResults, onkeydown) -->
      <button type="button" (click)="createCategroyPharmacy()" [disabled]="submitting()">Fill</button>
      <button type="button" (click)="createCategroyPharmacy()" [disabled]="submitting()">createCategroyPharmacy</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): p:dataTable bound to inwardPriceAdjustmntController.items not emitted: table_attributes_unsupported (column:exportValue, editable, filteredValue) -->
      <dialog id="dlg_dlgEdit">
        <header>Edit Price Adjustment</header>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to inwardPriceAdjustmntController.current.department.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardPriceAdjustmntController.current.category.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardPriceAdjustmntController.current.paymentMethod not emitted: endpoint_not_available -->
        <!-- TODO(widget): h:inputText bound to fromPrice not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <!-- TODO(widget): h:inputText bound to toPrice not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <!-- TODO(widget): h:inputText bound to margin not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <!-- TODO(widget): p:autoComplete bound to creditCompany not emitted: widget_attributes_unsupported (maxResults, onkeydown) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="admissionType" formControlName="admissionType">
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: class -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="roomCategory" formControlName="roomCategory">
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
          @for (item of itemsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to roomCategory not reproduced: class -->
        <div class="d-flex justify-content-end mt-3">
          <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
          <button type="button" (click)="saveEdit()" [disabled]="submitting()">Save</button>
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
        <button type="button" (click)="hide_dlgEdit()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton class=ui-button-success mx-1 event=action oncomplete=PF(&#39;dlgEdit&#39;).show() process=&#64;this update=:dlgEditForm) bound to inwardPriceAdjustmntController.prepareEdit: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger mx-1 event=action) bound to inwardPriceAdjustmntController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success mx-1 event=action oncomplete=PF(&#39;dlgEdit&#39;).hide() update=:dlgEditForm :mainForm:inwd) bound to inwardPriceAdjustmntController.saveEdit: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;dlgEdit&#39;).hide()) bound to offset:24380: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardPriceAdjustmentPharmacyComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    department: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    roomCategory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromPrice: [0],
    toPrice: [0],
    margin: [0],
  });


  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  protected inwardPriceAdjustmntController: { paymentMethod: PaymentMethod | null; fromPrice: number | null; toPrice: number | null; margin: number | null } = { paymentMethod: null, fromPrice: null, toPrice: null, margin: null };

  protected roomCategoryController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardPriceAdjustmntControllerApi: InwardPriceAdjustmntControllerApi,
    private readonly roomCategoryControllerApi: RoomCategoryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardPriceAdjustmntControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.inwardPriceAdjustmntController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardPriceAdjustmntController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.roomCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.roomCategoryController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('roomCategoryController.items', error); },
    });
    this.inwardPriceAdjustmntControllerApi.getFromPrice().subscribe({
      next: (value) => { this.inwardPriceAdjustmntController.fromPrice = value; /* TODO(read): scalar_control_not_proven: inwardPriceAdjustmntController.fromPrice */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardPriceAdjustmntController.fromPrice', error); },
    });
    this.inwardPriceAdjustmntControllerApi.getToPrice().subscribe({
      next: (value) => { this.inwardPriceAdjustmntController.toPrice = value; /* TODO(read): scalar_control_not_proven: inwardPriceAdjustmntController.toPrice */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardPriceAdjustmntController.toPrice', error); },
    });
    this.inwardPriceAdjustmntControllerApi.getMargin().subscribe({
      next: (value) => { this.inwardPriceAdjustmntController.margin = value; /* TODO(read): scalar_control_not_proven: inwardPriceAdjustmntController.margin */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardPriceAdjustmntController.margin', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
    });
    this.roomCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('roomCategoryController.items items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('roomCategory', this.itemsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected addForAllCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardPriceAdjustmntController.addForAllCategory
    // business logic not yet extracted for addForAllCategory — see eir::uir's module docs
    console.warn("addForAllCategory: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardPriceAdjustmntController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createCategroyPharmacy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardPriceAdjustmntController.createCategroyPharmacy
    // business logic not yet extracted for createCategroyPharmacy — see eir::uir's module docs
    console.warn("createCategroyPharmacy: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveEdit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardPriceAdjustmntController.saveEdit
    // business logic not yet extracted for saveEdit — see eir::uir's module docs
    console.warn("saveEdit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_dlgEdit(): void {
    (document.getElementById('dlg_dlgEdit') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgEdit(): void {
    (document.getElementById('dlg_dlgEdit') as HTMLDialogElement | null)?.close();
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }
}
