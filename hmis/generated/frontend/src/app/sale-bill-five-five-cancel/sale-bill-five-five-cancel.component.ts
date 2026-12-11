import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerUserPreferenceView } from '../api/models';

@Component({
  selector: 'app-sale-bill-five-five-cancel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>CANCELLATION RECEIPT</label>
      <label>-------------------------------------------------------------------------------</label>
      <label class="billDetailsFiveFive">ORIGINAL BILL DETAILS</label>
      <label class="billDetailsFiveFive">Date</label>
      <label class="billDetailsFiveFive">Bill No</label>
      <label class="billDetailsFiveFive">:</label>
      <label class="billDetailsFiveFive">User</label>
      <label>-------------------------------------------------------------------------------</label>
      <label class="billDetailsFiveFiveBold">CANCELLATION DETAILS</label>
      <label class="billDetailsFiveFive">Date</label>
      <label class="billDetailsFiveFive">Bill No</label>
      <label class="billDetailsFiveFive">User</label>
      <label>-------------------------------------------------------------------------------</label>
      <label class="itemHeadingsFiveFive">ITEM</label>
      <label class="itemHeadingsFiveFive">QTY</label>
      <label class="itemHeadingsFiveFive">RATE</label>
      <label class="itemHeadingsFiveFive">VALUE</label>
      <label>-------------------------------------------------------------</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <label>-------------------------------------------------------------------------------</label>
      <label>Number of Items Count</label>
      <span>{{ displayValues.pharmacyBillFooter }}</span>
    </form>
  `,
})
export class SaleBillFiveFiveCancelComponent implements OnInit {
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
