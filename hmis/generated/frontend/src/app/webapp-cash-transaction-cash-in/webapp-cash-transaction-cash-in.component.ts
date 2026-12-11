import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { CashInControllerApi } from '../api/cash-in-controller.api';
import { CashInControllerCalTotalRequest, CashInControllerMakeNullRequest, CashInControllerSettleRequest } from '../api/models';

@Component({
  selector: 'app-webapp-cash-transaction-cash-in',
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
        <label>1/=</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty1" type="text" formControlName="qty1" />
        <!-- TODO(widget-attributes): attributes bound to qty1 not reproduced: autocomplete -->
        <label>2/=</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty2" type="text" formControlName="qty2" />
        <!-- TODO(widget-attributes): attributes bound to qty2 not reproduced: autocomplete -->
        <label>5/=</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty5" type="text" formControlName="qty5" />
        <!-- TODO(widget-attributes): attributes bound to qty5 not reproduced: autocomplete -->
        <label>10/=</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty10" type="text" formControlName="qty10" />
        <!-- TODO(widget-attributes): attributes bound to qty10 not reproduced: autocomplete -->
        <label>20/=</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty20" type="text" formControlName="qty20" />
        <!-- TODO(widget-attributes): attributes bound to qty20 not reproduced: autocomplete -->
        <label>50/=</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty50" type="text" formControlName="qty50" />
        <!-- TODO(widget-attributes): attributes bound to qty50 not reproduced: autocomplete -->
        <label>100/=</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty100" type="text" formControlName="qty100" />
        <!-- TODO(widget-attributes): attributes bound to qty100 not reproduced: autocomplete -->
        <label>200/=</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty200" type="text" formControlName="qty200" />
        <!-- TODO(widget-attributes): attributes bound to qty200 not reproduced: autocomplete -->
        <label>500/=</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty500" type="text" formControlName="qty500" />
        <!-- TODO(widget-attributes): attributes bound to qty500 not reproduced: autocomplete -->
        <label>1000/=</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty1000" type="text" formControlName="qty1000" />
        <!-- TODO(widget-attributes): attributes bound to qty1000 not reproduced: autocomplete -->
        <label>2000/=</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty2000" type="text" formControlName="qty2000" />
        <!-- TODO(widget-attributes): attributes bound to qty2000 not reproduced: autocomplete -->
        <label>5000/=</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty5000" type="text" formControlName="qty5000" />
        <!-- TODO(widget-attributes): attributes bound to qty5000 not reproduced: autocomplete -->
        <button type="button" (click)="calTotal()" [disabled]="submitting()">Cal Cash Value</button>
        <!-- TODO(widget): p:inputText bound to cashValue not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <label>Credit Card Tot</label>
        <!-- TODO(widget): p:inputText bound to creditCardValue not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <label>Slip Total</label>
        <!-- TODO(widget): p:inputText bound to slipValue not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <label>Cheque Total</label>
        <!-- TODO(widget): p:inputText bound to chequeValue not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <label>Comment : </label>
        <label>Cashier : </label>
        <span>{{ displayValues.nameWithTitle }}</span>
        <label>Cash :</label>
        <label>CreditCard : </label>
        <label>Cheque : </label>
        <label>Slip : </label>
        <label>Cashier</label>
        <span>{{ displayValues.nameWithTitle }}</span>
        <label>Cash :</label>
        <label>CreditCard : </label>
        <label>Cheque : </label>
        <label>Slip : </label>
        <button type="button" (click)="settle()" [disabled]="submitting()">Settle</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Clear</button>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
      }
    </form>
  `,
})
export class WebappCashTransactionCashInComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string } = { nameWithTitle: '' };
  protected readonly form = this.fb.nonNullable.group({
    qty1: [0],
    qty2: [0],
    qty5: [0],
    qty10: [0],
    qty20: [0],
    qty50: [0],
    qty100: [0],
    qty200: [0],
    qty500: [0],
    qty1000: [0],
    qty2000: [0],
    qty5000: [0],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly cashInControllerApi: CashInControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-cash-transaction-cash-in-xhtml');
  }

  protected calTotal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: cashInController.calTotal
    // business logic not yet extracted for calTotal — see eir::uir's module docs
    console.warn("calTotal: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: cashInController.settle
    // business logic not yet extracted for settle — see eir::uir's module docs
    console.warn("settle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: cashInController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
