import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sm-investigation',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to patientInvestigationController.items not emitted: table_attributes_unsupported (selection, selectionMode) -->
      <button type="button" routerLink="/single-worksheet">single-worksheet</button>
    </form>
  `,
})
export class SmInvestigationComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToManageInvestigation(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/sample_management/sm_investigation.xhtml)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToUploadNewPatientReport(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/sample_management/sm_investigation.xhtml)
  // TODO(nav): outcome "/lab/upload_patient_report?faces-redirect=true" -> /upload-patient-report; action method navigateToUploadNewPatientReport(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/sample_management/sm_investigation.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_overloaded; action method patientReportController.navigateToCreatedPatientReport(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/sample_management/sm_investigation.xhtml)
}
