import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-five-five-paper-without-headings-channel-refund-bill',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>RECEIPT</label>
      <label class="billDetailsFiveFive">Name</label>
      <label class="billDetailsFiveFive">Bill Date</label>
      <label class="billDetailsFiveFive">:</label>
      <label class="billDetailsFiveFive">Age</label>
      <label class="billDetailsFiveFive">Bill Time</label>
      <label class="billDetailsFiveFive">:</label>
      <label class="billDetailsFiveFive">Gender</label>
      <label class="billDetailsFiveFive">Bill No</label>
      <label class="billDetailsFiveFive">:</label>
      <label class="billDetailsFiveFive">Phone</label>
      <label class="billDetailsFiveFive">Patient ID</label>
      <label>Cashier </label>
      <label>:</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billFeesWIthoutZeroValue not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.payments not emitted: repeat_source_unproven -->
      <label>Dublicate Printing By :</label>
      <span>{{ displayValues.name }}</span>
      <label>at</label>
      <span>{{ displayValues.currentDate }}</span>
    </form>
  `,
})
export class FiveFivePaperWithoutHeadingsChannelRefundBillComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; currentDate: string } = { name: '', currentDate: '' };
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
