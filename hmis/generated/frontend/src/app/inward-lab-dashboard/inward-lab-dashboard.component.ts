import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardLaboratoryControllerApi } from '../api/inward-laboratory-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';
import { InwardLaboratoryControllerClearFiltersRequest, InwardLaboratoryControllerSearchInwardLabBillsRequest, InwardLaboratoryControllerSearchPatientReportsRequest, InwardLaboratoryControllerSearchPatientSamplesRequest, PatientInvestigationStatus, Priority } from '../api/models';

@Component({
  selector: 'app-inward-lab-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="sampleSearchStrategy" formControlName="sampleSearchStrategy" (change)="ajax_sampleSearchStrategy_valueChange()">
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
          <option value="INTERNAL_ONLY">Internal Samples Only</option>
          <option value="EXTERNAL_ONLY">Outsource Samples Only</option>
        </select>
        <button type="button" (click)="navigatetoNursingWorkBench()" [disabled]="submitting()">Back to Workbench</button>
        <label class="w-100">From Date</label>
        <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
        <label class="w-100">To Date</label>
        <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
        <label class="w-100">BHT Number</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="bhtNumber" type="text" formControlName="bhtNumber" class="w-100" />
        <label class="w-100">Bill Number</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="billNumber" type="text" formControlName="billNumber" class="w-100" />
        <label class="w-100">Status</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="patientInvestigationStatus" formControlName="patientInvestigationStatus">
          <option [ngValue]="null">Any</option>
          @for (item of patientInvestigationStatusesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to patientInvestigationStatus not reproduced: class, filter, filterMatchMode -->
        <label class="w-100">Investigation</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="investigationName" type="text" formControlName="investigationName" class="w-100" />
        <label class="w-100">Sample Id</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="sampleId" type="text" formControlName="sampleId" class="w-100" />
        <label class="w-100">Patient Name</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="patientName" type="text" formControlName="patientName" class="w-100" />
        <label class="w-100">Specimen</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="specimen" formControlName="specimen">
          <option [ngValue]="null">Any</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to specimen not reproduced: class, filter, filterMatchMode -->
        <label class="w-100">Priority</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="priority" formControlName="priority">
          <option [ngValue]="null">Any</option>
          @for (item of prioritiesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to priority not reproduced: class, filter, filterMatchMode -->
        <label class="w-100">Ordered Institution</label>
        <!-- TODO(widget): p:autoComplete bound to orderedInstitution not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
        <label class="w-100">Ordered Department</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="orderedDepartment" formControlName="orderedDepartment">
          <option [ngValue]="null">Any</option>
          @for (item of inwardTypeDepartmentsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to orderedDepartment not reproduced: class, filter, filterMatchMode -->
        <button type="button" (click)="searchInwardLabBills()" [disabled]="submitting()">Bills</button>
        <button type="button" (click)="searchPatientSamples()" [disabled]="submitting()">Samples</button>
        <button type="button" (click)="searchPatientReports()" [disabled]="submitting()">Reports</button>
        <button type="button" (click)="clearFilters()" [disabled]="submitting()">Clear</button>
        <button type="button" (click)="reGenerateSampleForRejectSamples()" [disabled]="submitting()">Re-Generate Samples</button>
        <button type="button" (click)="collectSamples()" [disabled]="submitting()">Collect Samples</button>
        <!-- TODO(widget): p:autoComplete bound to sampleTransportedToLabByStaff not emitted: entity_converter_not_proven:force_selection_absent (disabled, maxResults) -->
        <button type="button" (click)="sendSamplesToLab()" [disabled]="submitting()">Send to Lab</button>
        <!-- TODO(widget): p:inputText bound to sampleRejectionComment not emitted: widget_attributes_unsupported (disabled) -->
        <!-- TODO(widget): p:toggleSwitch bound to requestReCollected not emitted: widget_not_proven -->
        <label>Request Re-Collect Sample</label>
        <button type="button" (click)="rejectSamples()" [disabled]="submitting()">Reject Samples</button>
      }
      <!-- TODO(p:ajax event= process=acOins update=gpOdept) bound to patientInvestigationController.orderedInstitution: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardLabDashboardComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly patientInvestigationStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly prioritiesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly inwardTypeDepartmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    sampleSearchStrategy: [''],
    bhtNumber: [''],
    billNumber: [''],
    patientInvestigationStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    investigationName: [''],
    sampleId: [0],
    patientName: [''],
    specimen: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    priority: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    orderedDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { patientInvestigationStatuses: Record<string, string>[] } = { patientInvestigationStatuses: [] };

  protected inwardLaboratoryController: { bhtNumber: string | null; billNumber: string | null; inwardTypeDepartments: Record<string, string>[] } = { bhtNumber: null, billNumber: null, inwardTypeDepartments: [] };

  protected patientInvestigationController: { sampleSearchStrategy: string | null; fromDate: string | null; toDate: string | null; patientInvestigationStatus: PatientInvestigationStatus | null; investigationName: string | null; sampleId: number | null; patientName: string | null; priority: Priority | null; sampleRejectionComment: string | null; requestReCollected: boolean | null } = { sampleSearchStrategy: null, fromDate: null, toDate: null, patientInvestigationStatus: null, investigationName: null, sampleId: null, patientName: null, priority: null, sampleRejectionComment: null, requestReCollected: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardLaboratoryControllerApi: InwardLaboratoryControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-lab-dashboard-xhtml');
    this.patientInvestigationControllerApi.getSampleSearchStrategy().subscribe({
      next: (value) => { this.patientInvestigationController.sampleSearchStrategy = value; if (value != null) { this.form.patchValue({ sampleSearchStrategy: value }); } },
      error: (error: unknown) => { console.error('patientInvestigationController.sampleSearchStrategy', error); },
    });
    this.patientInvestigationControllerApi.getFromDate().subscribe({
      next: (value) => { this.patientInvestigationController.fromDate = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.fromDate */ },
      error: (error: unknown) => { console.error('patientInvestigationController.fromDate', error); },
    });
    this.patientInvestigationControllerApi.getToDate().subscribe({
      next: (value) => { this.patientInvestigationController.toDate = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.toDate */ },
      error: (error: unknown) => { console.error('patientInvestigationController.toDate', error); },
    });
    this.inwardLaboratoryControllerApi.getBhtNumber().subscribe({
      next: (value) => { this.inwardLaboratoryController.bhtNumber = value; if (value != null) { this.form.patchValue({ bhtNumber: value }); } },
      error: (error: unknown) => { console.error('inwardLaboratoryController.bhtNumber', error); },
    });
    this.inwardLaboratoryControllerApi.getBillNumber().subscribe({
      next: (value) => { this.inwardLaboratoryController.billNumber = value; if (value != null) { this.form.patchValue({ billNumber: value }); } },
      error: (error: unknown) => { console.error('inwardLaboratoryController.billNumber', error); },
    });
    this.patientInvestigationControllerApi.getPatientInvestigationStatus().subscribe({
      next: (value) => { this.patientInvestigationController.patientInvestigationStatus = value;  },
      error: (error: unknown) => { console.error('patientInvestigationController.patientInvestigationStatus', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.enumController.patientInvestigationStatuses = value;  },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses', error); },
    });
    this.patientInvestigationControllerApi.getInvestigationName().subscribe({
      next: (value) => { this.patientInvestigationController.investigationName = value; if (value != null) { this.form.patchValue({ investigationName: value }); } },
      error: (error: unknown) => { console.error('patientInvestigationController.investigationName', error); },
    });
    this.patientInvestigationControllerApi.getSampleId().subscribe({
      next: (value) => { this.patientInvestigationController.sampleId = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.sampleId */ },
      error: (error: unknown) => { console.error('patientInvestigationController.sampleId', error); },
    });
    this.patientInvestigationControllerApi.getPatientName().subscribe({
      next: (value) => { this.patientInvestigationController.patientName = value; if (value != null) { this.form.patchValue({ patientName: value }); } },
      error: (error: unknown) => { console.error('patientInvestigationController.patientName', error); },
    });
    this.patientInvestigationControllerApi.getPriority().subscribe({
      next: (value) => { this.patientInvestigationController.priority = value;  },
      error: (error: unknown) => { console.error('patientInvestigationController.priority', error); },
    });
    this.inwardLaboratoryControllerApi.getInwardTypeDepartments().subscribe({
      next: (value) => { this.inwardLaboratoryController.inwardTypeDepartments = value;  },
      error: (error: unknown) => { console.error('inwardLaboratoryController.inwardTypeDepartments', error); },
    });
    this.patientInvestigationControllerApi.getSampleRejectionComment().subscribe({
      next: (value) => { this.patientInvestigationController.sampleRejectionComment = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.sampleRejectionComment */ },
      error: (error: unknown) => { console.error('patientInvestigationController.sampleRejectionComment', error); },
    });
    this.patientInvestigationControllerApi.getRequestReCollected().subscribe({
      next: (value) => { this.patientInvestigationController.requestReCollected = value;  },
      error: (error: unknown) => { console.error('patientInvestigationController.requestReCollected', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.patientInvestigationStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses items', error); },
    });
    this.enumControllerApi.getPriorities$1().subscribe({
      next: (value) => { this.prioritiesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.priorities~1 items', error); },
    });
    this.inwardLaboratoryControllerApi.getInwardTypeDepartments().subscribe({
      next: (value) => { this.inwardTypeDepartmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('inwardLaboratoryController.inwardTypeDepartments items', error); },
    });
  }

  protected navigatetoNursingWorkBench(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.nursingWorkBenchControllerApi.navigatetoNursingWorkBench().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-nurse-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatetoNursingWorkBench', error);
        this.submitting.set(false);
      },
    });
  }

  protected searchInwardLabBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { bhtNumber: this.form.getRawValue().bhtNumber, billNumber: this.form.getRawValue().billNumber } as unknown as InwardLaboratoryControllerSearchInwardLabBillsRequest;
    this.inwardLaboratoryControllerApi.searchInwardLabBills(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('searchInwardLabBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected searchPatientSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { bhtNumber: this.form.getRawValue().bhtNumber, billNumber: this.form.getRawValue().billNumber } as unknown as InwardLaboratoryControllerSearchPatientSamplesRequest;
    this.inwardLaboratoryControllerApi.searchPatientSamples(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('searchPatientSamples', error);
        this.submitting.set(false);
      },
    });
  }

  protected searchPatientReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { bhtNumber: this.form.getRawValue().bhtNumber, billNumber: this.form.getRawValue().billNumber } as unknown as InwardLaboratoryControllerSearchPatientReportsRequest;
    this.inwardLaboratoryControllerApi.searchPatientReports(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('searchPatientReports', error);
        this.submitting.set(false);
      },
    });
  }

  protected clearFilters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { bhtNumber: this.form.getRawValue().bhtNumber, billNumber: this.form.getRawValue().billNumber } as unknown as InwardLaboratoryControllerClearFiltersRequest;
    this.inwardLaboratoryControllerApi.clearFilters(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('clearFilters', error);
        this.submitting.set(false);
      },
    });
  }

  protected reGenerateSampleForRejectSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardLaboratoryControllerApi.reGenerateSampleForRejectSamples().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('reGenerateSampleForRejectSamples', error);
        this.submitting.set(false);
      },
    });
  }

  protected collectSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardLaboratoryControllerApi.collectSamples().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('collectSamples', error);
        this.submitting.set(false);
      },
    });
  }

  protected sendSamplesToLab(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardLaboratoryControllerApi.sendSamplesToLab().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('sendSamplesToLab', error);
        this.submitting.set(false);
      },
    });
  }

  protected rejectSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardLaboratoryControllerApi.rejectSamples().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('rejectSamples', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_sampleSearchStrategy_valueChange(): void {
    if (this.form.controls['sampleSearchStrategy'].invalid) {
      this.form.controls['sampleSearchStrategy'].markAsTouched();
      return;
    }
  }
}
