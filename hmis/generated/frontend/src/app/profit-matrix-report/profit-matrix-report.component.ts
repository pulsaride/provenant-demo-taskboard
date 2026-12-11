import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ReportControllerApi } from '../api/report-controller.api';
import { RoomCategoryControllerApi } from '../api/room-category-controller.api';

@Component({
  selector: 'app-profit-matrix-report',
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to admissionTypes not emitted: widget_not_proven -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to roomCategories not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportType" formControlName="reportType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="detail">Detail</option>
        <option value="summery">Summary</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportType not reproduced: class, filter -->
      <!-- TODO(widget): p:autoComplete bound to invoiceNumber not emitted: widget_attributes_unsupported -->
      <!-- TODO(widget): p:autoComplete bound to patientEncounterDtoForBhtNo not emitted: entity_converter_not_proven:source_shape (converter) -->
      <!-- TODO(widget): p:autoComplete bound to patientEncounterDto not emitted: entity_converter_not_proven:source_shape (converter) -->
      <button type="button" (click)="createProfitMatrixReport()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="downloadDetailPdf()" [disabled]="submitting()">PDF</button>
      <button type="button" (click)="downloadSummaryPdf()" [disabled]="submitting()">PDF</button>
      <!-- TODO(widget): p:dataTable bound to reportController.profitMatrixSummaryRows not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to reportController.profitMatrixDetailRows not emitted: table_attributes_unsupported (column:headerText) -->
      <button type="button" routerLink="/profit-matrix-report-print">profit-matrix-report-print</button>
    </form>
  `,
})
export class ProfitMatrixReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    reportType: [''],
  });


  protected reportController: { fromDate: string | null; toDate: string | null; reportType: string | null; invoiceNumber: string | null; totalInvoiceAmount: number | null; totalProfitMargin: number | null; totalNetTotal: number | null } = { fromDate: null, toDate: null, reportType: null, invoiceNumber: null, totalInvoiceAmount: null, totalProfitMargin: null, totalNetTotal: null };

  protected roomCategoryController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportControllerApi: ReportControllerApi,
    private readonly roomCategoryControllerApi: RoomCategoryControllerApi,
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
    this.roomCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.roomCategoryController.items = value;  },
      error: (error: unknown) => { console.error('roomCategoryController.items', error); },
    });
    this.reportControllerApi.getReportType().subscribe({
      next: (value) => { this.reportController.reportType = value; if (value != null) { this.form.patchValue({ reportType: value }); } },
      error: (error: unknown) => { console.error('reportController.reportType', error); },
    });
    this.reportControllerApi.getInvoiceNumber().subscribe({
      next: (value) => { this.reportController.invoiceNumber = value; /* TODO(read): scalar_control_not_proven: reportController.invoiceNumber */ },
      error: (error: unknown) => { console.error('reportController.invoiceNumber', error); },
    });
    this.reportControllerApi.getTotalInvoiceAmount().subscribe({
      next: (value) => { this.reportController.totalInvoiceAmount = value;  },
      error: (error: unknown) => { console.error('reportController.totalInvoiceAmount', error); },
    });
    this.reportControllerApi.getTotalProfitMargin().subscribe({
      next: (value) => { this.reportController.totalProfitMargin = value;  },
      error: (error: unknown) => { console.error('reportController.totalProfitMargin', error); },
    });
    this.reportControllerApi.getTotalNetTotal().subscribe({
      next: (value) => { this.reportController.totalNetTotal = value;  },
      error: (error: unknown) => { console.error('reportController.totalNetTotal', error); },
    });
  }

  protected createProfitMatrixReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.createProfitMatrixReport
    // business logic not yet extracted for createProfitMatrixReport — see eir::uir's module docs
    console.warn("createProfitMatrixReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadDetailPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.downloadDetailPdf
    // business logic not yet extracted for downloadDetailPdf — see eir::uir's module docs
    console.warn("downloadDetailPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadSummaryPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.downloadSummaryPdf
    // business logic not yet extracted for downloadSummaryPdf — see eir::uir's module docs
    console.warn("downloadSummaryPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
