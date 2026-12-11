import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-purchase-order-request-custom-2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Purchase Order Request</label>
      <label>Order No</label>
      <label>:</label>
      <label>Order Department</label>
      <label>:</label>
      <label>Supplier</label>
      <label>:</label>
      <label>Supplier Code</label>
      <label>:</label>
      <label>Supplier Phone</label>
      <label>:</label>
      <label>Supplier Address</label>
      <label>:</label>
      <label>Payment Method</label>
      <label>:</label>
      <label>Consignment</label>
      <label>:</label>
      <label>Comments</label>
      <label>:</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.billItems not emitted: repeat_source_unproven -->
      <label>Order Initiated By</label>
      <label>:</label>
      <label>Order Finalized By</label>
      <label>:</label>
      <label>Order Finalized At</label>
      <label>:</label>
      <label>Printed At</label>
      <label>:</label>
      <span>{{ displayValues.currentDate }}</span>
      <label>Total</label>
      <label>:</label>
    </form>
  `,
})
export class PurchaseOrderRequestCustom2Component implements OnInit {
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
