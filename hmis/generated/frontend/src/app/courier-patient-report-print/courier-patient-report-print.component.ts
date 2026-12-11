import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { PatientReportControllerApi } from '../api/patient-report-controller.api';

@Component({
  selector: 'app-courier-patient-report-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="printPatientReport()" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
      <br>
      <br>
      <br>
      <br>
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between">
                Report View
                <div class="d-flex gap-2">
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <button type="submit" [disabled]="submitting()">Print </button>
                  <!-- TODO(ui_text): command_text_not_carried -->
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="d-flex justify-content-end gap-2">
              <label class=" mt-2">Show Background</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="showBackground" type="checkbox" formControlName="showBackground" />
      @if (form.get('showBackground')?.value) {<label for="showBackground">Yes</label>} @else {<label for="showBackground">No</label>}
              <!-- TODO(widget-attributes): attributes bound to showBackground not reproduced: class -->
            </div>
            <div class="d-flex justify-content-center">
              <!-- TODO(ui_text): html_element_not_carried:style -->
              <!-- TODO(ui_text): script_not_carried -->
              <!-- TODO(ui_text): html_element_not_carried:script -->
              <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.bill.patient.person.nameWithTitle not emitted: endpoint_not_available -->
              <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.investigation.name not emitted: endpoint_not_available -->
              <!-- TODO(ui_text): panel_group_attribute:id -->
              <div id="pdf"><!-- TODO(ui_text): component_library_not_modelled --><!-- TODO(ui_text): component_library_not_modelled --><!-- TODO(ui_text): component_library_not_modelled --><!-- TODO(ui_text): component_library_not_modelled --></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/generate-barcode-p-cup">generate-barcode-p-cup</button>
      <!-- TODO(p:ajax event=change process=&#64;this update=divPrint) bound to showBackground: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class CourierPatientReportPrintComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    showBackground: [false],
  });


  protected patientReportController: { showBackground: boolean | null } = { showBackground: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly patientReportControllerApi: PatientReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-courier-patient-report-print-xhtml');
    this.patientReportControllerApi.getShowBackground().subscribe({
      next: (value) => { this.patientReportController.showBackground = value; /* TODO(read): scalar_control_not_proven: patientReportController.showBackground */ },
      error: (error: unknown) => { console.error('patientReportController.showBackground', error); },
    });
  }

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
