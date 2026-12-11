import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerUserPreferenceView } from '../api/models';

@Component({
  selector: 'app-staff-payment-pos-detailed',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>PAYMENT VOUCHER</label>
      <label>-----------------------------------------------</label>
      <label>Date</label>
      <label>Doctor</label>
      <label>Method</label>
      <label>-----------------------------------------------</label>
      <label class="itemHeadings">Bill No</label>
      <label class="itemHeadings">Service</label>
      <label class="itemHeadings">Patient</label>
      <label class="itemHeadings">Value</label>
      <label>-----------------------------------------------</label>
      <label>Gross Total</label>
      <label>Withholding Tax</label>
      <label>Net Total</label>
      <label>Signature :</label>
      <span>{{ displayValues.pharmacyBillFooter }}</span>
    </form>
  `,
})
export class StaffPaymentPosDetailedComponent implements OnInit {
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
