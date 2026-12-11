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
import { EnumControllerApi } from '../api/enum-controller.api';
import { RequestControllerApi } from '../api/request-controller.api';
import { PettyCashType, RequestControllerApprovePettyCashCancellationRequestRequest } from '../api/models';

@Component({
  selector: 'app-petty-cash-bill-cancellation-request',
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
        <button type="button" (click)="navigateToBackSearchRequest()" [disabled]="submitting()">Back to Search</button>
        <button type="button" (click)="approvePettyCashCancellationRequest()" [disabled]="submitting()">Approve</button>
        <button type="button" (click)="rejectRequest()" [disabled]="submitting()">Reject</button>
        <button type="button" (click)="cancelApprovel()" [disabled]="submitting()">Cancel Approval</button>
      <!-- TODO(widget): ui:repeat bound to requestController.bills not emitted: endpoint_not_available -->
        <label>Payee Type</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="pettyCashPayeeType" type="text" formControlName="pettyCashPayeeType" class="w-100" readonly />
        <label>Payee</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="nameWithTitle" type="text" formControlName="nameWithTitle" class="w-100" readonly />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="name" type="text" formControlName="name" class="w-100" readonly />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="nameWithTitle" type="text" formControlName="nameWithTitle" class="w-100" readonly />
        <label>Voucher No</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="invoiceNumber" type="text" formControlName="invoiceNumber" class="w-100" readonly />
        <label>Bill Date</label>
        <!-- TODO(widget): p:inputText bound to createdAt not emitted: widget_attributes_unsupported (child:f:convertDateTime) -->
        <label>Payment Method</label>
        <!-- TODO(widget): p:selectOneMenu bound to paymentMethod not emitted: widget_attributes_unsupported (readonly) -->
        <label>Amount</label>
        <!-- TODO(widget): p:inputText bound to netTotal not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <label>Description</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comments" formControlName="comments" class="w-100" readonly rows="3"></textarea>
        <label>Request No</label>
        <label class="d-flex justify-content-center">:</label>
        <span>{{ displayValues.requestNo }}</span>
        <label>Request Type</label>
        <label class="d-flex justify-content-center">:</label>
        <!-- TODO(widget): p:badge bound to displayName not emitted: widget_not_proven -->
        <label>Request Status</label>
        <label class="d-flex justify-content-center">:</label>
        <!-- TODO(widget): p:badge bound to label not emitted: widget_not_proven -->
        <label>Requested Bill</label>
        <label class="d-flex justify-content-center">:</label>
        <span>{{ displayValues.deptId }}</span>
        <label>Request By</label>
        <label class="d-flex justify-content-center">:</label>
        <span>{{ displayValues.nameWithTitle }}</span>
        <label>Request From</label>
        <label class="d-flex justify-content-center">:</label>
        <span>{{ displayValues.name }}</span>
        <label>Request At</label>
        <label class="d-flex justify-content-center">:</label>
        <span>{{ displayValues.requestAt }}</span>
        <label>Request Reason</label>
        <label class="d-flex justify-content-center">:</label>
        <span>{{ displayValues.requestReason }}</span>
      }
    </form>
  `,
})
export class PettyCashBillCancellationRequestComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { requestNo: string; deptId: string; nameWithTitle: string; name: string; requestAt: string; requestReason: string } = { requestNo: '', deptId: '', nameWithTitle: '', name: '', requestAt: '', requestReason: '' };
  protected readonly form = this.fb.nonNullable.group({
    pettyCashPayeeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    nameWithTitle: [''],
    name: [''],
    invoiceNumber: [''],
    comments: [''],
  });


  protected enumController: { paymentMethodsForPettyCashBilling: Record<string, string>[] } = { paymentMethodsForPettyCashBilling: [] };

  protected requestController: { pettyCashPayeeType: PettyCashType | null } = { pettyCashPayeeType: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly requestControllerApi: RequestControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-common-request-petty-cash-bill-cancellation-request-xhtml');
    this.requestControllerApi.getPettyCashPayeeType().subscribe({
      next: (value) => { this.requestController.pettyCashPayeeType = value;  },
      error: (error: unknown) => { console.error('requestController.pettyCashPayeeType', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPettyCashBilling().subscribe({
      next: (value) => { this.enumController.paymentMethodsForPettyCashBilling = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPettyCashBilling', error); },
    });
  }

  protected navigateToBackSearchRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: requestController.navigateToBackSearchRequest
    // business logic not yet extracted for navigateToBackSearchRequest — see eir::uir's module docs
    console.warn("navigateToBackSearchRequest: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /view-request; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/common/request/petty_cash_bill_cancellation_request.xhtml)
    this.submitting.set(false);
  }

  protected approvePettyCashCancellationRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: requestController.approvePettyCashCancellationRequest
    // business logic not yet extracted for approvePettyCashCancellationRequest — see eir::uir's module docs
    console.warn("approvePettyCashCancellationRequest: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected rejectRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: requestController.rejectRequest
    // business logic not yet extracted for rejectRequest — see eir::uir's module docs
    console.warn("rejectRequest: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancelApprovel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: requestController.cancelApprovel
    // business logic not yet extracted for cancelApprovel — see eir::uir's module docs
    console.warn("cancelApprovel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
