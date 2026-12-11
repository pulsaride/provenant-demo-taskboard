import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ReportsStockApi } from '../api/reports-stock.api';
import { ReportsTransferApi } from '../api/reports-transfer.api';
import { ReportsTransferListzView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-department-stock-overview',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="generateDepartmentStockOverviewReport()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (maxdate, showIcon, view) -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <span>{{ displayValues.startingPurchaseValue }}</span>
      <span>{{ displayValues.startingSaleValue }}</span>
      <span>{{ displayValues.purchaseValueAfterGrn }}</span>
      <span>{{ displayValues.saleValueAfterGrn }}</span>
      <span>{{ displayValues.totalGrnFreeQtyPurchaseValue }}</span>
      <span>{{ displayValues.totalGrnFreeQtyRetailValue }}</span>
      <span>{{ displayValues.purchaseValueAfterGrnReturnAndFreeQty }}</span>
      <span>{{ displayValues.saleValueAfterGrnReturnAndFreeQty }}</span>
      <!-- TODO(widget): output bound to reportsStock.department.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.purchaseValueAfterSale }}</span>
      <span>{{ displayValues.saleValueAfterSale }}</span>
      <!-- TODO(widget): output bound to reportsStock.department.name not emitted: endpoint_not_available -->
      @for (i of reportsTransfer.listz; track $index) {
        <tr>
          <td>{{ i.string }}</td>
          <td><!-- TODO(ui_text): text_expression_not_carried --></td>
          <td><!-- TODO(ui_text): text_expression_not_carried --></td>
          <td></td>
          <td></td>
        </tr>
      }
      <span>{{ displayValues.purchaseValueAfterDisbursement }}</span>
      <span>{{ displayValues.saleValueAfterDisbursement }}</span>
      <span>{{ displayValues.finalTotalPurchaseValue }}</span>
      <span>{{ displayValues.finalTotalSaleValue }}</span>
    </form>
  `,
})
export class PharmacyReportDepartmentStockOverviewComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { startingPurchaseValue: number; startingSaleValue: number; purchaseValueAfterGrn: number; saleValueAfterGrn: number; totalGrnFreeQtyPurchaseValue: number; totalGrnFreeQtyRetailValue: number; purchaseValueAfterGrnReturnAndFreeQty: number; saleValueAfterGrnReturnAndFreeQty: number; purchaseValueAfterSale: number; saleValueAfterSale: number; purchaseValueAfterDisbursement: number; saleValueAfterDisbursement: number; finalTotalPurchaseValue: number; finalTotalSaleValue: number } = { startingPurchaseValue: 0, startingSaleValue: 0, purchaseValueAfterGrn: 0, saleValueAfterGrn: 0, totalGrnFreeQtyPurchaseValue: 0, totalGrnFreeQtyRetailValue: 0, purchaseValueAfterGrnReturnAndFreeQty: 0, saleValueAfterGrnReturnAndFreeQty: 0, purchaseValueAfterSale: 0, saleValueAfterSale: 0, purchaseValueAfterDisbursement: 0, saleValueAfterDisbursement: 0, finalTotalPurchaseValue: 0, finalTotalSaleValue: 0 };
  protected readonly form = this.fb.nonNullable.group({
    department: [''],
  });


  protected reportsStock: { toDate: string | null; startingPurchaseValue: number | null; startingSaleValue: number | null; purchaseValueAfterGrn: number | null; saleValueAfterGrn: number | null; totalGrnFreeQtyPurchaseValue: number | null; totalGrnFreeQtyRetailValue: number | null; purchaseValueAfterGrnReturnAndFreeQty: number | null; saleValueAfterGrnReturnAndFreeQty: number | null; purchaseValueAfterSale: number | null; saleValueAfterSale: number | null; purchaseValueAfterDisbursement: number | null; saleValueAfterDisbursement: number | null; finalTotalPurchaseValue: number | null; finalTotalSaleValue: number | null } = { toDate: null, startingPurchaseValue: null, startingSaleValue: null, purchaseValueAfterGrn: null, saleValueAfterGrn: null, totalGrnFreeQtyPurchaseValue: null, totalGrnFreeQtyRetailValue: null, purchaseValueAfterGrnReturnAndFreeQty: null, saleValueAfterGrnReturnAndFreeQty: null, purchaseValueAfterSale: null, saleValueAfterSale: null, purchaseValueAfterDisbursement: null, saleValueAfterDisbursement: null, finalTotalPurchaseValue: null, finalTotalSaleValue: null };

  protected reportsTransfer: { listz: ReportsTransferListzView[] } = { listz: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly reportsStockApi: ReportsStockApi,
    private readonly reportsTransferApi: ReportsTransferApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportsStockApi.getToDate().subscribe({
      next: (value) => { this.reportsStock.toDate = value; /* TODO(read): scalar_control_not_proven: reportsStock.toDate */ },
      error: (error: unknown) => { console.error('reportsStock.toDate', error); },
    });
    this.reportsStockApi.getStartingPurchaseValue().subscribe({
      next: (value) => { this.reportsStock.startingPurchaseValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.startingPurchaseValue', error); },
    });
    this.reportsStockApi.getStartingSaleValue().subscribe({
      next: (value) => { this.reportsStock.startingSaleValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.startingSaleValue', error); },
    });
    this.reportsStockApi.getPurchaseValueAfterGrn().subscribe({
      next: (value) => { this.reportsStock.purchaseValueAfterGrn = value;  },
      error: (error: unknown) => { console.error('reportsStock.purchaseValueAfterGrn', error); },
    });
    this.reportsStockApi.getSaleValueAfterGrn().subscribe({
      next: (value) => { this.reportsStock.saleValueAfterGrn = value;  },
      error: (error: unknown) => { console.error('reportsStock.saleValueAfterGrn', error); },
    });
    this.reportsStockApi.getTotalGrnFreeQtyPurchaseValue().subscribe({
      next: (value) => { this.reportsStock.totalGrnFreeQtyPurchaseValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.totalGrnFreeQtyPurchaseValue', error); },
    });
    this.reportsStockApi.getTotalGrnFreeQtyRetailValue().subscribe({
      next: (value) => { this.reportsStock.totalGrnFreeQtyRetailValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.totalGrnFreeQtyRetailValue', error); },
    });
    this.reportsStockApi.getPurchaseValueAfterGrnReturnAndFreeQty().subscribe({
      next: (value) => { this.reportsStock.purchaseValueAfterGrnReturnAndFreeQty = value;  },
      error: (error: unknown) => { console.error('reportsStock.purchaseValueAfterGrnReturnAndFreeQty', error); },
    });
    this.reportsStockApi.getSaleValueAfterGrnReturnAndFreeQty().subscribe({
      next: (value) => { this.reportsStock.saleValueAfterGrnReturnAndFreeQty = value;  },
      error: (error: unknown) => { console.error('reportsStock.saleValueAfterGrnReturnAndFreeQty', error); },
    });
    this.reportsStockApi.getPurchaseValueAfterSale().subscribe({
      next: (value) => { this.reportsStock.purchaseValueAfterSale = value;  },
      error: (error: unknown) => { console.error('reportsStock.purchaseValueAfterSale', error); },
    });
    this.reportsStockApi.getSaleValueAfterSale().subscribe({
      next: (value) => { this.reportsStock.saleValueAfterSale = value;  },
      error: (error: unknown) => { console.error('reportsStock.saleValueAfterSale', error); },
    });
    this.reportsStockApi.getPurchaseValueAfterDisbursement().subscribe({
      next: (value) => { this.reportsStock.purchaseValueAfterDisbursement = value;  },
      error: (error: unknown) => { console.error('reportsStock.purchaseValueAfterDisbursement', error); },
    });
    this.reportsStockApi.getSaleValueAfterDisbursement().subscribe({
      next: (value) => { this.reportsStock.saleValueAfterDisbursement = value;  },
      error: (error: unknown) => { console.error('reportsStock.saleValueAfterDisbursement', error); },
    });
    this.reportsStockApi.getFinalTotalPurchaseValue().subscribe({
      next: (value) => { this.reportsStock.finalTotalPurchaseValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.finalTotalPurchaseValue', error); },
    });
    this.reportsStockApi.getFinalTotalSaleValue().subscribe({
      next: (value) => { this.reportsStock.finalTotalSaleValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.finalTotalSaleValue', error); },
    });
    this.reportsTransferApi.getListz().subscribe({
      next: (value) => { this.reportsTransfer.listz = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.listz', error); },
    });
  }

  protected generateDepartmentStockOverviewReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:toDate:widget_type_unproven: reportsStock.generateDepartmentStockOverviewReport
    // business logic not yet extracted for generateDepartmentStockOverviewReport — see eir::uir's module docs
    console.warn("generateDepartmentStockOverviewReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }
}
