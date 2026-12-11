import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { LaboratoryManagementControllerApi } from '../api/laboratory-management-controller.api';
import { PatientInvestigationStatus } from '../api/models';

@Component({
  selector: 'app-dashboard-bills',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="searchLabBills()">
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
      <!-- TODO(ui_text): define_not_inserted:subcontent -->
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billNo" type="text" formControlName="billNo" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bhtNo" type="text" formControlName="bhtNo" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="patientName" type="text" formControlName="patientName" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="type" formControlName="type">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="OP">Out Patients (OP)</option>
        <option value="IP">In Patients (IP)</option>
        <option value="CC">Collecting Centre (CC)</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to type not reproduced: class -->
      <!-- TODO(widget): p:autoComplete bound to referringDoctor not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="patientInvestigationStatus" formControlName="patientInvestigationStatus">
        <option [ngValue]="null">Any</option>
        @for (item of patientInvestigationStatusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to patientInvestigationStatus not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="route" formControlName="route">
        <option [ngValue]="null">Any</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to route not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:autoComplete bound to collectionCenter not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to orderedInstitution not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="orderedDepartment" formControlName="orderedDepartment">
        <option [ngValue]="null">Any</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to orderedDepartment not reproduced: class -->
      <!-- TODO(widget): p:autoComplete bound to performingInstitution not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="performingDepartment" formControlName="performingDepartment">
        <option [ngValue]="null">Any</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to performingDepartment not reproduced: class -->
      <button type="submit" class="m-1 ui-button-success w-100" [disabled]="submitting()">Bills </button>
      <!-- TODO(widget): p:dataTable bound to laboratoryManagementController.bills not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= process=acOins update=gpOdept) bound to laboratoryManagementController.orderedInstitution: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=acPIns update=gpPDept) bound to laboratoryManagementController.performingInstitution: ajax_owner_not_emitted -->
    </form>
  `,
})
export class DashboardBillsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly patientInvestigationStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    billNo: [''],
    bhtNo: [''],
    patientName: [''],
    type: [''],
    patientInvestigationStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    route: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    orderedDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    performingDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { patientInvestigationStatuses: Record<string, string>[] } = { patientInvestigationStatuses: [] };

  protected laboratoryManagementController: { fromDate: string | null; toDate: string | null; billNo: string | null; bhtNo: string | null; patientName: string | null; type: string | null; patientInvestigationStatus: PatientInvestigationStatus | null } = { fromDate: null, toDate: null, billNo: null, bhtNo: null, patientName: null, type: null, patientInvestigationStatus: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly laboratoryManagementControllerApi: LaboratoryManagementControllerApi,
  ) {}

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
    this.laboratoryManagementControllerApi.getType().subscribe({
      next: (value) => { this.laboratoryManagementController.type = value; if (value != null) { this.form.patchValue({ type: value }); } },
      error: (error: unknown) => { console.error('laboratoryManagementController.type', error); },
    });
    this.laboratoryManagementControllerApi.getPatientInvestigationStatus().subscribe({
      next: (value) => { this.laboratoryManagementController.patientInvestigationStatus = value;  },
      error: (error: unknown) => { console.error('laboratoryManagementController.patientInvestigationStatus', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.enumController.patientInvestigationStatuses = value;  },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.patientInvestigationStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses items', error); },
    });
  }

  protected searchLabBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: laboratoryManagementController.searchLabBills
    // business logic not yet extracted for searchLabBills — see eir::uir's module docs
    console.warn("searchLabBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
