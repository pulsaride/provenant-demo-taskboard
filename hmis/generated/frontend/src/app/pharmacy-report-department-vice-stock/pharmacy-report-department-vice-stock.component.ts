import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ReportsStockApi } from '../api/reports-stock.api';
import { ReportsStockPrepareForPrintRequest } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-department-vice-stock',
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
      <label class="mb-0">&#160;</label>
      <button type="button" (click)="fillDepartmentViceStockDtos()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="prepareForPrint()" [disabled]="submitting()">Print</button>
      <!-- TODO(widget): p:dataTable bound to reportsStock.departmentViceStockDtos not emitted: table_attributes_unsupported (column:headerText, column:sortBy, paginator) -->
      <!-- TODO(p:commandButton event=action oncomplete=&#36;(&#39;#frm&#92;&#92;:print&#39;).click() update=:frm:tbl) bound to reportsStock.prepareForPrint: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=click listener=#&#123;reportsStock.prepareForView()&#125; update=:frm:tbl) bound to offset:3252: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyReportDepartmentViceStockComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportsStock: { totalDepartmentViceStockQuantity: number | null; totalDepartmentViceStockPurchaseValue: number | null; totalDepartmentViceStockRetailValue: number | null; totalDepartmentViceStockCostValue: number | null } = { totalDepartmentViceStockQuantity: null, totalDepartmentViceStockPurchaseValue: null, totalDepartmentViceStockRetailValue: null, totalDepartmentViceStockCostValue: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportsStockApi: ReportsStockApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportsStockApi.getTotalDepartmentViceStockQuantity().subscribe({
      next: (value) => { this.reportsStock.totalDepartmentViceStockQuantity = value;  },
      error: (error: unknown) => { console.error('reportsStock.totalDepartmentViceStockQuantity', error); },
    });
    this.reportsStockApi.getTotalDepartmentViceStockPurchaseValue().subscribe({
      next: (value) => { this.reportsStock.totalDepartmentViceStockPurchaseValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.totalDepartmentViceStockPurchaseValue', error); },
    });
    this.reportsStockApi.getTotalDepartmentViceStockRetailValue().subscribe({
      next: (value) => { this.reportsStock.totalDepartmentViceStockRetailValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.totalDepartmentViceStockRetailValue', error); },
    });
    this.reportsStockApi.getTotalDepartmentViceStockCostValue().subscribe({
      next: (value) => { this.reportsStock.totalDepartmentViceStockCostValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.totalDepartmentViceStockCostValue', error); },
    });
  }

  protected fillDepartmentViceStockDtos(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsStockApi.fillDepartmentViceStockDtos().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillDepartmentViceStockDtos', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareForPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: reportsStock.prepareForPrint
    // business logic not yet extracted for prepareForPrint — see eir::uir's module docs
    console.warn("prepareForPrint: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
