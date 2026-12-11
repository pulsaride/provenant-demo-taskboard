import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-reports-customer-view-new-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:link -->
      <!-- TODO(ui_text): head_not_carried:link -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <div id="loginModal">
        <div>
          <div>
            <div>
              <table>
                <tbody>
                  <td>
                    <div>
                      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to commonReportItemController.items not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.item.reportItems not emitted: endpoint_not_available -->
                      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to commonReportItemController.items not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.item.reportItems not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
                    </div>
                  </td>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </form>
  `,
})
export class ReportsCustomerViewNew1Component {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
