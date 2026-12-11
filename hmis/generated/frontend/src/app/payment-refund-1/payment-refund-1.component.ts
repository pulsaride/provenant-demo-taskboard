import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerUserPreferenceView } from '../api/models';

@Component({
  selector: 'app-payment-refund-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label> /</label>
      <label class="billDetailsFiveFive">Name</label>
      <label class="billDetailsFiveFive">Age</label>
      <label class="billDetailsFiveFive">:</label>
      <label class="billDetailsFiveFive">Gender</label>
      <label class="billDetailsFiveFive">Address</label>
      <label class="billDetailsFiveFive">:</label>
      <label class="billDetailsFiveFive">Phone</label>
      <label class="billDetailsFiveFive">Payment Type</label>
      <label class="billDetailsFiveFive">:</label>
      <label class="billDetailsFiveFive">BHT No</label>
      <label class="billDetailsFiveFive">Bill No</label>
      <label class="billDetailsFiveFive">:</label>
      <label class="billDetailsFiveFive">Bill Date</label>
      <label class="billDetailsFiveFive">Bill Time</label>
      <label class="billDetailsFiveFive">:</label>
      <label class="itemHeadingsFiveFive">Refund Amount</label>
      <label>Rs. &#160;</label>
      <label> /=</label>
      <label>Cash Received</label>
      <label>Patient/Guardian</label>
      <span>{{ displayValues.pharmacyBillFooter }}</span>
    </form>
  `,
})
export class PaymentRefund1Component implements OnInit {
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
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/resources/inward/bill/paymentRefund_1.xhtml@726)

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
