import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ReportControllerApi } from '../api/report-controller.api';
import { RoomCategoryControllerApi } from '../api/room-category-controller.api';
import { TimedItemCategoryControllerApi } from '../api/timed-item-category-controller.api';
import { TimedItemControllerApi } from '../api/timed-item-controller.api';
import { ReportControllerDurationServiceReportRowsView } from '../api/models';

@Component({
  selector: 'app-duration-service-report',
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
      <!-- TODO(widget): p:datePicker bound to serviceAddedFromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to invoiceFromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="item" formControlName="item">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): p:selectCheckboxMenu bound to admissionTypes not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="billedDepartment" formControlName="billedDepartment">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of itemsOptions2(); track $index) {
          <option [ngValue]="item">{{ item.name }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to billedDepartment not reproduced: autoWidth, filter, filterMatchMode, panelStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="serviceGroup" formControlName="serviceGroup">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of itemsOptions3(); track $index) {
          <option [ngValue]="item.name">{{ item.name }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to serviceGroup not reproduced: autoWidth, filter, filterMatchMode, panelStyleClass -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to serviceAddedToDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to invoiceToDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="serviceDepartment" formControlName="serviceDepartment">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of itemsOptions2(); track $index) {
          <option [ngValue]="item">{{ item.name }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to serviceDepartment not reproduced: autoWidth, filter, filterMatchMode, panelStyleClass -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to roomCategories not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="visitType" formControlName="visitType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="OP">OP</option>
        <option value="IP">IP</option>
      </select>
      <button type="button" class="ui-button-warning mx-1" (click)="createDurationServiceReport()" [disabled]="submitting()">Process</button>
      <button type="button" class="ui-button-danger mx-1" (click)="exportDurationServiceReportToPDF()" [disabled]="submitting()">PDF </button>
      <table>
        <thead>
          <tr>
            <th>BHT No</th>
            <th>MRN No</th>
            <th>Consultant Name</th>
            <th>Surgery Name</th>
            <th>Service Name</th>
            <th>Service Department</th>
            <th>Billed Department</th>
            <th>Service Group</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Duration</th>
            <th>Base Price</th>
            <th>Discount Amount</th>
            <th>Sponsor Discount</th>
            <th>Sponsor Net.</th>
            <th>Patient Amt</th>
            <th>Adjusted Amt</th>
            <th>Creator</th>
            <th>Checked By</th>
            <th>Checked At</th>
          </tr>
        </thead>
        <tbody>
          @for (c of pageOf(reportController.durationServiceReportRows, tablePage1(), tableSize1()); track $index) {
            <tr>
              <td>
                  {{ c.bhtNo }}
              </td>
              <td>
                  {{ c.mrnNo }}
              </td>
              <td>
                  <!-- TODO(ui_text): text_expression_not_carried -->
              </td>
              <td>
                  {{ c.surgeryName }}
              </td>
              <td>
                  {{ c.serviceName }}
              </td>
              <td>
                  {{ c.serviceDepartmentName }}
              </td>
              <td>
                  {{ c.creatingLocation }}
              </td>
              <td>
                  {{ c.serviceGroupName }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
              </td>
              <td>
                  {{ c.duration }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
              </td>
              <td>
                  {{ c.creatorName }}
              </td>
              <td>
                  {{ c.checkedByName }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <nav class="paginator">
        <span class="report">Showing  to  of {{ (reportController.durationServiceReportRows ?? []).length }}</span>
        <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(reportController.durationServiceReportRows, tableSize1()))"></button>
        <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(reportController.durationServiceReportRows, tableSize1()))"></button>
        @for (n of pageNumbers(reportController.durationServiceReportRows, tableSize1()); track n) {
          <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
        }
        <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(reportController.durationServiceReportRows, tableSize1()))"></button>
        <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(reportController.durationServiceReportRows, tableSize1()) - 1, pageCount(reportController.durationServiceReportRows, tableSize1()))"></button>
        <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="15">15</option>
          <option value="25">25</option>
          <option value="50">50</option>
          <option value="100">100</option>
          <option value="500">500</option>
          <option value="1000">1000</option>
        </select>
      </nav>
      <button type="button" routerLink="/duration-service-report-view">duration-service-report-view</button>
    </form>
  `,
})
export class DurationServiceReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Department>); not extracted yet
  protected readonly itemsOptions2 = signal<ReadonlyArray<{ name: string }>>([]);
  protected readonly itemsOptions3 = signal<ReadonlyArray<{ name: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    item: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billedDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    serviceGroup: [''],
    serviceDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    visitType: [''],
  });


  protected reportController: { fromDate: string | null; serviceAddedFromDate: string | null; invoiceFromDate: string | null; serviceGroup: string | null; toDate: string | null; serviceAddedToDate: string | null; invoiceToDate: string | null; visitType: string | null; durationServiceReportRows: ReportControllerDurationServiceReportRowsView[] } = { fromDate: null, serviceAddedFromDate: null, invoiceFromDate: null, serviceGroup: null, toDate: null, serviceAddedToDate: null, invoiceToDate: null, visitType: null, durationServiceReportRows: [] };

  protected roomCategoryController: { items: Record<string, string>[] } = { items: [] };

  protected timedItemCategoryController: { items: Record<string, string>[] } = { items: [] };

  protected timedItemController: { items: Record<string, string>[] } = { items: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(10);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportControllerApi: ReportControllerApi,
    private readonly roomCategoryControllerApi: RoomCategoryControllerApi,
    private readonly timedItemCategoryControllerApi: TimedItemCategoryControllerApi,
    private readonly timedItemControllerApi: TimedItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportController.fromDate = value; /* TODO(read): scalar_control_not_proven: reportController.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.fromDate', error); },
    });
    this.reportControllerApi.getServiceAddedFromDate().subscribe({
      next: (value) => { this.reportController.serviceAddedFromDate = value; /* TODO(read): scalar_control_not_proven: reportController.serviceAddedFromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.serviceAddedFromDate', error); },
    });
    this.reportControllerApi.getInvoiceFromDate().subscribe({
      next: (value) => { this.reportController.invoiceFromDate = value; /* TODO(read): scalar_control_not_proven: reportController.invoiceFromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.invoiceFromDate', error); },
    });
    this.timedItemControllerApi.getItems().subscribe({
      next: (value) => { this.timedItemController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('timedItemController.items', error); },
    });
    this.reportControllerApi.getServiceGroup().subscribe({
      next: (value) => { this.reportController.serviceGroup = value; if (value != null) { this.form.patchValue({ serviceGroup: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.serviceGroup', error); },
    });
    this.timedItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.timedItemCategoryController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('timedItemCategoryController.items', error); },
    });
    this.reportControllerApi.getToDate().subscribe({
      next: (value) => { this.reportController.toDate = value; /* TODO(read): scalar_control_not_proven: reportController.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.toDate', error); },
    });
    this.reportControllerApi.getServiceAddedToDate().subscribe({
      next: (value) => { this.reportController.serviceAddedToDate = value; /* TODO(read): scalar_control_not_proven: reportController.serviceAddedToDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.serviceAddedToDate', error); },
    });
    this.reportControllerApi.getInvoiceToDate().subscribe({
      next: (value) => { this.reportController.invoiceToDate = value; /* TODO(read): scalar_control_not_proven: reportController.invoiceToDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.invoiceToDate', error); },
    });
    this.roomCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.roomCategoryController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('roomCategoryController.items', error); },
    });
    this.reportControllerApi.getVisitType().subscribe({
      next: (value) => { this.reportController.visitType = value; if (value != null) { this.form.patchValue({ visitType: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.visitType', error); },
    });
    this.reportControllerApi.getDurationServiceReportRows().subscribe({
      next: (value) => { this.reportController.durationServiceReportRows = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.durationServiceReportRows', error); },
    });
    this.timedItemControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('timedItemController.items items', error); },
    });
    this.timedItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions3.set(value as unknown as ReadonlyArray<{ name: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('timedItemCategoryController.items items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('item', this.itemsOptions(), (item) => item.value);
    this.defaultFirstOption('serviceGroup', this.itemsOptions3(), (item) => item.name);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected createDurationServiceReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.createDurationServiceReport
    // business logic not yet extracted for createDurationServiceReport — see eir::uir's module docs
    console.warn("createDurationServiceReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportDurationServiceReportToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.exportDurationServiceReportToPDF
    // business logic not yet extracted for exportDurationServiceReportToPDF — see eir::uir's module docs
    console.warn("exportDurationServiceReportToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
