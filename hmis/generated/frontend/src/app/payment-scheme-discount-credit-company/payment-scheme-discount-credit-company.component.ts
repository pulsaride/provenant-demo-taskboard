import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CategoryControllerApi } from '../api/category-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { OpdMemberShipDiscountControllerApi } from '../api/opd-member-ship-discount-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-payment-scheme-discount-credit-company',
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
      <!-- TODO(widget): p:autoComplete bound to paymentScheme not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(widget): p:autoComplete bound to selectedCreditCompany not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
      <label for="category" class="d-block mb-1">Category/Subcategory</label>
      <input id="category" type="text" autocomplete="off" placeholder="Search category or subcategory..." title="Type to search a service or investigation category" [value]="label_category()" (input)="suggest_category($any($event.target).value)" (blur)="blur_category()" />
      <ul role="listbox" [hidden]="suggestions_category().length === 0">@for (suggestion of suggestions_category(); track suggestion['value']) {<li role="option" (mousedown)="pick_category(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: autocomplete_columns_not_carried, inputStyleClass -->
      <label for="paymentMethod" class="d-block mb-1">Payment Method</label>
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select</option>
        @for (item of allPaymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: title -->
      <label for="margin" class="d-block mb-1">Discount (%)</label>
      <input id="margin" type="text" formControlName="margin" class="flex-grow-1 text-end" placeholder="0.00" />
      <!-- TODO(widget-attributes): attributes bound to margin not reproduced: autocomplete, onfocus, title -->
      <button type="button" class="ui-button-info ui-button-outlined fw-bold px-4" (click)="clearCreditCompanyDiscountData()" [disabled]="submitting()">New </button>
      <button type="button" class="ui-button-success fw-bold px-4" (click)="saveCategoryForSelectedCreditCompany()" [disabled]="submitting()">Save </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paymentSchemeForSearch" type="text" autocomplete="off" placeholder="Search discount scheme..." title="Type to search and select a payment / discount scheme" [value]="label_paymentSchemeForSearch()" (input)="suggest_paymentSchemeForSearch($any($event.target).value)" (blur)="blur_paymentSchemeForSearch()" />
      <ul role="listbox" [hidden]="suggestions_paymentSchemeForSearch().length === 0">@for (suggestion of suggestions_paymentSchemeForSearch(); track suggestion['value']) {<li role="option" (mousedown)="pick_paymentSchemeForSearch(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to paymentSchemeForSearch not reproduced: inputStyleClass -->
      <!-- TODO(widget): p:autoComplete bound to creditCompanyForSearch not emitted: widget_attributes_unsupported (maxResults) -->
      <button type="button" (click)="fillCreditCompanyPaymentSchemeForCategory()" [disabled]="submitting()">Fill </button>
      <!-- TODO(widget): p:dataTable bound to opdMemberShipDiscountController.items not emitted: table_attributes_unsupported (column:class, filteredValue) -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=addNewMatrixPanel :growl) bound to opdMemberShipDiscountController.clearCreditCompanyDiscountData: ajax_update_target_unresolved::growl -->
      <!-- TODO(p:commandButton event=action process=&#64;this acDiscountScheme acCreditCompany acCategory smPaymentMethod txtDiscount update=addNewMatrixPanel inwd :growl) bound to opdMemberShipDiscountController.saveCategoryForSelectedCreditCompany: ajax_process_target_unresolved:acDiscountScheme -->
      <!-- TODO(p:commandButton event=action process=&#64;this acFilterScheme acFilterCompany update=inwd :growl) bound to opdMemberShipDiscountController.fillCreditCompanyPaymentSchemeForCategory: ajax_process_target_unresolved:acFilterCompany -->
    </form>
  `,
})
export class PaymentSchemeDiscountCreditCompanyComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly allPaymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    category: [''],
    paymentMethod: [{ value: null, disabled: true }], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    margin: [0],
    paymentSchemeForSearch: [''],
  });


  protected opdMemberShipDiscountController: { paymentMethod: PaymentMethod | null; margin: number | null } = { paymentMethod: null, margin: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly categoryControllerApi: CategoryControllerApi,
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

  protected clearCreditCompanyDiscountData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdMemberShipDiscountController.clearCreditCompanyDiscountData
    // business logic not yet extracted for clearCreditCompanyDiscountData — see eir::uir's module docs
    console.warn("clearCreditCompanyDiscountData: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveCategoryForSelectedCreditCompany(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:acDiscountScheme: opdMemberShipDiscountController.saveCategoryForSelectedCreditCompany
    // business logic not yet extracted for saveCategoryForSelectedCreditCompany — see eir::uir's module docs
    console.warn("saveCategoryForSelectedCreditCompany: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillCreditCompanyPaymentSchemeForCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:acFilterCompany: opdMemberShipDiscountController.fillCreditCompanyPaymentSchemeForCategory
    // business logic not yet extracted for fillCreditCompanyPaymentSchemeForCategory — see eir::uir's module docs
    console.warn("fillCreditCompanyPaymentSchemeForCategory: business logic not yet extracted — see eir::uir's module docs");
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
    this.categoryControllerApi.getCompleteCategoryServiceInvestigation({ query: text }).subscribe({
      next: (list) => this.suggestions_category.set(list ?? []),
      error: (error: unknown) => console.error('completeCategoryServiceInvestigation', error),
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

  protected readonly suggestions_paymentSchemeForSearch = signal<readonly Record<string, string>[]>([]);
  protected readonly label_paymentSchemeForSearch = signal<string>('');

  protected suggest_paymentSchemeForSearch(text: string): void {
    this.label_paymentSchemeForSearch.set(text);
    this.form.get('paymentSchemeForSearch')?.setValue('');
    if (text.length < 1) {
      this.suggestions_paymentSchemeForSearch.set([]);
      return;
    }
    this.paymentSchemeControllerApi.getCompletePaymentScheme({ query: text }).subscribe({
      next: (list) => this.suggestions_paymentSchemeForSearch.set(list ?? []),
      error: (error: unknown) => console.error('completePaymentScheme', error),
    });
  }

  protected pick_paymentSchemeForSearch(suggestion: Record<string, string>): void {
    this.label_paymentSchemeForSearch.set(suggestion['label']);
    this.form.get('paymentSchemeForSearch')?.setValue(suggestion['value']);
    this.suggestions_paymentSchemeForSearch.set([]);
  }

  protected blur_paymentSchemeForSearch(): void {
    this.suggestions_paymentSchemeForSearch.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('paymentSchemeForSearch')?.value === '') {
      this.label_paymentSchemeForSearch.set('');
    }
  }
}
