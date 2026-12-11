import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-patient-report-print-email-pfd',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <span id="divPrint">
        <div class="labBillPrintPanel" style="color: black; width: 21cm;height: 28cm;margin: auto; margin-top: 1cm;margin-bottom: 1cm;">
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.item.reportItems not emitted: endpoint_not_available -->
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.item.reportItems not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
        </div>
      </span>
    </form>
  `,
})
export class PatientReportPrintEmailPfdComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
