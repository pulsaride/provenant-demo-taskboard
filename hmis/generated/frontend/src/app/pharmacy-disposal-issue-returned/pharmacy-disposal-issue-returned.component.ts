import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-pharmacy-disposal-issue-returned',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <table>
        <tbody>
          <tr>
            <td><label>Bill No</label></td>
            <td><label>From Department</label></td>
            <td><label>To Department</label></td>
            <td><label>Net Amount</label></td>
          </tr>
          <tr>
            <td>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="billNo" type="text" formControlName="billNo" />
              <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
            </td>
            <td>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="fromDepartment" type="text" formControlName="fromDepartment" />
              <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: autocomplete -->
            </td>
            <td>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="toDepartment" type="text" formControlName="toDepartment" />
              <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: autocomplete -->
            </td>
            <td>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="netTotal" type="text" formControlName="netTotal" />
              <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
            </td>
          </tr>
        </tbody>
      </table>
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
    </form>
  `,
})
export class PharmacyDisposalIssueReturnedComponent {
  protected readonly form = this.fb.nonNullable.group({
    billNo: [''],
    fromDepartment: [''],
    toDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    netTotal: [''],
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome "pharmacy_reprint_bill_unit_issue_return?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/resources/pharmacy/search/pharmacy_disposal_issue_returned.xhtml@1461)
}
