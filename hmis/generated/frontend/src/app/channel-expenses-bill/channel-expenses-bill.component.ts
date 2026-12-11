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
import { IncomeExpensessBillControllerApi } from '../api/income-expensess-bill-controller.api';
import { IncomeExpensessBillControllerCurrentView, IncomeExpensessBillControllerPrepareNewBillRequest, IncomeExpensessBillControllerSettleExpencesBillRequest } from '../api/models';

@Component({
  selector: 'app-channel-expenses-bill',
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
        <button type="button" (click)="settleExpencesBill()" [disabled]="submitting()">Settle</button>
        <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
        <label>Payment</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <label>Expences Amount</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="amount" type="text" formControlName="amount" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to amount not reproduced: autocomplete -->
        <label>Description</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comments" formControlName="comments" class="w-100"></textarea>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      }
      <!-- TODO(p:ajax event=change process=cmbPs update=creditCard cheque slip) bound to paymentMethod: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ChannelExpensesBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    amount: [0],
    comments: [''],
  });


  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  protected incomeExpensessBillController: { current: IncomeExpensessBillControllerCurrentView | null; amount: number | null } = { current: null, amount: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly incomeExpensessBillControllerApi: IncomeExpensessBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-expenses-bill-xhtml');
    this.incomeExpensessBillControllerApi.getCurrent().subscribe({
      next: (value) => { this.incomeExpensessBillController.current = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('incomeExpensessBillController.current', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.incomeExpensessBillControllerApi.getAmount().subscribe({
      next: (value) => { this.incomeExpensessBillController.amount = value; /* TODO(read): scalar_control_not_proven: incomeExpensessBillController.amount */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('incomeExpensessBillController.amount', error); },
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

  protected settleExpencesBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { amount: this.form.getRawValue().amount, currentComments: this.form.getRawValue().comments, currentPaymentMethod: this.form.getRawValue().paymentMethod } as unknown as IncomeExpensessBillControllerSettleExpencesBillRequest;
    this.incomeExpensessBillControllerApi.settleExpencesBill(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('settleExpencesBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareNewBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { amount: this.form.getRawValue().amount, currentComments: this.form.getRawValue().comments, currentPaymentMethod: this.form.getRawValue().paymentMethod } as unknown as IncomeExpensessBillControllerPrepareNewBillRequest;
    this.incomeExpensessBillControllerApi.prepareNewBill(body).subscribe({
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
