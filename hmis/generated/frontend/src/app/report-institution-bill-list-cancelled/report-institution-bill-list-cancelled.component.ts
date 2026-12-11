import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-report-institution-bill-list-cancelled',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): template_not_carried:template_not_captured -->
      <!-- TODO(ui_text): define_without_template -->
      <!-- TODO(widget): p:dataTable bound to billSearch.bills not emitted: table_attributes_unsupported (column:rendered, column:sortBy) -->
      <button type="button" routerLink="/bill-type-summery">bill-type-summery</button>
    </form>
  `,
})
export class ReportInstitutionBillListCancelledComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome "patient" unresolved: target_view_not_captured (source: src/main/webapp/reportInstitution/bill_list_cancelled.xhtml@10870)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method viewOPD(path): argument binding unproven, no call emitted (source: src/main/webapp/reportInstitution/bill_list_cancelled.xhtml)
}
