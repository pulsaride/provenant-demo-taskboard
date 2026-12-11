import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { OpdMemberShipDiscountControllerApi } from '../api/opd-member-ship-discount-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-payment-scheme-discount-opd-by-department',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paymentScheme" type="text" autocomplete="off" [value]="label_paymentScheme()" (input)="suggest_paymentScheme($any($event.target).value)" (blur)="blur_paymentScheme()" />
      <ul role="listbox" [hidden]="suggestions_paymentScheme().length === 0">@for (suggestion of suggestions_paymentScheme(); track suggestion['value']) {<li role="option" (mousedown)="pick_paymentScheme(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select</option>
        @for (item of allPaymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="margin" type="text" formControlName="margin" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to margin not reproduced: autocomplete -->
      <button type="button" (click)="saveSelectedDepartmentPaymentScheme()" [disabled]="submitting()">Add</button>
      <button type="button" (click)="createItemsDepartmentsPaymentScheme()" [disabled]="submitting()">Fill</button>
      <!-- TODO(widget): p:dataTable bound to opdMemberShipDiscountController.items not emitted: table_attributes_unsupported (editable, filteredValue) -->
    </form>
  `,
})
export class PaymentSchemeDiscountOpdByDepartmentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly allPaymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    paymentScheme: [''],
    department: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    margin: [0],
  });


  protected opdMemberShipDiscountController: { paymentMethod: PaymentMethod | null; margin: number | null } = { paymentMethod: null, margin: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly opdMemberShipDiscountControllerApi: OpdMemberShipDiscountControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.opdMemberShipDiscountControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.opdMemberShipDiscountController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('opdMemberShipDiscountController.paymentMethod', error); },
    });
    this.opdMemberShipDiscountControllerApi.getMargin().subscribe({
      next: (value) => { this.opdMemberShipDiscountController.margin = value; /* TODO(read): scalar_control_not_proven: opdMemberShipDiscountController.margin */ },
      error: (error: unknown) => { console.error('opdMemberShipDiscountController.margin', error); },
    });
    this.enumControllerApi.getAllPaymentMethods$2().subscribe({
      next: (value) => { this.allPaymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.allPaymentMethods~2 items', error); },
    });
  }

  protected saveSelectedDepartmentPaymentScheme(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdMemberShipDiscountController.saveSelectedDepartmentPaymentScheme
    // business logic not yet extracted for saveSelectedDepartmentPaymentScheme — see eir::uir's module docs
    console.warn("saveSelectedDepartmentPaymentScheme: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createItemsDepartmentsPaymentScheme(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdMemberShipDiscountController.createItemsDepartmentsPaymentScheme
    // business logic not yet extracted for createItemsDepartmentsPaymentScheme — see eir::uir's module docs
    console.warn("createItemsDepartmentsPaymentScheme: business logic not yet extracted — see eir::uir's module docs");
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
