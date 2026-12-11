import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { CategoryControllerApi } from '../api/category-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { OpdMemberShipDiscountControllerApi } from '../api/opd-member-ship-discount-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-membership-scheme-discount-pharmacy-by-department-and-category',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1529')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><!-- TODO(ui_text): layout_id_not_carried --></span></div>
          <div class="ui-panel-content">
            <table class="ui-panelgrid alignTop">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell">
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Price Matrix</span></div>
                      <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to opdMemberShipDiscountController.items not emitted: table_attributes_unsupported (column:sortBy, editable, filteredValue) -->
                        <table class="ui-panelgrid">
                          <tbody>
                            <tr>
                              <td class="ui-panelgrid-cell"><!-- TODO(ui_text): command_text_not_carried --></td>
                              <td class="ui-panelgrid-cell">
                                <button type="button" (click)="fillDiscountMetrixesForPharmacyForDepartmentAndCategory()" [disabled]="submitting()">Process</button>
                              </td>
                              <td class="ui-panelgrid-cell"><!-- TODO(ui_text): command_text_not_carried --></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </td>
                  <td class="ui-panelgrid-cell">
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Add new Matrix</span></div>
                      <div class="ui-panel-content">
                        <!-- TODO(ui_text): layout_incomplete_row -->
                        <label>Membership Scheme</label>
                        <!-- TODO(widget): p:autoComplete bound to membershipScheme not emitted: entity_converter_not_proven:source_shape -->
                        <label>Category/Subcategory</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="category" type="text" autocomplete="off" [value]="label_category()" (input)="suggest_category($any($event.target).value)" (blur)="blur_category()" />
      <ul role="listbox" [hidden]="suggestions_category().length === 0">@for (suggestion of suggestions_category(); track suggestion['value']) {<li role="option" (mousedown)="pick_category(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                        <!-- TODO(widget-attributes): attributes bound to category not reproduced: autocomplete_columns_not_carried -->
                        <!-- TODO(ui_text): output_label_text_not_carried -->
                        <label>Department :</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                        <!-- TODO(widget-attributes): attributes bound to department not reproduced: autocomplete_columns_not_carried -->
                        <!-- TODO(ui_text): output_label_text_not_carried -->
                        <!-- TODO(ui_text): output_label_text_not_carried -->
                        <label>Payment Method</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="paymentMethod" formControlName="paymentMethod">
                          <option [ngValue]="null">Select</option>
                          @for (item of paymentMethodsOptions(); track $index) {
                            <option [ngValue]="item.value">{{ item.label }}</option>
                          }
                        </select>
                        <label>Discount</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="margin" type="text" formControlName="margin" />
                        <!-- TODO(widget-attributes): attributes bound to margin not reproduced: autocomplete -->
                        <button type="button" (click)="savePharmacyDiscountMatrixForDepartmentAndCategory()" [disabled]="submitting()">Add </button>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
    </form>
  `,
})
export class MembershipSchemeDiscountPharmacyByDepartmentAndCategoryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    category: [''],
    department: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    margin: [0],
  });


  protected opdMemberShipDiscountController: { paymentMethod: PaymentMethod | null; margin: number | null } = { paymentMethod: null, margin: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly categoryControllerApi: CategoryControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly opdMemberShipDiscountControllerApi: OpdMemberShipDiscountControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-pricing-membership-membership-scheme-discount-pharmacy-by-department-and-category-xhtml');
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

  protected fillDiscountMetrixesForPharmacyForDepartmentAndCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdMemberShipDiscountController.fillDiscountMetrixesForPharmacyForDepartmentAndCategory
    // business logic not yet extracted for fillDiscountMetrixesForPharmacyForDepartmentAndCategory — see eir::uir's module docs
    console.warn("fillDiscountMetrixesForPharmacyForDepartmentAndCategory: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected savePharmacyDiscountMatrixForDepartmentAndCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdMemberShipDiscountController.savePharmacyDiscountMatrixForDepartmentAndCategory
    // business logic not yet extracted for savePharmacyDiscountMatrixForDepartmentAndCategory — see eir::uir's module docs
    console.warn("savePharmacyDiscountMatrixForDepartmentAndCategory: business logic not yet extracted — see eir::uir's module docs");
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
