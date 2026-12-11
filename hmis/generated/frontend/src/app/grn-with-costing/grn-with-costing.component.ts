import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-grn-with-costing',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Tel : </label>
      <label>Fax :</label>
      <label>Email : </label>
      <label>Goods Received Note</label>
      <label class="col-3">P.O.No </label>
      <label class="col-2">G.R.N.No </label>
      <label class="col-3">P.O.Date</label>
      <label class="col-2">G.R.N.Date</label>
      <label class="col-3">P.O.Time</label>
      <label class="col-2">G.R.N.Time</label>
      <label class="col-3">P.O.Approve By </label>
      <label class="col-2">Invoice No</label>
      <label class="col-3">Location</label>
      <label class="col-2">Supplier</label>
      <label class="col-3">Payment Method</label>
      <label class="col-2">Consignment</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billExpenses not emitted: repeat_source_unproven -->
      <label>Printed At : &#160;</label>
      <span>{{ displayValues.currentDate }}</span>
      <label>......................................................................</label>
      <label>Prepared By. </label>
      <label>......................................................................</label>
      <label>Authorized By. </label>
      <label>Payment Voucher</label>
      <label>Date :</label>
      <label>Payee : </label>
      <label>Prepared By :</label>
      <label>.................................................................</label>
      <label>Approved By :</label>
      <label>.................................................................</label>
      <label>Authorized By :</label>
      <label>................................................................</label>
      <label>Cheque No :</label>
      <label>....................................................................</label>
      <label>Amount : Rs. ....................</label>
      <label>Stamp : </label>
      <label>Date : </label>
      <label>Name : </label>
    </form>
  `,
})
export class GrnWithCostingComponent implements OnInit {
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
