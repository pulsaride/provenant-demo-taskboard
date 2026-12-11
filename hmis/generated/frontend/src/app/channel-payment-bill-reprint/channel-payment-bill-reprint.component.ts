import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ChannelSearchControllerApi } from '../api/channel-search-controller.api';

@Component({
  selector: 'app-channel-payment-bill-reprint',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateTocancelPaymentBill()" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
      <br>
      <br>
      <br>
      <br>
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="submit" [disabled]="submitting()">To Cancel</button>
      <span>{{ displayValues.address }}</span>
      <span>{{ displayValues.ageAsString }}</span>
      <span>{{ displayValues.phone }}</span>
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <!-- TODO(widget): p:dataTable bound to channelSearchController.billItems not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(p:commandButton class=ui-badge-info event=action) bound to offset:8542: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelPaymentBillReprintComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { address: string; ageAsString: string; phone: string; deptId: string; paymentMethod: unknown } = { address: '', ageAsString: '', phone: '', deptId: '', paymentMethod: null };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly channelSearchControllerApi: ChannelSearchControllerApi,
  ) {}

  protected navigateTocancelPaymentBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/channel_payment_bill_reprint.xhtml)
    this.channelSearchControllerApi.navigateTocancelPaymentBill().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateTocancelPaymentBill', error);
        this.submitting.set(false);
      },
    });
  }
}
