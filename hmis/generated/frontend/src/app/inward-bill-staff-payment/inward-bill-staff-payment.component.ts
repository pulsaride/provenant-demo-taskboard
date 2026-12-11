import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardStaffPaymentBillControllerApi } from '../api/inward-staff-payment-bill-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-bill-staff-payment',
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
      <label>Select Speciality</label>
      <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape -->
      <label>Select Staff / Doctor</label>
      <!-- TODO(widget): p:autoComplete bound to currentStaff not emitted: entity_converter_not_proven:source_shape -->
      <label>Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <button type="button" (click)="calculateDueFees()" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to inwardStaffPaymentBillController.dueBillFees not emitted: table_attributes_unsupported (ajax, column:headerText, column:selectionBox, selection) -->
      <label>Total Due</label>
      <span>{{ displayValues.totalDue }}</span>
      <label>Paying This time</label>
      <span>{{ displayValues.totalPaying }}</span>
      <button type="button" (click)="settleBill()" [disabled]="submitting()">Pay</button>
      <button type="button" (click)="navigateToInwardPayStaff()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(f:ajax event=itemSelect process=acSpeciality update=scStaff) bound to inwardStaffPaymentBillController.currentStaff.speciality: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=rowSelectCheckbox listener=#&#123;inwardStaffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;scStaff&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;lblDue&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblPay&#39;,view).clientId&#125; tblFee) bound to inwardStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=rowUnselectCheckbox listener=#&#123;inwardStaffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;scStaff&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;lblDue&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblPay&#39;,view).clientId&#125; tblFee) bound to inwardStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=toggleSelect listener=#&#123;inwardStaffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;scStaff&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;lblDue&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblPay&#39;,view).clientId&#125; tblFee) bound to inwardStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardBillStaffPaymentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalDue: number; totalPaying: number } = { totalDue: 0, totalPaying: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  protected inwardStaffPaymentBillController: { paymentMethod: PaymentMethod | null; totalDue: number | null; totalPaying: number | null } = { paymentMethod: null, totalDue: null, totalPaying: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardStaffPaymentBillControllerApi: InwardStaffPaymentBillControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_bill_staff_payment.xhtml@10997)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardStaffPaymentBillControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getTotalDue().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.totalDue = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.totalDue', error); },
    });
    this.inwardStaffPaymentBillControllerApi.getTotalPaying().subscribe({
      next: (value) => { this.inwardStaffPaymentBillController.totalPaying = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardStaffPaymentBillController.totalPaying', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.paymentMethodsWithoutCreditOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsWithoutCreditOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected calculateDueFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardStaffPaymentBillController.calculateDueFees
    // business logic not yet extracted for calculateDueFees — see eir::uir's module docs
    console.warn("calculateDueFees: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /inward-bill-professional-payment; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/inward/inward_bill_staff_payment.xhtml)
    this.submitting.set(false);
  }

  protected settleBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardStaffPaymentBillControllerApi.settleBill().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('settleBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInwardPayStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardStaffPaymentBillControllerApi.navigateToInwardPayStaff().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-bill-staff-payment');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInwardPayStaff', error);
        this.submitting.set(false);
      },
    });
  }
}
