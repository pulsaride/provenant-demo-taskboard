import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SupplierPaymentControllerApi } from '../api/supplier-payment-controller.api';
import { SupplierPaymentControllerCurrentSummeryBillItemsView } from '../api/models';

@Component({
  selector: 'app-view-purchase-bill',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <!-- TODO(widget): output bound to supplierPaymentController.current.cancelledBill.createdAt not emitted: endpoint_not_available -->
      <label class="text-danger font-weight-bold">Cancellation Bill No</label>
      <span>{{ displayValues.deptId }}</span>
      <label class="text-danger font-weight-bold">Cancellation Payment Type</label>
      <span>{{ displayValues.label }}</span>
      <!-- TODO(widget): output bound to supplierPaymentController.current.cancelledBill.creater.webUserPerson.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.currentSummaryPurchaseTotalValue }}</span>
      <span>{{ displayValues.currentSummaryPurchaseReturnTotalValue }}</span>
      <span>{{ displayValues.currentSummaryPurchaseNetTotalValue }}</span>
      <span>{{ displayValues.currentTotalPaymentSettledValue }}</span>
      <span>{{ displayValues.currentTotalPaymentToSettleValue }}</span>
      <!-- TODO(widget): p:dataTable bound to supplierPaymentController.currentSummeryBillItems not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): output bound to supplierPaymentController.current.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to supplierPaymentController.current.billTypeAtomic not emitted: endpoint_not_available -->
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.label }}</span>
      <!-- TODO(widget): output bound to supplierPaymentController.current.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to supplierPaymentController.current.department.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to supplierPaymentController.current.fromInstitution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to supplierPaymentController.current.creater.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to supplierPaymentController.current.total not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to supplierPaymentController.current.discount not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to supplierPaymentController.current.tax not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to supplierPaymentController.current.netTotal not emitted: endpoint_not_available -->
      <span>{{ displayValues.currentSummaryPurchaseTotalValue }}</span>
      <span>{{ displayValues.currentSummaryPurchaseReturnTotalValue }}</span>
      <span>{{ displayValues.currentSummaryPurchaseNetTotalValue }}</span>
      <span>{{ displayValues.currentTotalPaymentSettledValue }}</span>
      <span>{{ displayValues.currentTotalPaymentToSettleValue }}</span>
      <!-- TODO(widget): p:dataTable bound to supplierPaymentController.current.billItems not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): ui:repeat bound to supplierPaymentController.currentReturnBills not emitted: endpoint_not_available -->
    </form>
  `,
})
export class ViewPurchaseBillComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; label: string; currentSummaryPurchaseTotalValue: number; currentSummaryPurchaseReturnTotalValue: number; currentSummaryPurchaseNetTotalValue: number; currentTotalPaymentSettledValue: number; currentTotalPaymentToSettleValue: number } = { deptId: '', label: '', currentSummaryPurchaseTotalValue: 0, currentSummaryPurchaseReturnTotalValue: 0, currentSummaryPurchaseNetTotalValue: 0, currentTotalPaymentSettledValue: 0, currentTotalPaymentToSettleValue: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected supplierPaymentController: { currentSummaryPurchaseTotalValue: number | null; currentSummaryPurchaseReturnTotalValue: number | null; currentSummaryPurchaseNetTotalValue: number | null; currentTotalPaymentSettledValue: number | null; currentTotalPaymentToSettleValue: number | null; currentSummeryBillItems: SupplierPaymentControllerCurrentSummeryBillItemsView[] } = { currentSummaryPurchaseTotalValue: null, currentSummaryPurchaseReturnTotalValue: null, currentSummaryPurchaseNetTotalValue: null, currentTotalPaymentSettledValue: null, currentTotalPaymentToSettleValue: null, currentSummeryBillItems: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly supplierPaymentControllerApi: SupplierPaymentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.supplierPaymentControllerApi.getCurrentSummaryPurchaseTotalValue().subscribe({
      next: (value) => { this.supplierPaymentController.currentSummaryPurchaseTotalValue = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.currentSummaryPurchaseTotalValue', error); },
    });
    this.supplierPaymentControllerApi.getCurrentSummaryPurchaseReturnTotalValue().subscribe({
      next: (value) => { this.supplierPaymentController.currentSummaryPurchaseReturnTotalValue = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.currentSummaryPurchaseReturnTotalValue', error); },
    });
    this.supplierPaymentControllerApi.getCurrentSummaryPurchaseNetTotalValue().subscribe({
      next: (value) => { this.supplierPaymentController.currentSummaryPurchaseNetTotalValue = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.currentSummaryPurchaseNetTotalValue', error); },
    });
    this.supplierPaymentControllerApi.getCurrentTotalPaymentSettledValue().subscribe({
      next: (value) => { this.supplierPaymentController.currentTotalPaymentSettledValue = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.currentTotalPaymentSettledValue', error); },
    });
    this.supplierPaymentControllerApi.getCurrentTotalPaymentToSettleValue().subscribe({
      next: (value) => { this.supplierPaymentController.currentTotalPaymentToSettleValue = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.currentTotalPaymentToSettleValue', error); },
    });
    this.supplierPaymentControllerApi.getCurrentSummeryBillItems().subscribe({
      next: (value) => { this.supplierPaymentController.currentSummeryBillItems = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.currentSummeryBillItems', error); },
    });
  }
}
