import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardStaffPaymentBillControllerApi } from '../api/inward-staff-payment-bill-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-professional-payment-discharged-or-notdischarged',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillDocPayDischargeAndNotDischargeWithBHT()" data-legacy-body>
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
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="dateBasis" formControlName="dateBasis">
        <option value="createdAt">Created Date (default)</option>
        <option value="admissionDate">Admission Date</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to dateBasis not reproduced: class -->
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to inwardStaffPaymentBillController.docPayDischarged not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to inwardStaffPaymentBillController.docPayNotDischarged not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to inwardStaffPaymentBillController.billFeeDueDischarged not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to inwardStaffPaymentBillController.billFeeDueNotDischarged not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <span>{{ displayValues.totalDocFeePayDischarged }}</span>
      <span>{{ displayValues.totalDocFeePayNotDischarged }}</span>
      <span>{{ displayValues.totalDocFeeDueDischarged }}</span>
      <span>{{ displayValues.totalDocFeeDueNotDischarged }}</span>
      <button type="button" routerLink="/inward-professional-payment-discharged-or-notdischarged-print">inward-professional-payment-discharged-or-notdischarged-print</button>
    </form>
  `,
})
export class InwardProfessionalPaymentDischargedOrNotdischargedComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalDocFeePayDischarged: number; totalDocFeePayNotDischarged: number; totalDocFeeDueDischarged: number; totalDocFeeDueNotDischarged: number } = { totalDocFeePayDischarged: 0, totalDocFeePayNotDischarged: 0, totalDocFeeDueDischarged: 0, totalDocFeeDueNotDischarged: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    dateBasis: [''],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [''],
  });


  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  protected inwardStaffPaymentBillController: { fromDate: string | null; toDate: string | null; dateBasis: string | null; paymentMethod: PaymentMethod | null; totalDocFeePayDischarged: number | null; totalDocFeePayNotDischarged: number | null; totalDocFeeDueDischarged: number | null; totalDocFeeDueNotDischarged: number | null } = { fromDate: null, toDate: null, dateBasis: null, paymentMethod: null, totalDocFeePayDischarged: null, totalDocFeePayNotDischarged: null, totalDocFeeDueDischarged: null, totalDocFeeDueNotDischarged: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardStaffPaymentBillControllerApi: InwardStaffPaymentBillControllerApi,
  ) {}
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged.xhtml@15011)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged.xhtml@15525)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged.xhtml@16093)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged.xhtml@16652)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged.xhtml@17212)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged.xhtml@17791)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged.xhtml@18354)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged.xhtml@18889)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged.xhtml@21920)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged.xhtml@22434)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged.xhtml@23002)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged.xhtml@23561)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged.xhtml@24121)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged.xhtml@24700)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged.xhtml@25263)
  // TODO(nav): outcome "/inward/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_professional_payment_discharged_or_notdischarged.xhtml@25805)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardStaffPaymentBillControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.fromDate', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.toDate', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getDateBasis().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.dateBasis = value; if (value != null) { this.form.patchValue({ dateBasis: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.dateBasis', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getTotalDocFeePayDischarged().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.totalDocFeePayDischarged = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.totalDocFeePayDischarged', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getTotalDocFeePayNotDischarged().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.totalDocFeePayNotDischarged = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.totalDocFeePayNotDischarged', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getTotalDocFeeDueDischarged().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.totalDocFeeDueDischarged = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.totalDocFeeDueDischarged', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getTotalDocFeeDueNotDischarged().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.totalDocFeeDueNotDischarged = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.totalDocFeeDueNotDischarged', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodForAdmissionOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected fillDocPayDischargeAndNotDischargeWithBHT(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardStaffPaymentBillController.fillDocPayDischargeAndNotDischargeWithBHT
    // business logic not yet extracted for fillDocPayDischargeAndNotDischargeWithBHT — see eir::uir's module docs
    console.warn("fillDocPayDischargeAndNotDischargeWithBHT: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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
