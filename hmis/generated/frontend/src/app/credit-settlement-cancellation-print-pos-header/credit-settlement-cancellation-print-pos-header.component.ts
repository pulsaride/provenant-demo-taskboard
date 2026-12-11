import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-credit-settlement-cancellation-print-pos-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>CREDIT SETTLEMENT</label>
      <label>CANCELLATION</label>
      <label>ORIGINAL SETTLEMENT</label>
      <label>BILLS SETTLED</label>
      <label>CANCELLATION DETAILS</label>
      <label>NET REFUND</label>
      <label>IMPORTANT NOTICE</label>
      <label>Settlement cancelled - Bills available</label>
      <label>for re-settlement. Retain receipt.</label>
      <label>Printed: </label>
      <span>{{ displayValues.currentDate }}</span>
      <label>System Generated - No Signature Required</label>
    </form>
  `,
})
export class CreditSettlementCancellationPrintPosHeaderComponent implements OnInit {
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
