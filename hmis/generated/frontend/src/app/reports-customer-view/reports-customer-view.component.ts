import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-reports-customer-view',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="printPatientReport()" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:title -->
      <div id="background">
        <div id="page">
          <div id="header" class="nonPrintBlock" style="float: right"><span id="infos"><!-- TODO(ui_text): command_text_not_carried --> | <!-- TODO(ui_text): command_text_not_carried --></span><!-- TODO(ui_text): anchor_not_carried:attribute_not_listed --></div>
          <div id="contents">
            <div id="main">
              <button type="submit" class="nonPrintBlock" [disabled]="submitting()">Print</button>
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
            </div>
          </div>
          <div id="footer" class="nonPrintBlock">
            <div id="description">
              <div><span><a href="http://www.lakmedi.com">Copyright © 2012 Lakmedipro Pvt Ltd. All rights reserved</a></span></div>
            </div>
          </div>
        </div>
      </div>
      <button type="button" routerLink="/main-webapp-index">main-webapp-index</button>
    </form>
  `,
})
export class ReportsCustomerViewComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}

  protected printPatientReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: patientReportController.printPatientReport
    // business logic not yet extracted for printPatientReport — see eir::uir's module docs
    console.warn("printPatientReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
