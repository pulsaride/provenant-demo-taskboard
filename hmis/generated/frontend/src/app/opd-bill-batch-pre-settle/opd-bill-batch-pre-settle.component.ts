import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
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
import { EnumControllerApi } from '../api/enum-controller.api';
import { OpdPreSettleControllerApi } from '../api/opd-pre-settle-controller.api';
import { OpdPreSettleControllerSettleRequest, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-opd-bill-batch-pre-settle',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="settle()" data-legacy-body>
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
        <label>OPD Bill</label>
        <label>&#160;&#160;&#160;&#160;</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <button type="submit" [disabled]="submitting()">Settle and Accept Payment</button>
        <label>Name:</label>
        <span>{{ displayValues.name }}</span>
        <label>Bill No :</label>
        <span>{{ displayValues.deptId }}</span>
        <label>Total :</label>
        <span>{{ displayValues.total }}</span>
        <label>Discount :</label>
        <span>{{ displayValues.discount }}</span>
        <label>Net Total :</label>
        <span>{{ displayValues.netTotal }}</span>
        <label>Paid Amount :</label>
        <span>{{ displayValues.cashPaid }}</span>
        <label>Balance :</label>
        <span>{{ displayValues.balance }}</span>
        <label>Total</label>
        <span>{{ displayValues.total }}</span>
        <label>Discount</label>
        <span>{{ displayValues.discount }}</span>
        <label>Net Total</label>
        <span>{{ displayValues.netTotal }}</span>
        <label>Paid Amount</label>
        <span>{{ displayValues.cashPaid }}</span>
        <label>Tendered</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="cashPaid" type="text" formControlName="cashPaid" />
        <!-- TODO(widget-attributes): attributes bound to cashPaid not reproduced: autocomplete -->
        <label>Balance </label>
      <!-- TODO(widget): p:dataTable bound to opdPreSettleController.billedBill.forwardReferenceBills not emitted: endpoint_not_available -->
      }
      <button type="button" routerLink="/opd-search-pre-batch-bill">opd-search-pre-batch-bill</button>
      <!-- TODO(p:ajax event=change process=cmbPs update=creditCard cheque slip ) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=keyup process=total dis netTotal paid netPaid update=balance netTotal netPaid) bound to cashPaid: ajax_process_target_unresolved:total -->
    </form>
  `,
})
export class OpdBillBatchPreSettleComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; deptId: string; total: number; discount: number; netTotal: number; cashPaid: number; balance: number } = { name: '', deptId: '', total: 0, discount: 0, netTotal: 0, cashPaid: 0, balance: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    cashPaid: [0],
  });


  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  protected opdPreSettleController: { paymentMethod: PaymentMethod | null; cashPaid: number | null } = { paymentMethod: null, cashPaid: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly opdPreSettleControllerApi: OpdPreSettleControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-bill-batch-pre-settle-xhtml');
    this.opdPreSettleControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.opdPreSettleController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdPreSettleController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.opdPreSettleControllerApi.getCashPaid().subscribe({
      next: (value) => { this.opdPreSettleController.cashPaid = value; /* TODO(read): scalar_control_not_proven: opdPreSettleController.cashPaid */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdPreSettleController.cashPaid', error); },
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

  protected settle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd_bill_batch_pre_settle.xhtml)
    const body = { cashPaid: this.form.getRawValue().cashPaid, paymentMethod: this.form.getRawValue().paymentMethod } as unknown as OpdPreSettleControllerSettleRequest;
    this.opdPreSettleControllerApi.settle(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('settle', error);
        this.submitting.set(false);
      },
    });
  }
}
