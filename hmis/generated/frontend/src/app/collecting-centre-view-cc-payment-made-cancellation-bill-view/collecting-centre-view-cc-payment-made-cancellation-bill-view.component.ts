import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AgentAndCcPaymentControllerApi } from '../api/agent-and-cc-payment-controller.api';

@Component({
  selector: 'app-collecting-centre-view-cc-payment-made-cancellation-bill-view',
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
      <label class="ui-outputlabel-info">Collecting Center</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromInstitution" type="text" formControlName="fromInstitution" />
      <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <label class="ui-outputlabel-info">Amount</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="amount" type="text" formControlName="amount" class="ui-inputtext-info" />
      <!-- TODO(widget-attributes): attributes bound to amount not reproduced: autocomplete, onfocus -->
      <label class="ui-outputlabel-info">Description</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comment" formControlName="comment" class="ui-inputtextarea-info" class="w-100"></textarea>
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="collectingCenterCreditNoteSettleBill()" [disabled]="submitting()">collectingCenterCreditNoteSettleBill</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to fromInstitution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=ui-button-info event=action) bound to offset:4407: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CollectingCentreViewCcPaymentMadeCancellationBillViewComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromInstitution: [''],
    amount: [0],
    comment: [''],
  });


  protected agentAndCcPaymentController: { amount: number | null; comment: string | null } = { amount: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly agentAndCcPaymentControllerApi: AgentAndCcPaymentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.agentAndCcPaymentControllerApi.getAmount().subscribe({
      next: (value) => { this.agentAndCcPaymentController.amount = value; /* TODO(read): scalar_control_not_proven: agentAndCcPaymentController.amount */ },
      error: (error: unknown) => { console.error('agentAndCcPaymentController.amount', error); },
    });
    this.agentAndCcPaymentControllerApi.getComment().subscribe({
      next: (value) => { this.agentAndCcPaymentController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('agentAndCcPaymentController.comment', error); },
    });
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/collecting_centre/view/cc_payment_made_cancellation_bill_view.xhtml)
    this.submitting.set(false);
  }

  protected collectingCenterCreditNoteSettleBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: agentAndCcPaymentController.collectingCenterCreditNoteSettleBill
    // business logic not yet extracted for collectingCenterCreditNoteSettleBill — see eir::uir's module docs
    console.warn("collectingCenterCreditNoteSettleBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
