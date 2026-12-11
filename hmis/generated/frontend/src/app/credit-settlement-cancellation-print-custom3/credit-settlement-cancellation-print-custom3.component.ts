import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-credit-settlement-cancellation-print-custom3',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>═══ CANCELLATION RECEIPT ═══</label>
      <label>Credit Settlement Cancellation</label>
      <label>═══ NET REFUND AMOUNT ═══</label>
      <label>*** IMPORTANT NOTICE ***</label>
      <label>This receipt confirms cancellation of the credit settlement.</label>
      <label>Original bills are now available for re-settlement.</label>
      <label>Please retain this receipt for your records.</label>
      <label>Printed on: </label>
      <span>{{ displayValues.currentDate }}</span>
      <label>System Generated Receipt - No Manual Signature Required</label>
    </form>
  `,
})
export class CreditSettlementCancellationPrintCustom3Component implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { currentDate: string } = { currentDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
  }
}
