import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerLoggedPreferenceView } from '../api/models';

@Component({
  selector: 'app-sale-bill-native',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Sale Bill</label>
      <label>-----------------------------------------------</label>
      <label class="billDetails">Date</label>
      <label class="billDetails">Inv.No</label>
      <label class="billDetails">Method</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.payments not emitted: repeat_source_unproven -->
      <label>-------------------------------------------------</label>
      <label class="itemHeadings">CODE</label>
      <label class="itemHeadings">ITEM</label>
      <label class="itemHeadings">QTY</label>
      <label class="itemHeadings">RATE</label>
      <label class="itemHeadings">VALUE</label>
      <label>-------------------------------------------------</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.items not emitted: repeat_source_unproven -->
      <label>-----------------------------------------------------</label>
      <label>Total</label>
      <label>Tendered</label>
      <label>Balance</label>
      <label>Number of Items Count</label>
      <span>{{ displayValues.pharmacyBillFooter }}</span>
    </form>
  `,
})
export class SaleBillNativeComponent implements OnInit {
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
