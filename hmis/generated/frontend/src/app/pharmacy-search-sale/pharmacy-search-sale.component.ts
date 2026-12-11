import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-pharmacy-search-sale',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <div class="ui-panel pharma-search-results">
        <div class="ui-panel-titlebar">
          <span class="ui-panel-title">
            <div style="display:flex;justify-content:space-between;align-items:center;width:100%;"><span>SALE BILL SEARCH</span><!-- TODO(ui_text): command_text_not_carried --></div>
          </span>
        </div>
        <div class="ui-panel-content">
          <table class="mb-2">
            <tbody>
              <tr>
                <td><label>Bill No</label></td>
                <td><label>Net Total</label></td>
                <td><label>Patient Name</label></td>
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
                  <input id="patientName" type="text" formControlName="patientName" />
                  <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
                </td>
              </tr>
            </tbody>
          </table>
          <div class="pharma-search-wrapper">
      <!-- TODO(widget): p:dataTable bound to pharmacyBillSearch.saleBillDtos not emitted: table_attributes_unsupported (column:facet:filter, column:sortBy, stickyHeader) -->
          </div>
        </div>
      </div>
    </form>
  `,
})
export class PharmacySearchSaleComponent {
  protected readonly form = this.fb.nonNullable.group({
    billNo: [''],
    netTotal: [''],
    patientName: [''],
  });


  constructor(private readonly fb: FormBuilder) {}
}
