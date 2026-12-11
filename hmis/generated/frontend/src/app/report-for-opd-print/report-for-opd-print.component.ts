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
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-report-for-opd-print',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"> Lab Report Print </span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-2">
                <label>From Date </label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
                <label>To Date </label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
                <label>Bill No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                <label>Patient Name</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="patientName" type="text" formControlName="patientName" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
                <label>Patient Phone</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="patientPhone" type="text" formControlName="patientPhone" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to patientPhone not reproduced: autocomplete -->
                <label>Investigation Name</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="itemName" type="text" formControlName="itemName" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
                <label>BHT</label>
                <!-- TODO(widget): p:autoComplete bound to patientEncounter not emitted: entity_converter_not_proven:source_shape -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <button type="button" (click)="fillToDepartmentPatientInvestigations()" [disabled]="submitting()">Search Loged Department</button>
                <button type="button" (click)="createPatientInvestigationsTable()" [disabled]="submitting()">Search</button>
                <button type="button" (click)="createPatientInvestigationsTableAll()" [disabled]="submitting()">Search All</button>
              </div>
              <div class="col-md-10">
      <!-- TODO(widget): p:dataTable bound to searchController.patientInvestigations not emitted: endpoint_not_available -->
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/lab-patient-report-print">lab-patient-report-print</button>
    </form>
  `,
})
export class ReportForOpdPrintComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    patientName: [''],
    patientPhone: [''],
    itemName: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-report-for-opd-print-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected fillToDepartmentPatientInvestigations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: searchController.fillToDepartmentPatientInvestigations
    // business logic not yet extracted for fillToDepartmentPatientInvestigations — see eir::uir's module docs
    console.warn("fillToDepartmentPatientInvestigations: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createPatientInvestigationsTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: searchController.createPatientInvestigationsTable
    // business logic not yet extracted for createPatientInvestigationsTable — see eir::uir's module docs
    console.warn("createPatientInvestigationsTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createPatientInvestigationsTableAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: searchController.createPatientInvestigationsTableAll
    // business logic not yet extracted for createPatientInvestigationsTableAll — see eir::uir's module docs
    console.warn("createPatientInvestigationsTableAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
