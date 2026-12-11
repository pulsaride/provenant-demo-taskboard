import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-ezcomp-lab-microbiology-patient-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <span>{{ displayValues.printName }}</span>
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientInvestigationController.column1AntibioticList not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientInvestigationController.column2AntibioticList not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportGroups not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
    </form>
  `,
})
export class EzcompLabMicrobiologyPatientReportComponent {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { printName: string } = { printName: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
