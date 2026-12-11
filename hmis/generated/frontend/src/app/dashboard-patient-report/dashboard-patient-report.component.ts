import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { LaboratoryManagementControllerApi } from '../api/laboratory-management-controller.api';
import { Priority } from '../api/models';

@Component({
  selector: 'app-dashboard-patient-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="searchPatientReportsDTO()">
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
      <label class="w-100">Status</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="filteringStatus" formControlName="filteringStatus">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="Processing">Processing</option>
        <option value="Pending">Pending</option>
        <option value="Approved">Approved</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to filteringStatus not reproduced: class -->
      <label class="w-100">Priority</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="priority" formControlName="priority">
        <option [ngValue]="null">Any</option>
        @for (item of prioritiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to priority not reproduced: class -->
      <button type="submit" [disabled]="submitting()">Search Report DTO</button>
      <!-- TODO(widget): p:dataTable bound to laboratoryManagementController.investigationDTO not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= process=acOInsR update=gpODeptR) bound to laboratoryManagementController.orderedInstitution: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=acPInsR update=gpPDeptR) bound to laboratoryManagementController.performingInstitution: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger mb-2 event=action oncomplete=PF(&#39;dlg&#39;).show() process=&#64;this update=dlg) bound to offset:27952: ajax_owner_not_emitted -->
    </form>
  `,
})
export class DashboardPatientReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly prioritiesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    billNo: [''],
    bhtNo: [''],
    patientName: [''],
    investigationName: [''],
    type: [''],
    sampleId: [''],
    route: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    orderedDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    performingDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    filteringStatus: [''],
    priority: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected laboratoryManagementController: { fromDate: string | null; toDate: string | null; billNo: string | null; bhtNo: string | null; patientName: string | null; investigationName: string | null; type: string | null; sampleId: string | null; filteringStatus: string | null; priority: Priority | null; comment: string | null } = { fromDate: null, toDate: null, billNo: null, bhtNo: null, patientName: null, investigationName: null, type: null, sampleId: null, filteringStatus: null, priority: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly laboratoryManagementControllerApi: LaboratoryManagementControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToEditReport(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/lab/dashboard/patient_report.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToManageInvestigation(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/lab/dashboard/patient_report.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToPrintReport(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/lab/dashboard/patient_report.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.laboratoryManagementControllerApi.getFromDate().subscribe({
      next: (value) => { this.laboratoryManagementController.fromDate = value; /* TODO(read): scalar_control_not_proven: laboratoryManagementController.fromDate */ },
      error: (error: unknown) => { console.error('laboratoryManagementController.fromDate', error); },
    });
    this.laboratoryManagementControllerApi.getToDate().subscribe({
      next: (value) => { this.laboratoryManagementController.toDate = value; /* TODO(read): scalar_control_not_proven: laboratoryManagementController.toDate */ },
      error: (error: unknown) => { console.error('laboratoryManagementController.toDate', error); },
    });
    this.laboratoryManagementControllerApi.getBillNo().subscribe({
      next: (value) => { this.laboratoryManagementController.billNo = value; if (value != null) { this.form.patchValue({ billNo: value }); } },
      error: (error: unknown) => { console.error('laboratoryManagementController.billNo', error); },
    });
    this.laboratoryManagementControllerApi.getBhtNo().subscribe({
      next: (value) => { this.laboratoryManagementController.bhtNo = value; if (value != null) { this.form.patchValue({ bhtNo: value }); } },
      error: (error: unknown) => { console.error('laboratoryManagementController.bhtNo', error); },
    });
    this.laboratoryManagementControllerApi.getPatientName().subscribe({
      next: (value) => { this.laboratoryManagementController.patientName = value; if (value != null) { this.form.patchValue({ patientName: value }); } },
      error: (error: unknown) => { console.error('laboratoryManagementController.patientName', error); },
    });
    this.laboratoryManagementControllerApi.getInvestigationName().subscribe({
      next: (value) => { this.laboratoryManagementController.investigationName = value; if (value != null) { this.form.patchValue({ investigationName: value }); } },
      error: (error: unknown) => { console.error('laboratoryManagementController.investigationName', error); },
    });
    this.laboratoryManagementControllerApi.getType().subscribe({
      next: (value) => { this.laboratoryManagementController.type = value; if (value != null) { this.form.patchValue({ type: value }); } },
      error: (error: unknown) => { console.error('laboratoryManagementController.type', error); },
    });
    this.laboratoryManagementControllerApi.getSampleId().subscribe({
      next: (value) => { this.laboratoryManagementController.sampleId = value; if (value != null) { this.form.patchValue({ sampleId: value }); } },
      error: (error: unknown) => { console.error('laboratoryManagementController.sampleId', error); },
    });
    this.laboratoryManagementControllerApi.getFilteringStatus().subscribe({
      next: (value) => { this.laboratoryManagementController.filteringStatus = value; if (value != null) { this.form.patchValue({ filteringStatus: value }); } },
      error: (error: unknown) => { console.error('laboratoryManagementController.filteringStatus', error); },
    });
    this.laboratoryManagementControllerApi.getPriority().subscribe({
      next: (value) => { this.laboratoryManagementController.priority = value;  },
      error: (error: unknown) => { console.error('laboratoryManagementController.priority', error); },
    });
    this.laboratoryManagementControllerApi.getComment().subscribe({
      next: (value) => { this.laboratoryManagementController.comment = value; /* TODO(read): scalar_control_not_proven: laboratoryManagementController.comment */ },
      error: (error: unknown) => { console.error('laboratoryManagementController.comment', error); },
    });
    this.enumControllerApi.getPriorities$1().subscribe({
      next: (value) => { this.prioritiesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.priorities~1 items', error); },
    });
  }

  protected searchPatientReportsDTO(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: laboratoryManagementController.searchPatientReportsDTO
    // business logic not yet extracted for searchPatientReportsDTO — see eir::uir's module docs
    console.warn("searchPatientReportsDTO: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
