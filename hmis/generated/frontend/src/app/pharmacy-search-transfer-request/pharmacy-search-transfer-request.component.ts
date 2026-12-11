import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-pharmacy-search-transfer-request',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <div class="ui-panel pharma-search-results">
        <div class="ui-panel-titlebar">
          <span class="ui-panel-title">
            <div style="display:flex;justify-content:space-between;align-items:center;width:100%;"><span>TRANSFER REQUEST</span><!-- TODO(ui_text): command_text_not_carried --></div>
          </span>
        </div>
        <div class="ui-panel-content">
          <table class="mb-2">
            <tbody>
              <tr>
                <td><label>Request No</label></td>
                <td><label>To Department</label></td>
                <td><label>Net Total</label></td>
              </tr>
              <tr>
                <td>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                </td>
                <td>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="department" type="text" formControlName="department" />
                  <!-- TODO(widget-attributes): attributes bound to department not reproduced: autocomplete -->
                </td>
                <td>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="netTotal" type="text" formControlName="netTotal" />
                  <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                </td>
              </tr>
            </tbody>
          </table>
          <div class="pharma-search-wrapper">
      <!-- TODO(widget): p:dataTable bound to pharmacyBillSearch.transferRequestSearchDtos not emitted: table_attributes_unsupported (column:sortBy, stickyHeader) -->
          </div>
        </div>
      </div>
    </form>
  `,
})
export class PharmacySearchTransferRequestComponent {
  protected readonly form = this.fb.nonNullable.group({
    billNo: [''],
    department: [''],
    netTotal: [''],
  });


  constructor(private readonly fb: FormBuilder) {}
}
