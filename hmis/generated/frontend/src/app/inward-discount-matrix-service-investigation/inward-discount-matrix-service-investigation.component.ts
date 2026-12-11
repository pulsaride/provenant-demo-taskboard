import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardDiscountMatrixControllerApi } from '../api/inward-discount-matrix-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { ItemScope, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-discount-matrix-service-investigation',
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
      <button type="button" (click)="saveForServiceInvestigation()" [disabled]="submitting()">Add </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paymentScheme" type="text" autocomplete="off" [value]="label_paymentScheme()" (input)="suggest_paymentScheme($any($event.target).value)" (blur)="blur_paymentScheme()" />
      <ul role="listbox" [hidden]="suggestions_paymentScheme().length === 0">@for (suggestion of suggestions_paymentScheme(); track suggestion['value']) {<li role="option" (mousedown)="pick_paymentScheme(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to categories not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">All BHT Types</option>
        @for (item of paymentMethodForAdmissionOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <!-- TODO(widget): p:autoComplete bound to creditCompany not emitted: widget_attributes_unsupported (maxResults, onkeydown) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="discountPercent" type="text" formControlName="discountPercent" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to discountPercent not reproduced: autocomplete -->
      <button type="button" (click)="loadServiceInvestigation()" [disabled]="submitting()">Fill</button>
      <button type="button" (click)="loadServiceInvestigation()" [disabled]="submitting()">loadServiceInvestigation</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): p:dataTable bound to inwardDiscountMatrixController.items not emitted: table_attributes_unsupported (filteredValue) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="setupScopeNames" formControlName="setupScopeNames" multiple>
        <!-- TODO(options): not emitted: item_mapping_unresolved -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to setupScopeNames not reproduced: layout -->
      <button type="button" (click)="checkDiscountSetup()" [disabled]="submitting()">Check</button>
      <span>{{ displayValues.legacyCategoryCount }}</span>
      <button type="button" (click)="copyLegacyInvestigationCategories()" [disabled]="submitting()">Store as Category</button>
      <button type="button" (click)="allowDiscountsForSetupScopes()" [disabled]="submitting()">Allow Discounts</button>
      <!-- TODO(p:commandButton class=ui-button-danger event=action) bound to inwardDiscountMatrixController.delete: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InwardDiscountMatrixServiceInvestigationComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { legacyCategoryCount: number } = { legacyCategoryCount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentScheme: [''],
    department: [''],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    discountPercent: [0],
    setupScopeNames: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  protected inwardDiscountMatrixController: { paymentMethod: PaymentMethod | null; discountPercent: number | null; setupScopeNames: string[]; allSetupScopes: ItemScope[]; legacyCategoryCount: number | null } = { paymentMethod: null, discountPercent: null, setupScopeNames: [], allSetupScopes: [], legacyCategoryCount: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardDiscountMatrixControllerApi: InwardDiscountMatrixControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardDiscountMatrixControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.inwardDiscountMatrixController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('inwardDiscountMatrixController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.inwardDiscountMatrixControllerApi.getDiscountPercent().subscribe({
      next: (value) => { this.inwardDiscountMatrixController.discountPercent = value; /* TODO(read): scalar_control_not_proven: inwardDiscountMatrixController.discountPercent */ },
      error: (error: unknown) => { console.error('inwardDiscountMatrixController.discountPercent', error); },
    });
    this.inwardDiscountMatrixControllerApi.getSetupScopeNames().subscribe({
      next: (value) => { this.inwardDiscountMatrixController.setupScopeNames = value;  },
      error: (error: unknown) => { console.error('inwardDiscountMatrixController.setupScopeNames', error); },
    });
    this.inwardDiscountMatrixControllerApi.getAllSetupScopes().subscribe({
      next: (value) => { this.inwardDiscountMatrixController.allSetupScopes = value;  },
      error: (error: unknown) => { console.error('inwardDiscountMatrixController.allSetupScopes', error); },
    });
    this.inwardDiscountMatrixControllerApi.getLegacyCategoryCount().subscribe({
      next: (value) => { this.inwardDiscountMatrixController.legacyCategoryCount = value;  },
      error: (error: unknown) => { console.error('inwardDiscountMatrixController.legacyCategoryCount', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
    });
  }

  protected saveForServiceInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardDiscountMatrixController.saveForServiceInvestigation
    // business logic not yet extracted for saveForServiceInvestigation — see eir::uir's module docs
    console.warn("saveForServiceInvestigation: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected loadServiceInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardDiscountMatrixController.loadServiceInvestigation
    // business logic not yet extracted for loadServiceInvestigation — see eir::uir's module docs
    console.warn("loadServiceInvestigation: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected checkDiscountSetup(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardDiscountMatrixController.checkDiscountSetup
    // business logic not yet extracted for checkDiscountSetup — see eir::uir's module docs
    console.warn("checkDiscountSetup: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected copyLegacyInvestigationCategories(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardDiscountMatrixController.copyLegacyInvestigationCategories
    // business logic not yet extracted for copyLegacyInvestigationCategories — see eir::uir's module docs
    console.warn("copyLegacyInvestigationCategories: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected allowDiscountsForSetupScopes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardDiscountMatrixController.allowDiscountsForSetupScopes
    // business logic not yet extracted for allowDiscountsForSetupScopes — see eir::uir's module docs
    console.warn("allowDiscountsForSetupScopes: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_paymentScheme = signal<readonly Record<string, string>[]>([]);
  protected readonly label_paymentScheme = signal<string>('');

  protected suggest_paymentScheme(text: string): void {
    this.label_paymentScheme.set(text);
    this.form.get('paymentScheme')?.setValue('');
    if (text.length < 1) {
      this.suggestions_paymentScheme.set([]);
      return;
    }
    this.paymentSchemeControllerApi.getCompletePaymentScheme({ query: text }).subscribe({
      next: (list) => this.suggestions_paymentScheme.set(list ?? []),
      error: (error: unknown) => console.error('completePaymentScheme', error),
    });
  }

  protected pick_paymentScheme(suggestion: Record<string, string>): void {
    this.label_paymentScheme.set(suggestion['label']);
    this.form.get('paymentScheme')?.setValue(suggestion['value']);
    this.suggestions_paymentScheme.set([]);
  }

  protected blur_paymentScheme(): void {
    this.suggestions_paymentScheme.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('paymentScheme')?.value === '') {
      this.label_paymentScheme.set('');
    }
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
