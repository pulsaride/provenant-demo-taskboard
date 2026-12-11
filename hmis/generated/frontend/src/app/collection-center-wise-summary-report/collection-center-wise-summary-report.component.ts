import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ReportControllerApi } from '../api/report-controller.api';

@Component({
  selector: 'app-collection-center-wise-summary-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): template_not_carried:template_not_captured -->
      <!-- TODO(ui_text): define_without_template -->
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, maxdate, showButtonBar, showTime, timeInput) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showButtonBar, showTime, timeInput) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="route" formControlName="route">
        <option [ngValue]="null">All</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to route not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:autoComplete bound to collectingCentre not emitted: widget_attributes_unsupported (maxResults) -->
      <button type="button" (click)="ccSummaryReportByBill()" [disabled]="submitting()">Process by Bill</button>
      <button type="button" (click)="ccSummaryReportByItem()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="exportCollectionCenterWiseSummaryReportToPDF()" [disabled]="submitting()">PDF </button>
      <!-- TODO(widget): p:dataTable bound to reportController.bundle.reportTemplateRows not emitted: table_attributes_unsupported (column:sortBy) -->
      <button type="button" routerLink="/collection-center-wise-summary-report-view">collection-center-wise-summary-report-view</button>
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to reportController.collectingCentre: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CollectionCenterWiseSummaryReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    route: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected reportController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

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
  }

  protected ccSummaryReportByBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.ccSummaryReportByBill
    // business logic not yet extracted for ccSummaryReportByBill — see eir::uir's module docs
    console.warn("ccSummaryReportByBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ccSummaryReportByItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.ccSummaryReportByItem
    // business logic not yet extracted for ccSummaryReportByItem — see eir::uir's module docs
    console.warn("ccSummaryReportByItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportCollectionCenterWiseSummaryReportToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.exportCollectionCenterWiseSummaryReportToPDF
    // business logic not yet extracted for exportCollectionCenterWiseSummaryReportToPDF — see eir::uir's module docs
    console.warn("exportCollectionCenterWiseSummaryReportToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
