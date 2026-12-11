import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-requests-po',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <div>
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(widget): output bound to publicPurchaseOrderController.printDto.institutionName not emitted: endpoint_not_available -->
        <!-- TODO(widget): output bound to publicPurchaseOrderController.printDto.supplierName not emitted: endpoint_not_available -->
        <!-- TODO(widget): output bound to publicPurchaseOrderController.printDto.poNumber not emitted: endpoint_not_available -->
        <!-- TODO(widget): output bound to publicPurchaseOrderController.printDto.approvedAt not emitted: endpoint_not_available -->
        <!-- TODO(widget): output bound to publicPurchaseOrderController.printDto.paymentMethod not emitted: endpoint_not_available -->
        <!-- TODO(widget): output bound to publicPurchaseOrderController.printDto.creditDuration not emitted: endpoint_not_available -->
        <!-- TODO(widget): output bound to publicPurchaseOrderController.printDto.orderDepartmentName not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to publicPurchaseOrderController.printDto.items not emitted: endpoint_not_available -->
        <!-- TODO(widget): output bound to publicPurchaseOrderController.printDto.netTotal not emitted: endpoint_not_available -->
        <!-- TODO(widget): output bound to publicPurchaseOrderController.printDto.approveComments not emitted: endpoint_not_available -->
        <!-- TODO(widget): output bound to publicPurchaseOrderController.printDto.approvedByName not emitted: endpoint_not_available -->
      </div>
    </form>
  `,
})
export class RequestsPoComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
