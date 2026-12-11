import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { InwardPaymentControllerApi } from '../api/inward-payment-controller.api';
import { InwardSearchApi } from '../api/inward-search.api';
import { InwardSearchCancelBillRefundRequest, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-cancel-bill-refund',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          <option [ngValue]="null">Select Payment Method</option>
          @for (item of paymentMethodsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comment" type="text" formControlName="comment" placeholder="Enter a comment" />
        <!-- TODO(widget-attributes): attributes bound to comment not reproduced: size -->
        <button type="button" (click)="cancelBillRefund()" [disabled]="submitting()">Cancel</button>
        <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
        <label>Patient ​Name:</label>
        <span>{{ displayValues.nameWithTitle }}</span>
        <label>Bht No:</label>
        <span>{{ displayValues.bhtNo }}</span>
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
      <!-- TODO(widget): p:dataTable bound to inwardSearch.billItems not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      }
      <!-- TODO(p:ajax event=change listener=#&#123;inwardSearch.listnerForPaymentMethodChange(inwardSearch.bill)&#125; process=cmbPs update=paymentDetails &#64;all) bound to paymentMethod: ajax_listener_unresolved -->
    </form>
  `,
})
export class InwardCancelBillRefundComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; bhtNo: string; age: string; sex: unknown; phone: string; deptId: string; total: number; discount: number; netTotal: number } = { nameWithTitle: '', bhtNo: '', age: '', sex: null, phone: '', deptId: '', total: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
  });


  protected inwardPaymentController: { paymentMethods: Record<string, string>[] } = { paymentMethods: [] };

  protected inwardSearch: { paymentMethod: PaymentMethod | null; comment: string | null } = { paymentMethod: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly inwardPaymentControllerApi: InwardPaymentControllerApi,
    private readonly inwardSearchApi: InwardSearchApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_cancel_bill_refund.xhtml@10516)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-cancel-bill-refund-xhtml');
    this.inwardSearchApi.getPaymentMethod().subscribe({
      next: (value) => { this.inwardSearch.paymentMethod = value;  },
      error: (error: unknown) => { console.error('inwardSearch.paymentMethod', error); },
    });
    this.inwardPaymentControllerApi.getPaymentMethods().subscribe({
      next: (value) => { this.inwardPaymentController.paymentMethods = value;  },
      error: (error: unknown) => { console.error('inwardPaymentController.paymentMethods', error); },
    });
    this.inwardSearchApi.getComment().subscribe({
      next: (value) => { this.inwardSearch.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('inwardSearch.comment', error); },
    });
    this.inwardPaymentControllerApi.getPaymentMethods().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('inwardPaymentController.paymentMethods items', error); },
    });
  }

  protected cancelBillRefund(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { comment: this.form.getRawValue().comment, paymentMethod: this.form.getRawValue().paymentMethod } as unknown as InwardSearchCancelBillRefundRequest;
    this.inwardSearchApi.cancelBillRefund(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelBillRefund', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_cancel_bill_refund.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }
}
