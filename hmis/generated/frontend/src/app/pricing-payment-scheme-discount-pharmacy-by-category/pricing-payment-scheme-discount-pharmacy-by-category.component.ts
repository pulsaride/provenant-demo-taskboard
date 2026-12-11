import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { OpdMemberShipDiscountControllerApi } from '../api/opd-member-ship-discount-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { PharmaceuticalItemCategoryControllerApi } from '../api/pharmaceutical-item-category-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-pricing-payment-scheme-discount-pharmacy-by-category',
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
      <button type="button" (click)="savePharmacyCategoryPaymentSchemeForAllCategoriesAndAllPaymentMethods()" [disabled]="submitting()">Add Discount Percentage for All Categories for All Payment Methods </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="category" formControlName="category">
        <option [ngValue]="null">Select</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select</option>
        @for (item of allPaymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <button type="button" (click)="savePharmacyCategoryPaymentSchemeForAllCategoriesAndSelectedPaymentMethod()" [disabled]="submitting()">Add Discount Percentage for All Categories for Selected Payment Methods </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="margin" type="text" formControlName="margin" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to margin not reproduced: autocomplete -->
      <button type="button" (click)="savePharmacyCategoryPaymentScheme()" [disabled]="submitting()">Add for Category and Payment Method </button>
      <button type="button" (click)="createItemsCategoryPharmacyPaymentScheme()" [disabled]="submitting()">Fill</button>
      <!-- TODO(widget): p:dataTable bound to opdMemberShipDiscountController.items not emitted: table_attributes_unsupported (editable, filteredValue) -->
    </form>
  `,
})
export class PricingPaymentSchemeDiscountPharmacyByCategoryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly allPaymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    paymentScheme: [''],
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    margin: [0],
  });


  protected opdMemberShipDiscountController: { paymentMethod: PaymentMethod | null; margin: number | null } = { paymentMethod: null, margin: null };

  protected pharmaceuticalItemCategoryController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly opdMemberShipDiscountControllerApi: OpdMemberShipDiscountControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
    private readonly pharmaceuticalItemCategoryControllerApi: PharmaceuticalItemCategoryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.pharmaceuticalItemCategoryController.items = value;  },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items', error); },
    });
    this.opdMemberShipDiscountControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.opdMemberShipDiscountController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('opdMemberShipDiscountController.paymentMethod', error); },
    });
    this.opdMemberShipDiscountControllerApi.getMargin().subscribe({
      next: (value) => { this.opdMemberShipDiscountController.margin = value; /* TODO(read): scalar_control_not_proven: opdMemberShipDiscountController.margin */ },
      error: (error: unknown) => { console.error('opdMemberShipDiscountController.margin', error); },
    });
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items items', error); },
    });
    this.enumControllerApi.getAllPaymentMethods$2().subscribe({
      next: (value) => { this.allPaymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.allPaymentMethods~2 items', error); },
    });
  }

  protected savePharmacyCategoryPaymentSchemeForAllCategoriesAndAllPaymentMethods(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdMemberShipDiscountController.savePharmacyCategoryPaymentSchemeForAllCategoriesAndAllPaymentMethods
    // business logic not yet extracted for savePharmacyCategoryPaymentSchemeForAllCategoriesAndAllPaymentMethods — see eir::uir's module docs
    console.warn("savePharmacyCategoryPaymentSchemeForAllCategoriesAndAllPaymentMethods: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected savePharmacyCategoryPaymentSchemeForAllCategoriesAndSelectedPaymentMethod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdMemberShipDiscountController.savePharmacyCategoryPaymentSchemeForAllCategoriesAndSelectedPaymentMethod
    // business logic not yet extracted for savePharmacyCategoryPaymentSchemeForAllCategoriesAndSelectedPaymentMethod — see eir::uir's module docs
    console.warn("savePharmacyCategoryPaymentSchemeForAllCategoriesAndSelectedPaymentMethod: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected savePharmacyCategoryPaymentScheme(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdMemberShipDiscountController.savePharmacyCategoryPaymentScheme
    // business logic not yet extracted for savePharmacyCategoryPaymentScheme — see eir::uir's module docs
    console.warn("savePharmacyCategoryPaymentScheme: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createItemsCategoryPharmacyPaymentScheme(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdMemberShipDiscountController.createItemsCategoryPharmacyPaymentScheme
    // business logic not yet extracted for createItemsCategoryPharmacyPaymentScheme — see eir::uir's module docs
    console.warn("createItemsCategoryPharmacyPaymentScheme: business logic not yet extracted — see eir::uir's module docs");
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
}
