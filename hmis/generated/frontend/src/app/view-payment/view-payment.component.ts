import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BillSearchApi } from '../api/bill-search.api';

@Component({
  selector: 'app-view-payment',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToViewBillByAtomicBillType()" data-legacy-body>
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"> View Payment Details <!-- TODO(ui_text): command_text_not_carried --></span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            ID
      <!-- TODO(widget): output bound to billSearch.payment.id not emitted: endpoint_not_available -->
            Payment Method
      <!-- TODO(widget): output bound to billSearch.payment.paymentMethod not emitted: endpoint_not_available -->
            Value
      <!-- TODO(widget): output bound to billSearch.payment.paidValue not emitted: endpoint_not_available -->
            Bill No
            <!-- TODO(widget): p:commandButton bound to deptId not emitted: widget_not_proven -->
            <button type="submit" [disabled]="submitting()">navigateToViewBillByAtomicBillType</button>
            <!-- TODO(ui_text): command_text_not_extracted -->
            <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
            <!-- TODO(widget): f:setPropertyActionListener bound to bill not emitted: widget_not_proven -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <label>Tendered</label>
      <!-- TODO(widget): output bound to billSearch.payment.bill.cashPaid not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <label>Bank</label>
      <!-- TODO(widget): output bound to billSearch.payment.bank.name not emitted: endpoint_not_available -->
            <label>Referance No</label>
            <span>{{ displayValues.creditCardRefNo }}</span>
            <label>Value</label>
            <span>{{ displayValues.paidValue }}</span>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <label>Bank</label>
      <!-- TODO(widget): output bound to billSearch.payment.bank.name not emitted: endpoint_not_available -->
            <label>Cheque No</label>
            <span>{{ displayValues.chequeRefNo }}</span>
            <label>Cheque Date</label>
            <span>{{ displayValues.chequeDate }}</span>
            <label>Value</label>
            <span>{{ displayValues.paidValue }}</span>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <label>Value</label>
            <span>{{ displayValues.paidValue }}</span>
          </div>
        </div>
      }
      <button type="button" routerLink="/opd-batch-bill">opd-batch-bill</button>
    </form>
  `,
})
export class ViewPaymentComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { creditCardRefNo: string; paidValue: number; chequeRefNo: string; chequeDate: string } = { creditCardRefNo: '', paidValue: 0, chequeRefNo: '', chequeDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly billSearchApi: BillSearchApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-common-view-payment-xhtml');
  }

  protected navigateToViewBillByAtomicBillType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/common/view_payment.xhtml)
    this.billSearchApi.navigateToViewBillByAtomicBillType().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToViewBillByAtomicBillType', error);
        this.submitting.set(false);
      },
    });
  }
}
