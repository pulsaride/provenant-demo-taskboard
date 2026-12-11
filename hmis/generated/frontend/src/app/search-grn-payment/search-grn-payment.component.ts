import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-grn-payment',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <div class="ui-panel pharma-search-results">
        <div class="ui-panel-titlebar">
          <span class="ui-panel-title">
            <div style="display:flex;justify-content:space-between;align-items:center;width:100%;"><span>GOOD RECEIVE NOTE — PAYMENT</span><!-- TODO(ui_text): command_text_not_carried --></div>
          </span>
        </div>
        <div class="ui-panel-content">
          <table class="mb-2">
            <tbody>
              <tr>
                <td><label>GRN No</label></td>
                <td><label>PO No</label></td>
                <td><label>Invoice No</label></td>
                <td><label>Supplier Name</label></td>
                <td><label>Net Total</label></td>
                <td><label>Item Name</label></td>
                <td><label>Item Code</label></td>
              </tr>
              <tr>
                <td>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                </td>
                <td>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="refBillNo" type="text" formControlName="refBillNo" />
                  <!-- TODO(widget-attributes): attributes bound to refBillNo not reproduced: autocomplete -->
                </td>
                <td>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="number" type="text" formControlName="number" />
                  <!-- TODO(widget-attributes): attributes bound to number not reproduced: autocomplete -->
                </td>
                <td>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="fromInstitution" type="text" formControlName="fromInstitution" />
                  <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: autocomplete -->
                </td>
                <td>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="netTotal" type="text" formControlName="netTotal" />
                  <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                </td>
                <td>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="itemName" type="text" formControlName="itemName" />
                  <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
                </td>
                <td>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="code" type="text" formControlName="code" />
                  <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
                </td>
              </tr>
            </tbody>
          </table>
          <div class="pharma-search-wrapper">
      <!-- TODO(widget): p:dataTable bound to pharmacyBillSearch.grnPaymentSearchDtos not emitted: table_attributes_unsupported (stickyHeader) -->
          </div>
        </div>
      </div>
    </form>
  `,
})
export class SearchGrnPaymentComponent {
  protected readonly form = this.fb.nonNullable.group({
    billNo: [''],
    refBillNo: [''],
    number: [''],
    fromInstitution: [''],
    netTotal: [''],
    itemName: [''],
    code: [''],
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToDealerPaymentBillById(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/pharmacy/search/grn_payment.xhtml)
  // TODO(nav): outcome "/dealerPayment/bill_dealor_all?faces-redirect=true" -> /bill-dealor-all; action method navigateToDealerPaymentBillById(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/pharmacy/search/grn_payment.xhtml)
}
