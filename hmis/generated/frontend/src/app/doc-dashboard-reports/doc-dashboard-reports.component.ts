import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { LaboratoryManagementControllerApi } from '../api/laboratory-management-controller.api';

@Component({
  selector: 'app-doc-dashboard-reports',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(widget): p:dataTable bound to laboratoryDoctorDashboardController.items not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton class=ui-button-danger mb-2 event=action oncomplete=PF(&#39;dlg&#39;).show() process=&#64;this update=dlg) bound to offset:15333: ajax_owner_not_emitted -->
    </form>
  `,
})
export class DocDashboardReportsComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected laboratoryManagementController: { comment: string | null } = { comment: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly laboratoryManagementControllerApi: LaboratoryManagementControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToEditReport(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/lab/docDashboard/reports.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToPrintReport(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/lab/docDashboard/reports.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_overloaded; action method patientReportController.navigateToCreatedPatientReport(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/lab/docDashboard/reports.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.laboratoryManagementControllerApi.getComment().subscribe({
      next: (value) => { this.laboratoryManagementController.comment = value; /* TODO(read): scalar_control_not_proven: laboratoryManagementController.comment */ },
      error: (error: unknown) => { console.error('laboratoryManagementController.comment', error); },
    });
  }
}
