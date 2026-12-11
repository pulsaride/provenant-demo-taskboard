import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-sm-reports-inward',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to patientInvestigationController.patientReports not emitted: table_attributes_unsupported (selection, selectionMode) -->
    </form>
  `,
})
export class SmReportsInwardComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToManageInvestigation(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/sample_management/sm_reports_inward.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToPrintPatientReportForInward(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/sample_management/sm_reports_inward.xhtml)
}
