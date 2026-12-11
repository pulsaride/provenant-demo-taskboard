import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ReportControllerApi } from '../api/report-controller.api';

@Component({
  selector: 'app-referring-doctor-wise-revenue',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportType" formControlName="reportType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="Detail">Detail Report</option>
        <option value="Summary">Summary Report</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportType not reproduced: class, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter, filterMatchMode -->
      <!-- TODO(widget): p:autoComplete bound to department not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(widget): p:autoComplete bound to category not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="type" formControlName="type">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="OP">Out Patients (OP)</option>
        <option value="IP">In Patients (IP)</option>
        <option value="CC">Collecting Centre (CC)</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to type not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="speciality" formControlName="speciality">
        <option [ngValue]="null">All</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to speciality not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="doctor" formControlName="doctor">
        <option [ngValue]="null">All</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to doctor not reproduced: filter, filterMatchMode -->
      <!-- TODO(widget): p:autoComplete bound to doctor not emitted: entity_converter_not_proven:source_shape (scrollHeight) -->
      <!-- TODO(widget): p:autoComplete bound to collectingCentre not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="toInstitution" formControlName="toInstitution">
        <option [ngValue]="null">All</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="toDepartment" formControlName="toDepartment">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: class, filter, filterMatchMode -->
      <button type="button" (click)="createReferringDoctorWiseRevenueReport()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="exportReferringDoctorWiseRevenueDetailPDF()" [disabled]="submitting()">PDF</button>
      <button type="button" (click)="referringDoctorWiseRevenueSummaryReportPDF()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): p:dataTable bound to reportController.testWiseCounts not emitted: table_attributes_unsupported (column:class, column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to reportController.billItems not emitted: table_attributes_unsupported (column:rendered) -->
      <button type="button" routerLink="/referring-doctor-wise-revenue-detailed-view">referring-doctor-wise-revenue-detailed-view</button>
      <button type="button" routerLink="/referring-doctor-wise-revenue-summary-view">referring-doctor-wise-revenue-summary-view</button>
      <!-- TODO(p:ajax event= process=&#64;this update=creditCom ccCom pnlaa toDep toDept toIns toInst) bound to reportType: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=cmbDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=gpItem) bound to categoryController.completeCategory: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=creditCom ccCom pnlaa toDep toDept toIns toInst) bound to type: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=consultant pnlaa) bound to speciality: ajax_event_unsupported:itemSelect -->
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to reportController.collectingCentre: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=toDept) bound to toInstitution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ReferringDoctorWiseRevenueComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    reportType: ['', [Validators.required]],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    type: [''],
    speciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    doctor: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected reportController: { fromDate: string | null; toDate: string | null; reportType: string | null; type: string | null; totalCount: number | null; totalHosFee: number | null; totalCCFee: number | null; totalDiscount: number | null; totalProFee: number | null; totalNetTotal: number | null; ccFeeTotal: number | null; hospitalFeeTotal: number | null; staffFeeTotal: number | null; discountTotal: number | null; netTotal: number | null } = { fromDate: null, toDate: null, reportType: null, type: null, totalCount: null, totalHosFee: null, totalCCFee: null, totalDiscount: null, totalProFee: null, totalNetTotal: null, ccFeeTotal: null, hospitalFeeTotal: null, staffFeeTotal: null, discountTotal: null, netTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportController.fromDate = value; /* TODO(read): scalar_control_not_proven: reportController.fromDate */ },
      error: (error: unknown) => { console.error('reportController.fromDate', error); },
    });
    this.reportControllerApi.getToDate().subscribe({
      next: (value) => { this.reportController.toDate = value; /* TODO(read): scalar_control_not_proven: reportController.toDate */ },
      error: (error: unknown) => { console.error('reportController.toDate', error); },
    });
    this.reportControllerApi.getReportType().subscribe({
      next: (value) => { this.reportController.reportType = value; if (value != null) { this.form.patchValue({ reportType: value }); } },
      error: (error: unknown) => { console.error('reportController.reportType', error); },
    });
    this.reportControllerApi.getType().subscribe({
      next: (value) => { this.reportController.type = value; if (value != null) { this.form.patchValue({ type: value }); } },
      error: (error: unknown) => { console.error('reportController.type', error); },
    });
    this.reportControllerApi.getTotalCount().subscribe({
      next: (value) => { this.reportController.totalCount = value;  },
      error: (error: unknown) => { console.error('reportController.totalCount', error); },
    });
    this.reportControllerApi.getTotalHosFee().subscribe({
      next: (value) => { this.reportController.totalHosFee = value;  },
      error: (error: unknown) => { console.error('reportController.totalHosFee', error); },
    });
    this.reportControllerApi.getTotalCCFee().subscribe({
      next: (value) => { this.reportController.totalCCFee = value;  },
      error: (error: unknown) => { console.error('reportController.totalCCFee', error); },
    });
    this.reportControllerApi.getTotalDiscount().subscribe({
      next: (value) => { this.reportController.totalDiscount = value;  },
      error: (error: unknown) => { console.error('reportController.totalDiscount', error); },
    });
    this.reportControllerApi.getTotalProFee().subscribe({
      next: (value) => { this.reportController.totalProFee = value;  },
      error: (error: unknown) => { console.error('reportController.totalProFee', error); },
    });
    this.reportControllerApi.getTotalNetTotal().subscribe({
      next: (value) => { this.reportController.totalNetTotal = value;  },
      error: (error: unknown) => { console.error('reportController.totalNetTotal', error); },
    });
    this.reportControllerApi.getCcFeeTotal().subscribe({
      next: (value) => { this.reportController.ccFeeTotal = value;  },
      error: (error: unknown) => { console.error('reportController.ccFeeTotal', error); },
    });
    this.reportControllerApi.getHospitalFeeTotal().subscribe({
      next: (value) => { this.reportController.hospitalFeeTotal = value;  },
      error: (error: unknown) => { console.error('reportController.hospitalFeeTotal', error); },
    });
    this.reportControllerApi.getStaffFeeTotal().subscribe({
      next: (value) => { this.reportController.staffFeeTotal = value;  },
      error: (error: unknown) => { console.error('reportController.staffFeeTotal', error); },
    });
    this.reportControllerApi.getDiscountTotal().subscribe({
      next: (value) => { this.reportController.discountTotal = value;  },
      error: (error: unknown) => { console.error('reportController.discountTotal', error); },
    });
    this.reportControllerApi.getNetTotal().subscribe({
      next: (value) => { this.reportController.netTotal = value;  },
      error: (error: unknown) => { console.error('reportController.netTotal', error); },
    });
  }

  protected createReferringDoctorWiseRevenueReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.createReferringDoctorWiseRevenueReport
    // business logic not yet extracted for createReferringDoctorWiseRevenueReport — see eir::uir's module docs
    console.warn("createReferringDoctorWiseRevenueReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportReferringDoctorWiseRevenueDetailPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.exportReferringDoctorWiseRevenueDetailPDF
    // business logic not yet extracted for exportReferringDoctorWiseRevenueDetailPDF — see eir::uir's module docs
    console.warn("exportReferringDoctorWiseRevenueDetailPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected referringDoctorWiseRevenueSummaryReportPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.referringDoctorWiseRevenueSummaryReportPDF
    // business logic not yet extracted for referringDoctorWiseRevenueSummaryReportPDF — see eir::uir's module docs
    console.warn("referringDoctorWiseRevenueSummaryReportPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
