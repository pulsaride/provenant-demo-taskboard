import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PharmacyDailyStockDrillDownLevel2ControllerApi } from '../api/pharmacy-daily-stock-drill-down-level2-controller.api';
import { BillTypeAtomic, PharmacyDailyStockDrillDownLevel2ControllerBillsView, PharmacyDailyStockDrillDownLevel2ControllerDepartmentView, PharmacyDailyStockDrillDownLevel2ControllerInstitutionView, PharmacyDailyStockDrillDownLevel2ControllerSiteView, TransactionType } from '../api/models';

@Component({
  selector: 'app-daily-stock-values-drill-down-level2',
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
      <button type="button" (click)="downloadExcel()" [disabled]="submitting()">Download Excel</button>
      <button type="button" (click)="navigateToPrintPage()" [disabled]="submitting()">Print</button>
      <button type="button" class="ui-button-secondary" (click)="navigateBackToLevel1()" [disabled]="submitting()">Back to Level 1</button>
      <span>{{ displayValues.transactionType }}</span>
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel2Controller.billTypeAtomic.label not emitted: read_property_of_non_record -->
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <span>{{ pharmacyDailyStockDrillDownLevel2Controller.institution?.name }}</span>
      <span>{{ pharmacyDailyStockDrillDownLevel2Controller.site?.name }}</span>
      <span>{{ pharmacyDailyStockDrillDownLevel2Controller.department?.name }}</span>
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel2Controller.admissionType.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel2Controller.paymentScheme.name not emitted: endpoint_not_available -->
      @for (bill of pharmacyDailyStockDrillDownLevel2Controller.bills; track $index) {
        <tr>
          <td class="date-column"><!-- TODO(ui_text): cell_value_type_not_proven:Date --></td>
          <td class="atomic-column"> <!-- TODO(widget): output bound to bill.billTypeAtomic.label not emitted: read_property_of_non_record --> </td>
          <td class="text-end value-column"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
          <td class="text-end value-column"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
          <td class="text-end value-column"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
          <td class="text-end value-column"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
          <td class="text-end value-column"><!-- TODO(ui_text): cell_value_type_not_proven:BigDecimal --></td>
          <td class="text-end value-column"><!-- TODO(ui_text): cell_value_type_not_proven:BigDecimal --></td>
          <td class="text-end value-column"><!-- TODO(ui_text): cell_value_type_not_proven:BigDecimal --></td>
          <td class="view-column">
      <!-- TODO(widget): p:command bound to viewBill not emitted: row_command_not_carried:row_argument -->
            <span class="fa text-primary"></span>
          </td>
        </tr>
      }
      <span>{{ displayValues.totalGross }}</span>
      <span>{{ displayValues.totalDiscount }}</span>
      <span>{{ displayValues.totalServiceCharge }}</span>
      <span>{{ displayValues.totalNet }}</span>
      <span>{{ displayValues.totalRetail }}</span>
      <span>{{ displayValues.totalPurchase }}</span>
      <span>{{ displayValues.totalCost }}</span>
    </form>
  `,
})
export class DailyStockValuesDrillDownLevel2Component implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { transactionType: unknown; fromDate: string; toDate: string; totalGross: number; totalDiscount: number; totalServiceCharge: number; totalNet: number; totalRetail: number; totalPurchase: number; totalCost: number } = { transactionType: null, fromDate: '', toDate: '', totalGross: 0, totalDiscount: 0, totalServiceCharge: 0, totalNet: 0, totalRetail: 0, totalPurchase: 0, totalCost: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyDailyStockDrillDownLevel2Controller: { transactionType: TransactionType | null; billTypeAtomic: BillTypeAtomic | null; fromDate: string | null; toDate: string | null; institution: PharmacyDailyStockDrillDownLevel2ControllerInstitutionView | null; site: PharmacyDailyStockDrillDownLevel2ControllerSiteView | null; department: PharmacyDailyStockDrillDownLevel2ControllerDepartmentView | null; totalGross: number | null; totalDiscount: number | null; totalServiceCharge: number | null; totalNet: number | null; totalRetail: number | null; totalPurchase: number | null; totalCost: number | null; bills: PharmacyDailyStockDrillDownLevel2ControllerBillsView[] } = { transactionType: null, billTypeAtomic: null, fromDate: null, toDate: null, institution: null, site: null, department: null, totalGross: null, totalDiscount: null, totalServiceCharge: null, totalNet: null, totalRetail: null, totalPurchase: null, totalCost: null, bills: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly pharmacyDailyStockDrillDownLevel2ControllerApi: PharmacyDailyStockDrillDownLevel2ControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method viewBill(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/reports/summary_reports/daily_stock_values_drill_down_level2.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.getTransactionType().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel2Controller.transactionType = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel2Controller.transactionType', error); },
    });
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.getBillTypeAtomic().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel2Controller.billTypeAtomic = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel2Controller.billTypeAtomic', error); },
    });
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel2Controller.fromDate = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel2Controller.fromDate', error); },
    });
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel2Controller.toDate = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel2Controller.toDate', error); },
    });
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.getInstitution().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel2Controller.institution = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel2Controller.institution', error); },
    });
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.getSite().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel2Controller.site = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel2Controller.site', error); },
    });
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.getDepartment().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel2Controller.department = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel2Controller.department', error); },
    });
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.getTotalGross().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel2Controller.totalGross = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel2Controller.totalGross', error); },
    });
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.getTotalDiscount().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel2Controller.totalDiscount = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel2Controller.totalDiscount', error); },
    });
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.getTotalServiceCharge().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel2Controller.totalServiceCharge = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel2Controller.totalServiceCharge', error); },
    });
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.getTotalNet().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel2Controller.totalNet = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel2Controller.totalNet', error); },
    });
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.getTotalRetail().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel2Controller.totalRetail = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel2Controller.totalRetail', error); },
    });
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.getTotalPurchase().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel2Controller.totalPurchase = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel2Controller.totalPurchase', error); },
    });
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.getTotalCost().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel2Controller.totalCost = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel2Controller.totalCost', error); },
    });
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.getBills().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel2Controller.bills = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel2Controller.bills', error); },
    });
  }

  protected downloadExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.downloadExcel().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('downloadExcel', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPrintPage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/pharmacy/reports/summary_reports/daily_stock_values_drill_down_level2.xhtml)
    // TODO(nav): outcome "/pharmacy/reports/summary_reports/daily_stock_values_drill_down_level2_print?faces-redirect=true" -> /daily-stock-values-drill-down-level2-print; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/reports/summary_reports/daily_stock_values_drill_down_level2.xhtml)
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.navigateToPrintPage().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPrintPage', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateBackToLevel1(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.navigateBackToLevel1().subscribe({
      next: () => {
        void this.router.navigateByUrl('/daily-stock-values-drill-down-level1');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateBackToLevel1', error);
        this.submitting.set(false);
      },
    });
  }
}
