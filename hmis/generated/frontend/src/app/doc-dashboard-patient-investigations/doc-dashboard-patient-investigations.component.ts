import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-doc-dashboard-patient-investigations',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(widget): p:dataTable bound to laboratoryDoctorDashboardController.items not emitted: endpoint_not_available -->
    </form>
  `,
})
export class DocDashboardPatientInvestigationsComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome (none) unresolved: action_method_overloaded; action method patientReportController.navigateToCreatedPatientReport(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/lab/docDashboard/patient_investigations.xhtml)
}
