import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerLoggedPreferenceView } from '../api/models';

@Component({
  selector: 'app-sale-bill-header-transfer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label class="SaleBillheader">TRANSFER ISSUE BILL</label>
      <label class="billDetails1">Location From</label>
      <label class="billDetails1">:</label>
      <label class="billDetails1">Location To</label>
      <label class="billDetails1">:</label>
      <label class="billDetails1">Issued Person</label>
      <label class="billDetails1">:</label>
      <label class="billDetails1">Issue No</label>
      <label class="billDetails1">:</label>
      <label class="billDetails1">Transporter</label>
      <label class="billDetails1">:</label>
      <label class="itemHeadings1">ITEM</label>
      <label class="itemHeadings1">QTY</label>
      <label class="itemHeadings1">RATE</label>
      <label class="itemHeadings1">VALUE</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <label>Total</label>
      <label>Number of Items Count</label>
      <label>Pharmaceutical items will not be returned</label>
      <span>{{ displayValues.pharmacyBillFooter }}</span>
      <label>Powered by CareCode (Pvt) Ltd.</label>
      <!-- TODO(p:commandButton class=ui-button-info no-print event=action onclick=printBill()) bound to offset:741: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info no-print event=action onclick=printBill()) bound to offset:741: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class SaleBillHeaderTransferComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { pharmacyBillFooter: string } = { pharmacyBillFooter: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected sessionController: { loggedPreference: SessionControllerLoggedPreferenceView | null } = { loggedPreference: null };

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
    this.sessionControllerApi.getLoggedPreference().subscribe({
      next: (value) => { this.sessionController.loggedPreference = value;  },
      error: (error: unknown) => { console.error('sessionController.loggedPreference', error); },
    });
  }
}
