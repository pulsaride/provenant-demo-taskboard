import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-stock-history',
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
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.billItem.bill.deptId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.item.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.stockAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.historyType not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.fromDate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.department.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.hxYear not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.hxMonth not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.hxDate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.hxWeek not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.qty not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.billItem.qty not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.billItem.billItemFinanceDetails.quantity not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.freeQty not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.billItem.billItemFinanceDetails.freeQuantity not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.billItem.rate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.billItem.billItemFinanceDetails.lineGrossRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.billItem.netRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.billItem.billItemFinanceDetails.lineNetRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.purchaseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.purchaseRatePack not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.purchaseRateInUnit not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.retailRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.retailRatePack not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.retailRateInUnit not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.wholesaleRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.billItem.billItemFinanceDetails.totalCostRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.purchaseValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.retailValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.billItem.grossValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.billItem.billItemFinanceDetails.lineGrossTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.billItem.netValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.billItem.billItemFinanceDetails.lineNetTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.itemBatch.batchNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.itemBatch.dateOfExpire not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.itemBatch.dateOfManufacture not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.itemBatch.purcahseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.itemBatch.costRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.itemBatch.retailsaleRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.itemBatch.wholesaleRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.id not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.id not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.billItem.id not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.billItem.bill.id not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.item.id not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.stock.id not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.pbItem.stock.stockLocator not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to stockHistoryController.current.retiredAt not emitted: endpoint_not_available -->
    </form>
  `,
})
export class StockHistoryComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
