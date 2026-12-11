import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-ix',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.bill.institution.chequePrintingName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.bill.institution.chequePrintingName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.bill.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.bill.patient.person.mobile not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.bill.deptId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.investigation.name not emitted: endpoint_not_available -->
        <span>{{ displayValues.createdAt }}</span>
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.bill.deptId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.investigation.name not emitted: endpoint_not_available -->
        <span>{{ displayValues.createdAt }}</span>
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.bill.department.description not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.bill.department.telephone1 not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.bill.department.address not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.bill.department.email not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.bill.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.investigation.name not emitted: endpoint_not_available -->
      </div>
    </form>
  `,
})
export class IxComponent {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { createdAt: string } = { createdAt: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
