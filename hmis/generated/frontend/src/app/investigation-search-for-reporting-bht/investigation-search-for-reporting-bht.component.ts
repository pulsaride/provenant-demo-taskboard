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
import { InwardReportControllerApi } from '../api/inward-report-controller.api';

@Component({
  selector: 'app-investigation-search-for-reporting-bht',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="createPatientInvestigationsTableAll()" data-legacy-body>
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <div class="row">
          <div class="col-2">
            <label>From Date</label>
            <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime, timeInput) -->
            <label>To Date</label>
            <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime, timeInput) -->
            <label>BHT No</label>
            <!-- TODO(widget): p:autoComplete bound to patientEncounter not emitted: entity_converter_not_proven:source_shape -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <button type="submit" [disabled]="submitting()">Search All </button>
            <hr>
            <label>MRN / PHN No</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="patientCode" type="text" formControlName="patientCode" class="w-100" />
            <!-- TODO(widget-attributes): attributes bound to patientCode not reproduced: autocomplete -->
          </div>
          <div class="col-10">
      <!-- TODO(widget): p:dataTable bound to inwardReportController.patientInvestigations not emitted: endpoint_not_available -->
          </div>
        </div>
      }
      <button type="button" routerLink="/lab-patient-report-print">lab-patient-report-print</button>
    </form>
  `,
})
export class InvestigationSearchForReportingBhtComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    patientCode: [''],
  });


  protected inwardReportController: { fromDate: string | null; toDate: string | null; patientCode: string | null } = { fromDate: null, toDate: null, patientCode: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly inwardReportControllerApi: InwardReportControllerApi,
  ) {}
  // TODO(nav): outcome "patient" unresolved: target_view_not_captured (source: src/main/webapp/inward/investigation_search_for_reporting_bht.xhtml@12212)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-investigation-search-for-reporting-bht-xhtml');
    this.inwardReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardReportController.fromDate = value; /* TODO(read): scalar_control_not_proven: inwardReportController.fromDate */ },
      error: (error: unknown) => { console.error('inwardReportController.fromDate', error); },
    });
    this.inwardReportControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardReportController.toDate = value; /* TODO(read): scalar_control_not_proven: inwardReportController.toDate */ },
      error: (error: unknown) => { console.error('inwardReportController.toDate', error); },
    });
    this.inwardReportControllerApi.getPatientCode().subscribe({
      next: (value) => { this.inwardReportController.patientCode = value; if (value != null) { this.form.patchValue({ patientCode: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.patientCode', error); },
    });
  }

  protected createPatientInvestigationsTableAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: inwardReportController.createPatientInvestigationsTableAll
    // business logic not yet extracted for createPatientInvestigationsTableAll — see eir::uir's module docs
    console.warn("createPatientInvestigationsTableAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
