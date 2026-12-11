import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { EnumControllerApi } from '../api/enum-controller.api';
import { LaboratoryDoctorDashboardControllerApi } from '../api/laboratory-doctor-dashboard-controller.api';
import { PatientInvestigationStatus } from '../api/models';

@Component({
  selector: 'app-laboratory-doctor-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="searchPatientReports()" data-legacy-body>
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
        <label class="w-100">From Date</label>
        <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
        <label class="w-100">To Date</label>
        <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
        <label class="w-100">Bill No</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="billNo" type="text" formControlName="billNo" class="w-100" />
        <label class="w-100">BHT No</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="bhtNo" type="text" formControlName="bhtNo" class="w-100" />
        <label class="w-100">Patient Name</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="patientName" type="text" formControlName="patientName" class="w-100" />
        <label class="w-100">Investigation</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="investigationName" type="text" formControlName="investigationName" class="w-100" />
        <label class="w-100">Status</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="patientInvestigationStatus" formControlName="patientInvestigationStatus">
          <option [ngValue]="null">Any</option>
          @for (item of patientInvestigationStatusesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to patientInvestigationStatus not reproduced: class, filter, filterMatchMode -->
        <label class="w-100">Referring Doctor</label>
        <!-- TODO(widget): p:autoComplete bound to referringDoctor not emitted: entity_converter_not_proven:force_selection_absent -->
        <label class="w-100">Type</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="type" formControlName="type">
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
          <option value="OP">Out Patients (OP)</option>
          <option value="IP">In Patients (IP)</option>
          <option value="CC">Collecting Centre (CC)</option>
        </select>
        <!-- TODO(widget-attributes): attributes bound to type not reproduced: class -->
        <label class="w-100">Sample Id</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="sampleId" type="text" formControlName="sampleId" class="w-100" />
        <label class="w-100">By Route</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="route" formControlName="route">
          <option [ngValue]="null">Any</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to route not reproduced: class, filter, filterMatchMode -->
        <label class="w-100">By Collection Center</label>
        <!-- TODO(widget): p:autoComplete bound to collectionCenter not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
        <label class="w-100">Ordered Institution</label>
        <!-- TODO(widget): p:autoComplete bound to orderedInstitution not emitted: entity_converter_not_proven:force_selection_absent -->
        <label class="w-100">Ordered Department</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="orderedDepartment" formControlName="orderedDepartment">
          <option [ngValue]="null">Any</option>
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to orderedDepartment not reproduced: class -->
        <label class="w-100">Performing Institution</label>
        <!-- TODO(widget): p:autoComplete bound to performingInstitution not emitted: entity_converter_not_proven:force_selection_absent -->
        <label class="w-100">Performing Department</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="performingDepartment" formControlName="performingDepartment">
          <option [ngValue]="null">Any</option>
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to performingDepartment not reproduced: class -->
        <button type="submit" [disabled]="submitting()">Search Report</button>
      }
      <!-- TODO(p:ajax event= process=acOinsIns update=gpOdeptIns) bound to laboratoryDoctorDashboardController.orderedInstitution: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=acPInsInve update=gpPDeptInves) bound to laboratoryDoctorDashboardController.performingInstitution: ajax_owner_not_emitted -->
    </form>
  `,
})
export class LaboratoryDoctorDashboardComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly patientInvestigationStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    billNo: [''],
    bhtNo: [''],
    patientName: [''],
    investigationName: [''],
    patientInvestigationStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    type: [''],
    sampleId: [''],
    route: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    orderedDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    performingDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { patientInvestigationStatuses: Record<string, string>[] } = { patientInvestigationStatuses: [] };

  protected laboratoryDoctorDashboardController: { fromDate: string | null; toDate: string | null; billNo: string | null; bhtNo: string | null; patientName: string | null; investigationName: string | null; patientInvestigationStatus: PatientInvestigationStatus | null; type: string | null; sampleId: string | null } = { fromDate: null, toDate: null, billNo: null, bhtNo: null, patientName: null, investigationName: null, patientInvestigationStatus: null, type: null, sampleId: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly laboratoryDoctorDashboardControllerApi: LaboratoryDoctorDashboardControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-laboratory-doctor-dashboard-xhtml');
    this.laboratoryDoctorDashboardControllerApi.getFromDate().subscribe({
      next: (value) => { this.laboratoryDoctorDashboardController.fromDate = value; /* TODO(read): scalar_control_not_proven: laboratoryDoctorDashboardController.fromDate */ },
      error: (error: unknown) => { console.error('laboratoryDoctorDashboardController.fromDate', error); },
    });
    this.laboratoryDoctorDashboardControllerApi.getToDate().subscribe({
      next: (value) => { this.laboratoryDoctorDashboardController.toDate = value; /* TODO(read): scalar_control_not_proven: laboratoryDoctorDashboardController.toDate */ },
      error: (error: unknown) => { console.error('laboratoryDoctorDashboardController.toDate', error); },
    });
    this.laboratoryDoctorDashboardControllerApi.getBillNo().subscribe({
      next: (value) => { this.laboratoryDoctorDashboardController.billNo = value; if (value != null) { this.form.patchValue({ billNo: value }); } },
      error: (error: unknown) => { console.error('laboratoryDoctorDashboardController.billNo', error); },
    });
    this.laboratoryDoctorDashboardControllerApi.getBhtNo().subscribe({
      next: (value) => { this.laboratoryDoctorDashboardController.bhtNo = value; if (value != null) { this.form.patchValue({ bhtNo: value }); } },
      error: (error: unknown) => { console.error('laboratoryDoctorDashboardController.bhtNo', error); },
    });
    this.laboratoryDoctorDashboardControllerApi.getPatientName().subscribe({
      next: (value) => { this.laboratoryDoctorDashboardController.patientName = value; if (value != null) { this.form.patchValue({ patientName: value }); } },
      error: (error: unknown) => { console.error('laboratoryDoctorDashboardController.patientName', error); },
    });
    this.laboratoryDoctorDashboardControllerApi.getInvestigationName().subscribe({
      next: (value) => { this.laboratoryDoctorDashboardController.investigationName = value; if (value != null) { this.form.patchValue({ investigationName: value }); } },
      error: (error: unknown) => { console.error('laboratoryDoctorDashboardController.investigationName', error); },
    });
    this.laboratoryDoctorDashboardControllerApi.getPatientInvestigationStatus().subscribe({
      next: (value) => { this.laboratoryDoctorDashboardController.patientInvestigationStatus = value;  },
      error: (error: unknown) => { console.error('laboratoryDoctorDashboardController.patientInvestigationStatus', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.enumController.patientInvestigationStatuses = value;  },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses', error); },
    });
    this.laboratoryDoctorDashboardControllerApi.getType().subscribe({
      next: (value) => { this.laboratoryDoctorDashboardController.type = value; if (value != null) { this.form.patchValue({ type: value }); } },
      error: (error: unknown) => { console.error('laboratoryDoctorDashboardController.type', error); },
    });
    this.laboratoryDoctorDashboardControllerApi.getSampleId().subscribe({
      next: (value) => { this.laboratoryDoctorDashboardController.sampleId = value; if (value != null) { this.form.patchValue({ sampleId: value }); } },
      error: (error: unknown) => { console.error('laboratoryDoctorDashboardController.sampleId', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.patientInvestigationStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses items', error); },
    });
  }

  protected searchPatientReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: laboratoryDoctorDashboardController.searchPatientReports
    // business logic not yet extracted for searchPatientReports — see eir::uir's module docs
    console.warn("searchPatientReports: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
