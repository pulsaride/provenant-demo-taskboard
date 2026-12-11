import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PatientReportControllerApi } from '../api/patient-report-controller.api';

@Component({
  selector: 'app-sm-reports',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to patientInvestigationController.patientReports not emitted: table_attributes_unsupported (selection, selectionMode) -->
      <button type="button" routerLink="/lab-patient-report">lab-patient-report</button>
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;dlg&#39;).show() process=&#64;this update=dlg) bound to offset:14669: ajax_owner_not_emitted -->
    </form>
  `,
})
export class SmReportsComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected patientReportController: { comment: string | null } = { comment: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly patientReportControllerApi: PatientReportControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToManageInvestigation(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/sample_management/sm_reports.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToPrintPatientReport(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/sample_management/sm_reports.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewPatientReport(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/sample_management/sm_reports.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientReportControllerApi.getComment().subscribe({
      next: (value) => { this.patientReportController.comment = value; /* TODO(read): scalar_control_not_proven: patientReportController.comment */ },
      error: (error: unknown) => { console.error('patientReportController.comment', error); },
    });
  }
}
