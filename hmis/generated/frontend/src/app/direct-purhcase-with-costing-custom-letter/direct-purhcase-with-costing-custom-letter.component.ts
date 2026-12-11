import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-direct-purhcase-with-costing-custom-letter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>DIRECT PURCHASE BILL</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.activeBillItems not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billExpenses not emitted: repeat_source_unproven -->
      <label>Prepared By : &#160;</label>
      <label>Prepared At : &#160;</label>
      <label>Printed By : &#160;</label>
      <span>{{ displayValues.name }}</span>
      <label>Printed At : &#160;</label>
      <span>{{ displayValues.currentDate }}</span>
      <label>Payment Voucher</label>
      <label>Payee : </label>
      <label>Date :</label>
      <label>Prepared By :</label>
      <label>.................................................................</label>
      <label>Approved By :</label>
      <label>.................................................................</label>
      <label>Authorized By :</label>
      <label>................................................................</label>
      <label>Cheque No :</label>
      <label>....................................................................</label>
      <label>Amount : Rs. ................</label>
      <label>Received with thanks sum of Rupees .................................................................................................................................................. </label>
      <label>Stamp : </label>
      <label>Date : </label>
      <label>Name : </label>
    </form>
  `,
})
export class DirectPurhcaseWithCostingCustomLetterComponent implements OnInit {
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
