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
import { DepartmentControllerApi } from '../api/department-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-search-for-reporting-ondemand',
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
        <div class="container-fluid">
          <div class="row">
            <div class="col-md-2">
              <div class="form d-flex flex-column">
                <label class="form-label">From Date</label>
                <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
                <label>To Date</label>
                <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
                <label class="form-label">Department</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, inputStyleClass -->
                <button type="button" class="mt-2 btn btn-success" (click)="fillToSelectedDepartmentPatientInvestigations()" [disabled]="submitting()"> Selected Department Only <i class="fa fa-search" style="margin-left: 5px;"></i></button>
                <button type="button" class="mt-2 btn btn-success" (click)="fillToMyDepartmentPatientInvestigations()" [disabled]="submitting()"> List Reports to My department <i class="fa fa-search" style="margin-left: 5px;"></i></button>
                <button type="button" class="mt-2 btn btn-success" (click)="fillToDepartmentPatientInvestigations()" [disabled]="submitting()"> List Reports to Selected Department <i class="fa fa-search" style="margin-left: 5px;"></i></button>
                <button type="button" class="mt-2 btn btn-primary" (click)="createPatientInvestigationsTable()" [disabled]="submitting()"> Institution Search (50 max) <i class="fa fa-search" style="margin-left: 5px;"></i></button>
                <button type="button" class="mt-2 btn btn-warning" (click)="createPatientInvestigationsTableAll()" [disabled]="submitting()"> Institution Search (All) <i class="fa fa-search" style="margin-left: 5px;"></i></button>
                <label class="form-label">Order No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="billNo" type="text" formControlName="billNo" class="form-control" />
                <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                <label class="form-label">Patient Name</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="patientName" type="text" formControlName="patientName" class="form-control" />
                <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
                <label class="form-label">Patient Phone</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="patientPhone" type="text" formControlName="patientPhone" class="form-control" />
                <!-- TODO(widget-attributes): attributes bound to patientPhone not reproduced: autocomplete -->
                <label class="form-label">Investigation Name</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="itemName" type="text" formControlName="itemName" />
                <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
                <label class="form-label">Ordered Department</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="departmentFrom" type="text" autocomplete="off" [value]="label_departmentFrom()" (input)="suggest_departmentFrom($any($event.target).value)" (blur)="blur_departmentFrom()" />
      <ul role="listbox" [hidden]="suggestions_departmentFrom().length === 0">@for (suggestion of suggestions_departmentFrom(); track suggestion['value']) {<li role="option" (mousedown)="pick_departmentFrom(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                <!-- TODO(widget-attributes): attributes bound to departmentFrom not reproduced: class, inputStyleClass -->
                <label class="form-label">BHT</label>
                <!-- TODO(widget): p:autoComplete bound to patientEncounter not emitted: entity_converter_not_proven:source_shape -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
              </div>
            </div>
            <div class="col-md-10">
      <!-- TODO(widget): p:dataTable bound to searchController.patientInvestigations not emitted: table_attributes_unsupported (column:rendered) -->
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/lab-patient-report">lab-patient-report</button>
      <button type="button" routerLink="/lab-patient-report-print">lab-patient-report-print</button>
      <button type="button" routerLink="/single-worksheet">single-worksheet</button>
      <!-- TODO(p:commandLink event=action process=btnSample update=tblBills) bound to patientInvestigationController.markAsSampled: ajax_process_target_unresolved:btnSample -->
      <!-- TODO(p:commandLink event=action process=btnReceive update=tblBills) bound to patientInvestigationController.markAsReceived: ajax_process_target_unresolved:btnReceive -->
      <!-- TODO(p:commandLink event=action process=btnSms update=tblBills) bound to patientInvestigationController.sendSms: ajax_process_target_unresolved:btnSms -->
      <!-- TODO(p:commandLink event=action process=btnSmsSent update=tblBills) bound to patientInvestigationController.sendSms: ajax_process_target_unresolved:btnSmsSent -->
    </form>
  `,
})
export class SearchForReportingOndemandComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    department: [''],
    billNo: [''],
    patientName: [''],
    patientPhone: [''],
    itemName: [''],
    departmentFrom: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-search-for-reporting-ondemand-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; /* TODO(read): scalar_control_not_proven: searchController.fromDate */ },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; /* TODO(read): scalar_control_not_proven: searchController.toDate */ },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected fillToSelectedDepartmentPatientInvestigations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.fillToSelectedDepartmentPatientInvestigations
    // business logic not yet extracted for fillToSelectedDepartmentPatientInvestigations — see eir::uir's module docs
    console.warn("fillToSelectedDepartmentPatientInvestigations: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillToMyDepartmentPatientInvestigations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.fillToMyDepartmentPatientInvestigations
    // business logic not yet extracted for fillToMyDepartmentPatientInvestigations — see eir::uir's module docs
    console.warn("fillToMyDepartmentPatientInvestigations: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }

  protected readonly suggestions_departmentFrom = signal<readonly Record<string, string>[]>([]);
  protected readonly label_departmentFrom = signal<string>('');

  protected suggest_departmentFrom(text: string): void {
    this.label_departmentFrom.set(text);
    this.form.get('departmentFrom')?.setValue('');
    if (text.length < 1) {
      this.suggestions_departmentFrom.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_departmentFrom.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_departmentFrom(suggestion: Record<string, string>): void {
    this.label_departmentFrom.set(suggestion['label']);
    this.form.get('departmentFrom')?.setValue(suggestion['value']);
    this.suggestions_departmentFrom.set([]);
  }

  protected blur_departmentFrom(): void {
    this.suggestions_departmentFrom.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('departmentFrom')?.value === '') {
      this.label_departmentFrom.set('');
    }
  }
}
