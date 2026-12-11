import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-requests-report',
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
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneReportItems not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
        <!-- TODO(widget): ui:repeat bound to patientReportController.extraPageNumbers not emitted: repeat_source_unproven -->
        <span>{{ displayValues.printName }}</span>
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientInvestigationController.column1AntibioticListUngrouped not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientInvestigationController.column2AntibioticListUngrouped not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
        <span>{{ displayValues.printName }}</span>
      </div>
    </form>
  `,
})
export class RequestsReportComponent {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { printName: string } = { printName: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
