import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-ftm-payment-metho-details-added-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): layout_attributes_unsupported:header -->
      <span>{{ displayValues.total }}</span>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.currentBillPayments not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnRemove tblPayments update=:#&#123;p:resolveFirstComponentWithId(&#39;tblPayments&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totals&#39;,view).clientId&#125;) bound to financialTransactionController.removePayment: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class FtmPaymentMethoDetailsAddedTableComponent {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number } = { total: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
