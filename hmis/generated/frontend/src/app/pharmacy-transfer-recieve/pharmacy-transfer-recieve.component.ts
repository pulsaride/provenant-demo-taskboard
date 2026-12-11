import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-pharmacy-transfer-recieve',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <div class="ui-panel pharma-search-results">
        <div class="ui-panel-titlebar">
          <span class="ui-panel-title">
            <div style="display:flex;justify-content:space-between;align-items:center;width:100%;"><span>Pharmacy Transfer Receive</span><!-- TODO(ui_text): command_text_not_carried --></div>
          </span>
        </div>
        <div class="ui-panel-content">
          <table class="mb-2">
            <tbody>
              <tr>
                <td><label>Bill No</label></td>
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
      <!-- TODO(widget): p:dataTable bound to pharmacyBillSearch.transferReceiveSearchDtos not emitted: table_attributes_unsupported (stickyHeader) -->
          </div>
        </div>
      </div>
    </form>
  `,
})
export class PharmacyTransferRecieveComponent {
  protected readonly form = this.fb.nonNullable.group({
    billNo: [''],
    netTotal: [''],
    itemName: [''],
    code: [''],
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToTransferReceiveReprintById(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/pharmacy/search/pharmacy_transfer_recieve.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_reprint_transfer_receive?faces-redirect=true" -> /pharmacy-reprint-transfer-receive; action method navigateToTransferReceiveReprintById(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/pharmacy/search/pharmacy_transfer_recieve.xhtml)
}
