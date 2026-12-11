import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { SurgeryCostReportControllerApi } from '../api/surgery-cost-report-controller.api';
import { TheatreOccupancyStatus } from '../api/models';

@Component({
  selector: 'app-surgery-cost-estimation',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(widget): p:autoComplete bound to selectedPatient not emitted: entity_converter_not_proven:source_shape (converter, maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to selectedAdmitDoctor not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to selectedSurgeon not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to selectedAssistantSurgeon not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="selectedSurgeryStatus" formControlName="selectedSurgeryStatus">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: enum_options_not_proven:item_label_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to selectedSurgeryStatus not reproduced: filter -->
      <!-- TODO(widget): p:autoComplete bound to surgeryType not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to selectedOtRoom not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to surgeryItem not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="surgeryCostEstimationReportType" formControlName="surgeryCostEstimationReportType">
        <option value="">Select Report Type </option>
        <option value="detail">Detail</option>
        <option value="bySurgeon">Summary By Surgeon</option>
        <option value="bySurgeryType">Summary By Surgery Type</option>
        <option value="bySurgeonAndService">Summary By Surgeon and Service</option>
        <option value="byOtRoom">Summary By OT Room</option>
      </select>
      <button type="button" (click)="processSurgeryCostEstimationReport()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="downloadSurgeryCostEstimationExcel()" [disabled]="submitting()">Download </button>
      <button type="button" (click)="downloadSurgeryCostEstimationPdf()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): p:chart bound to surgeryCostBarChartModel not emitted: widget_not_proven -->
      <!-- TODO(widget): p:dataTable bound to surgeryCostReportController.surgeryCostEstimationList not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to surgeryCostReportController.surgeryCostEstimationList not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to surgeryCostReportController.surgeryCostSummaryList not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to surgeryCostReportController.surgeryCostSummaryList not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to surgeryCostReportController.surgeryCostSummaryList not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to surgeryCostReportController.surgeryCostSummaryList not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to surgeryCostReportController.surgeryCostSummaryList not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to surgeryCostReportController.surgeryCostSummaryList not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to surgeryCostReportController.surgeryCostSummaryList not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to surgeryCostReportController.surgeryCostSummaryList not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= process=phmIns update=phmDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=phmSite update=phmDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class SurgeryCostEstimationComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    selectedSurgeryStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    surgeryCostEstimationReportType: [''],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected surgeryCostReportController: { fromDate: string | null; toDate: string | null; selectedSurgeryStatus: TheatreOccupancyStatus | null; theatreOccupancyStatusValues: TheatreOccupancyStatus[]; surgeryCostEstimationReportType: string | null; surgeryCostBarChartModel: string | null } = { fromDate: null, toDate: null, selectedSurgeryStatus: null, theatreOccupancyStatusValues: [], surgeryCostEstimationReportType: null, surgeryCostBarChartModel: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly surgeryCostReportControllerApi: SurgeryCostReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.surgeryCostReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.surgeryCostReportController.fromDate = value; /* TODO(read): scalar_control_not_proven: surgeryCostReportController.fromDate */ },
      error: (error: unknown) => { console.error('surgeryCostReportController.fromDate', error); },
    });
    this.surgeryCostReportControllerApi.getToDate().subscribe({
      next: (value) => { this.surgeryCostReportController.toDate = value; /* TODO(read): scalar_control_not_proven: surgeryCostReportController.toDate */ },
      error: (error: unknown) => { console.error('surgeryCostReportController.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.surgeryCostReportControllerApi.getSelectedSurgeryStatus().subscribe({
      next: (value) => { this.surgeryCostReportController.selectedSurgeryStatus = value;  },
      error: (error: unknown) => { console.error('surgeryCostReportController.selectedSurgeryStatus', error); },
    });
    this.surgeryCostReportControllerApi.getTheatreOccupancyStatusValues().subscribe({
      next: (value) => { this.surgeryCostReportController.theatreOccupancyStatusValues = value;  },
      error: (error: unknown) => { console.error('surgeryCostReportController.theatreOccupancyStatusValues', error); },
    });
    this.surgeryCostReportControllerApi.getSurgeryCostEstimationReportType().subscribe({
      next: (value) => { this.surgeryCostReportController.surgeryCostEstimationReportType = value; if (value != null) { this.form.patchValue({ surgeryCostEstimationReportType: value }); } },
      error: (error: unknown) => { console.error('surgeryCostReportController.surgeryCostEstimationReportType', error); },
    });
    this.surgeryCostReportControllerApi.getSurgeryCostBarChartModel().subscribe({
      next: (value) => { this.surgeryCostReportController.surgeryCostBarChartModel = value;  },
      error: (error: unknown) => { console.error('surgeryCostReportController.surgeryCostBarChartModel', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  protected processSurgeryCostEstimationReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: surgeryCostReportController.processSurgeryCostEstimationReport
    // business logic not yet extracted for processSurgeryCostEstimationReport — see eir::uir's module docs
    console.warn("processSurgeryCostEstimationReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadSurgeryCostEstimationExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: surgeryCostReportController.downloadSurgeryCostEstimationExcel
    // business logic not yet extracted for downloadSurgeryCostEstimationExcel — see eir::uir's module docs
    console.warn("downloadSurgeryCostEstimationExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadSurgeryCostEstimationPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: surgeryCostReportController.downloadSurgeryCostEstimationPdf
    // business logic not yet extracted for downloadSurgeryCostEstimationPdf — see eir::uir's module docs
    console.warn("downloadSurgeryCostEstimationPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
