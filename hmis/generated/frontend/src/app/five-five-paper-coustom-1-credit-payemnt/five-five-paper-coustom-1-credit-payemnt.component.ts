import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerUserPreferenceView } from '../api/models';

@Component({
  selector: 'app-five-five-paper-coustom-1-credit-payemnt',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Credit Settlement</label>
      <label>&#160;&#160;</label>
      <label> Receipt</label>
      <label>Bill ID</label>
      <label>:</label>
      <label>Payment Type</label>
      <label>:</label>
      <label>Date</label>
      <label>:</label>
      <label>Time</label>
      <label>:</label>
      <label>Payment</label>
      <label>:</label>
      <label>Company</label>
      <label>:</label>
      <label>Bill No</label>
      <label>Patient Name</label>
      <label>Value</label>
      <label>Total</label>
      <label>Net total</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.payments not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.payments not emitted: repeat_source_unproven -->
      <span>{{ displayValues.pharmacyBillFooter }}</span>
    </form>
  `,
})
export class FiveFivePaperCoustom1CreditPayemntComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { pharmacyBillFooter: string } = { pharmacyBillFooter: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected sessionController: { userPreference: SessionControllerUserPreferenceView | null } = { userPreference: null };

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
    this.sessionControllerApi.getUserPreference().subscribe({
      next: (value) => { this.sessionController.userPreference = value;  },
      error: (error: unknown) => { console.error('sessionController.userPreference', error); },
    });
  }
}
