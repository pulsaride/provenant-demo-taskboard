import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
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
  selector: 'app-view-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <label class="mx-1 my-1">Show Background</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="showBackground" type="checkbox" formControlName="showBackground" />
      @if (form.get('showBackground')?.value) {<label for="showBackground">Yes</label>} @else {<label for="showBackground">No</label>}
        <!-- TODO(widget-attributes): attributes bound to showBackground not reproduced: class -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneReportItems not emitted: endpoint_not_available -->
        <span>{{ displayValues.printName }}</span>
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
        <label>--- End of Report ---</label>
      }
      <button type="button" routerLink="/print-reports">print-reports</button>
      <!-- TODO(p:ajax event=change process=&#64;this update=divPrint) bound to showBackground: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ViewReportComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { printName: string } = { printName: '' };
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-courier-view-report-xhtml');
    this.patientReportControllerApi.getShowBackground().subscribe({
      next: (value) => { this.patientReportController.showBackground = value; /* TODO(read): scalar_control_not_proven: patientReportController.showBackground */ },
      error: (error: unknown) => { console.error('patientReportController.showBackground', error); },
    });
  }
}
