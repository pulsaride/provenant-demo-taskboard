import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BillControllerApi } from '../api/bill-controller.api';
import { BillSearchApi } from '../api/bill-search.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardPaymentControllerApi } from '../api/inward-payment-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-patient-refund-payment',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="prepareNewBill()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(widget): p:selectOneMenu bound to paymentMethod not emitted: widget_attributes_unsupported (disabled) -->
        <!-- TODO(widget): p:selectOneMenu bound to paymentMethod not emitted: widget_attributes_unsupported (disabled) -->
        <label>Patient ​Name:</label>
        <label>Age</label>
        <span>{{ displayValues.age }}</span>
        <label>Sex</label>
        <span>{{ displayValues.sex }}</span>
        <label>Phone</label>
        <span>{{ displayValues.phone }}</span>
        <label>Bill No :</label>
        <span>{{ displayValues.deptId }}</span>
        <label>Total :</label>
        <span>{{ displayValues.total }}</span>
        <label>Discount :</label>
        <span>{{ displayValues.discount }}</span>
        <label>Net Total :</label>
        <span>{{ displayValues.netTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to billSearch.billItems not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comment" formControlName="comment"></textarea>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="submit" [disabled]="submitting()">New Bill</button>
        <button type="submit" [disabled]="submitting()">New Bill</button>
      }
    </form>
  `,
})
export class PatientRefundPaymentComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { age: string; sex: unknown; phone: string; deptId: string; total: number; discount: number; netTotal: number } = { age: '', sex: null, phone: '', deptId: '', total: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
  });


  protected billSearch: { paymentMethod: PaymentMethod | null; comment: string | null } = { paymentMethod: null, comment: null };

  protected enumController: { collectingCentrePaymentMethods: PaymentMethod[] } = { collectingCentrePaymentMethods: [] };

  protected inwardPaymentController: { paymentMethods: Record<string, string>[] } = { paymentMethods: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly billControllerApi: BillControllerApi,
    private readonly billSearchApi: BillSearchApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardPaymentControllerApi: InwardPaymentControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/opd/patient_refund_payment.xhtml@5988)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/opd/patient_refund_payment.xhtml@6480)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/opd/patient_refund_payment.xhtml@7395)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/opd/patient_refund_payment.xhtml@7972)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/opd/patient_refund_payment.xhtml@8823)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/opd/patient_refund_payment.xhtml@10061)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-patient-refund-payment-xhtml');
    this.billSearchApi.getPaymentMethod().subscribe({
      next: (value) => { this.billSearch.paymentMethod = value;  },
      error: (error: unknown) => { console.error('billSearch.paymentMethod', error); },
    });
    this.inwardPaymentControllerApi.getPaymentMethods().subscribe({
      next: (value) => { this.inwardPaymentController.paymentMethods = value;  },
      error: (error: unknown) => { console.error('inwardPaymentController.paymentMethods', error); },
    });
    this.enumControllerApi.getCollectingCentrePaymentMethods().subscribe({
      next: (value) => { this.enumController.collectingCentrePaymentMethods = value;  },
      error: (error: unknown) => { console.error('enumController.collectingCentrePaymentMethods', error); },
    });
    this.billSearchApi.getComment().subscribe({
      next: (value) => { this.billSearch.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('billSearch.comment', error); },
    });
  }

  protected prepareNewBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billControllerApi.prepareNewBill().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('prepareNewBill', error);
        this.submitting.set(false);
      },
    });
  }
}
