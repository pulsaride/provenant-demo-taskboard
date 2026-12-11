import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CategoryControllerApi } from '../api/category-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { OpdMemberShipDiscountControllerApi } from '../api/opd-member-ship-discount-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-payment-method-discount-pharmacy-by-category',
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
      <input id="category" type="text" autocomplete="off" [value]="label_category()" (input)="suggest_category($any($event.target).value)" (blur)="blur_category()" />
      <ul role="listbox" [hidden]="suggestions_category().length === 0">@for (suggestion of suggestions_category(); track suggestion['value']) {<li role="option" (mousedown)="pick_category(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: autocomplete_columns_not_carried -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select</option>
        @for (item of paymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="margin" type="text" formControlName="margin" />
      <!-- TODO(widget-attributes): attributes bound to margin not reproduced: autocomplete -->
      <button type="button" (click)="savePharmacyCategoryPaymentMethod()" [disabled]="submitting()">Add </button>
      <button type="button" (click)="createItemsCategoryPharmacyPaymentMethod()" [disabled]="submitting()">Fill</button>
      <!-- TODO(widget): p:dataTable bound to opdMemberShipDiscountController.items not emitted: table_attributes_unsupported (column:headerText, editable, filteredValue) -->
    </form>
  `,
})
export class PaymentMethodDiscountPharmacyByCategoryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    category: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    margin: [0],
  });


  protected opdMemberShipDiscountController: { paymentMethod: PaymentMethod | null; margin: number | null } = { paymentMethod: null, margin: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly categoryControllerApi: CategoryControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly opdMemberShipDiscountControllerApi: OpdMemberShipDiscountControllerApi,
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
    this.enumControllerApi.getPaymentMethods$2().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~2 items', error); },
    });
  }

  protected savePharmacyCategoryPaymentMethod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdMemberShipDiscountController.savePharmacyCategoryPaymentMethod
    // business logic not yet extracted for savePharmacyCategoryPaymentMethod — see eir::uir's module docs
    console.warn("savePharmacyCategoryPaymentMethod: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createItemsCategoryPharmacyPaymentMethod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdMemberShipDiscountController.createItemsCategoryPharmacyPaymentMethod
    // business logic not yet extracted for createItemsCategoryPharmacyPaymentMethod — see eir::uir's module docs
    console.warn("createItemsCategoryPharmacyPaymentMethod: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_category = signal<readonly Record<string, string>[]>([]);
  protected readonly label_category = signal<string>('');

  protected suggest_category(text: string): void {
    this.label_category.set(text);
    this.form.get('category')?.setValue('');
    if (text.length < 1) {
      this.suggestions_category.set([]);
      return;
    }
    this.categoryControllerApi.getCompleteCategoryPharmacy({ query: text }).subscribe({
      next: (list) => this.suggestions_category.set(list ?? []),
      error: (error: unknown) => console.error('completeCategoryPharmacy', error),
    });
  }

  protected pick_category(suggestion: Record<string, string>): void {
    this.label_category.set(suggestion['label']);
    this.form.get('category')?.setValue(suggestion['value']);
    this.suggestions_category.set([]);
  }

  protected blur_category(): void {
    this.suggestions_category.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('category')?.value === '') {
      this.label_category.set('');
    }
  }
}
