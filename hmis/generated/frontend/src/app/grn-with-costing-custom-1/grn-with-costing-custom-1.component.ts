import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-grn-with-costing-custom-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Tel : </label>
      <label>Goods Received Note</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.currentDate }}</span>
      <label>......................................................................</label>
      <label>Prepared By. </label>
      <label>......................................................................</label>
      <label>Authorized By. </label>
      <label>Payment Voucher</label>
      <label>Date :</label>
      <label>Payee : </label>
      <label>Petty Cash No :</label>
      <label>GRN No :</label>
      <label>Prepared By :</label>
      <label>.................................................................</label>
      <label>Approved By :</label>
      <label>.................................................................</label>
      <label>Authorized By :</label>
      <label>................................................................</label>
      <label>Cheque No :</label>
      <label>....................................................................</label>
      <label>Amount : Rs. .........................................</label>
      <label>Received with thanks sum of Rupees ...........................................................................................................................................................................................................</label>
      <label>Stamp : </label>
      <label>Date : </label>
      <label>Name : </label>
    </form>
  `,
})
export class GrnWithCostingCustom1Component implements OnInit {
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
