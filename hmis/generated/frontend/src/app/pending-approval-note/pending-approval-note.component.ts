import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-pending-approval-note',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <div class="pending-container">
        <div class="pending-header">
          <div class="pending-logo-section">
            <div class="pending-logo-icon"><!-- TODO(ui_text): image_not_carried:src_not_proven --></div>
            <div class="pending-institution-name"> <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.bill.institution.chequePrintingName not emitted: endpoint_not_available --> </div>
          </div>
        </div>
        <div class="pending-welcome-section">
          <div style="display: grid; grid-template-columns: 80px 1fr; row-gap: 6px; font-size: 14px; color: #374151;"><strong>Patient</strong><span><!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.bill.patient.person.nameWithTitle not emitted: endpoint_not_available --></span>&ngsp;<strong>Test</strong><span><!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.investigation.name not emitted: endpoint_not_available --></span>&ngsp;<strong>Bill No</strong><span><!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.bill.deptId not emitted: endpoint_not_available --></span></div>
        </div>
        <div class="pending-body">
          <div class="pending-icon-circle"></div>
          <div class="pending-title">Pending Approval</div>
          <div class="pending-subtitle">
            Your report is currently under review by our laboratory team.
            <br>
            You will be notified once it has been approved.
          </div>
        </div>
        <div class="pending-footer">
          <div style="display: flex; align-items: center; justify-content: center; gap: 6px;"><span>Powered by</span>&ngsp;<span class="pending-footer-brand"><a href="https://carecode.lk/" target="_blank" rel="noopener noreferrer">CareCode (Pvt) Ltd.</a></span></div>
          <div style="display: flex; justify-content: center; margin-top: 8px;"><!-- TODO(ui_text): image_not_carried:src_not_proven --></div>
        </div>
      </div>
    </form>
  `,
})
export class PendingApprovalNoteComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
