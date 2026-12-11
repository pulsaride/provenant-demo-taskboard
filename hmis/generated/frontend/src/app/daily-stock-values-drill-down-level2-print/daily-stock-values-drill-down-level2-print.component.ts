import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PharmacyDailyStockDrillDownLevel2ControllerApi } from '../api/pharmacy-daily-stock-drill-down-level2-controller.api';
import { BillTypeAtomic, PharmacyDailyStockDrillDownLevel2ControllerBillsView, PharmacyDailyStockDrillDownLevel2ControllerDepartmentView, PharmacyDailyStockDrillDownLevel2ControllerInstitutionView, PharmacyDailyStockDrillDownLevel2ControllerSiteView, TransactionType } from '../api/models';

@Component({
  selector: 'app-daily-stock-values-drill-down-level2-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <span>{{ pharmacyDailyStockDrillDownLevel2Controller.institution?.name }}</span>
      <span>{{ pharmacyDailyStockDrillDownLevel2Controller.site?.name }}</span>
      <span>{{ pharmacyDailyStockDrillDownLevel2Controller.department?.name }}</span>
      <span>{{ displayValues.transactionType }}</span>
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel2Controller.billTypeAtomic.label not emitted: read_property_of_non_record -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel2Controller.admissionType.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel2Controller.paymentScheme.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <span>{{ pharmacyDailyStockDrillDownLevel2Controller.institution?.name }}</span>
      <span>{{ pharmacyDailyStockDrillDownLevel2Controller.site?.name }}</span>
      <span>{{ pharmacyDailyStockDrillDownLevel2Controller.department?.name }}</span>
      <span>{{ displayValues.transactionType }}</span>
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel2Controller.billTypeAtomic.label not emitted: read_property_of_non_record -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel2Controller.admissionType.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel2Controller.paymentScheme.name not emitted: endpoint_not_available -->
      @for (bill of pharmacyDailyStockDrillDownLevel2Controller.bills; track $index) {
        <tr>
          <td><!-- TODO(ui_text): cell_value_type_not_proven:Date --></td>
          <td><!-- TODO(widget): output bound to bill.billTypeAtomic.label not emitted: read_property_of_non_record --></td>
          <td class="text-end"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
          <td class="text-end"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
          <td class="text-end"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
          <td class="text-end"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
          <td class="text-end"><!-- TODO(ui_text): cell_value_type_not_proven:BigDecimal --></td>
          <td class="text-end"><!-- TODO(ui_text): cell_value_type_not_proven:BigDecimal --></td>
          <td class="text-end"><!-- TODO(ui_text): cell_value_type_not_proven:BigDecimal --></td>
        </tr>
      }
      <span>{{ displayValues.totalGross }}</span>
      <span>{{ displayValues.totalDiscount }}</span>
      <span>{{ displayValues.totalServiceCharge }}</span>
      <span>{{ displayValues.totalNet }}</span>
      <span>{{ displayValues.totalRetail }}</span>
      <span>{{ displayValues.totalPurchase }}</span>
      <span>{{ displayValues.totalCost }}</span>
      <a routerLink="/daily-stock-values-drill-down-level2">daily-stock-values-drill-down-level2</a>
      <!-- TODO(p:commandButton event=action onclick=window.print(); return false;) bound to offset:7753: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=window.print(); return false;) bound to offset:7753: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class DailyStockValuesDrillDownLevel2PrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; transactionType: unknown; totalGross: number; totalDiscount: number; totalServiceCharge: number; totalNet: number; totalRetail: number; totalPurchase: number; totalCost: number } = { fromDate: '', toDate: '', transactionType: null, totalGross: 0, totalDiscount: 0, totalServiceCharge: 0, totalNet: 0, totalRetail: 0, totalPurchase: 0, totalCost: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyDailyStockDrillDownLevel2Controller: { fromDate: string | null; toDate: string | null; institution: PharmacyDailyStockDrillDownLevel2ControllerInstitutionView | null; site: PharmacyDailyStockDrillDownLevel2ControllerSiteView | null; department: PharmacyDailyStockDrillDownLevel2ControllerDepartmentView | null; transactionType: TransactionType | null; billTypeAtomic: BillTypeAtomic | null; totalGross: number | null; totalDiscount: number | null; totalServiceCharge: number | null; totalNet: number | null; totalRetail: number | null; totalPurchase: number | null; totalCost: number | null; bills: PharmacyDailyStockDrillDownLevel2ControllerBillsView[] } = { fromDate: null, toDate: null, institution: null, site: null, department: null, transactionType: null, billTypeAtomic: null, totalGross: null, totalDiscount: null, totalServiceCharge: null, totalNet: null, totalRetail: null, totalPurchase: null, totalCost: null, bills: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacyDailyStockDrillDownLevel2ControllerApi: PharmacyDailyStockDrillDownLevel2ControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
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
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.getTransactionType().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel2Controller.transactionType = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel2Controller.transactionType', error); },
    });
    this.pharmacyDailyStockDrillDownLevel2ControllerApi.getBillTypeAtomic().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel2Controller.billTypeAtomic = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel2Controller.billTypeAtomic', error); },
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
}
