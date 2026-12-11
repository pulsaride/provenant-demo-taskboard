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
import { AgentAndCcPaymentControllerApi } from '../api/agent-and-cc-payment-controller.api';

@Component({
  selector: 'app-channel-credit-note-bill',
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
        <button type="button" (click)="channelAgencyCreditNoteSettleBill()" [disabled]="submitting()">Settle</button>
        <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
        <label>Agency</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fromInstitution" type="text" formControlName="fromInstitution" />
        <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: autocomplete_columns_not_carried -->
        <label>Payment</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="amount" type="text" formControlName="amount" />
        <!-- TODO(widget-attributes): attributes bound to amount not reproduced: autocomplete -->
        <label>Description</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comment" formControlName="comment"></textarea>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      }
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to fromInstitution: ajax_event_unsupported:itemSelect -->
    </form>
  `,
})
export class ChannelCreditNoteBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromInstitution: [''],
    amount: [0],
    comment: [''],
  });


  protected agentAndCcPaymentController: { amount: number | null; comment: string | null } = { amount: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly agentAndCcPaymentControllerApi: AgentAndCcPaymentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-credit-note-bill-xhtml');
    this.agentAndCcPaymentControllerApi.getAmount().subscribe({
      next: (value) => { this.agentAndCcPaymentController.amount = value; /* TODO(read): scalar_control_not_proven: agentAndCcPaymentController.amount */ },
      error: (error: unknown) => { console.error('agentAndCcPaymentController.amount', error); },
    });
    this.agentAndCcPaymentControllerApi.getComment().subscribe({
      next: (value) => { this.agentAndCcPaymentController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('agentAndCcPaymentController.comment', error); },
    });
  }

  protected channelAgencyCreditNoteSettleBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: agentAndCcPaymentController.channelAgencyCreditNoteSettleBill
    // business logic not yet extracted for channelAgencyCreditNoteSettleBill — see eir::uir's module docs
    console.warn("channelAgencyCreditNoteSettleBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareNewBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: agentAndCcPaymentController.prepareNewBill
    // business logic not yet extracted for prepareNewBill — see eir::uir's module docs
    console.warn("prepareNewBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/channel_credit_note_bill.xhtml)
    this.submitting.set(false);
  }
}
