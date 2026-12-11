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
import { PatientControllerApi } from '../api/patient-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { SearchControllerFillPatientLabreportTableRequest } from '../api/models';

@Component({
  selector: 'app-patient-lab-reports',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"> Search Patient Lab reports </span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <label class="mx-2">From Date </label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="fromDate" type="text" formControlName="fromDate" />
            <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, navigator, pattern -->
            <label class="mx-2">To Date </label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="toDate" type="text" formControlName="toDate" />
            <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, navigator, pattern -->
            <button type="button" (click)="fillPatientLabreportTable()" [disabled]="submitting()">Search All</button>
            <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Lookup </button>
            <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Profile <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
            <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <!-- TODO(widget): p:dataTable bound to searchController.patientInvestigations not emitted: endpoint_not_available -->
          </div>
        </div>
      }
      <button type="button" routerLink="/lab-patient-report-print">lab-patient-report-print</button>
    </form>
  `,
})
export class PatientLabReportsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-patient-lab-reports-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected fillPatientLabreportTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SearchControllerFillPatientLabreportTableRequest;
    this.searchControllerApi.fillPatientLabreportTable(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillPatientLabreportTable', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.navigateToSearchPatients
    // business logic not yet extracted for navigateToSearchPatients — see eir::uir's module docs
    console.warn("navigateToSearchPatients: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /opd-patient-search; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/lab/patient_lab_reports.xhtml)
    this.submitting.set(false);
  }

  protected navigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/lab/patient_lab_reports.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }
}
