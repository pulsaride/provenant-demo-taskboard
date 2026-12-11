import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';

@Component({
  selector: 'app-pharmacy-history',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillDetails()">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <span>{{ displayValues.name }}</span>
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
      <button type="submit" [disabled]="submitting()">View Detail</button>
      <!-- TODO(widget): ui:repeat bound to pharmacyController.batchDetailsDtos not emitted: endpoint_not_available -->
      <span>{{ displayValues.grantStock }}</span>
      <!-- TODO(widget): ui:repeat bound to pharmacyController.salesByBillType not emitted: endpoint_not_available -->
      <span>{{ displayValues.totalSalesByBillTypeQuantity }}</span>
      <!-- TODO(widget): ui:repeat bound to pharmacyController.departmentWiseSaleGroups not emitted: endpoint_not_available -->
      <span>{{ displayValues.totalDepartmentWiseSaleQuantity }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyController.institutionBhtIssue not emitted: table_attributes_unsupported (columnGroup, subTable) -->
      <!-- TODO(widget): ui:repeat bound to pharmacyController.departmentSaleIssueDtos not emitted: endpoint_not_available -->
      <span>{{ displayValues.grantDepartmentSaleIssueTotalQty }}</span>
      <!-- TODO(widget): ui:repeat bound to pharmacyController.wholeSaleByBillType not emitted: endpoint_not_available -->
      <span>{{ displayValues.totalWholeSaleByBillTypeQuantity }}</span>
      <!-- TODO(widget): ui:repeat bound to pharmacyController.transferIssuesByDepartment not emitted: endpoint_not_available -->
      <span>{{ displayValues.totalTransferIssuesByDepartmentQuantity }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyController.grnDtos not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.grnReturnDtos not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.pendingGrns not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): ui:repeat bound to pharmacyController.poDtos not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to pharmacyController.departmentStockDtos not emitted: endpoint_not_available -->
      <span>{{ displayValues.grantStock }}</span>
      <!-- TODO(widget): ui:repeat bound to pharmacyController.salesByBillType not emitted: endpoint_not_available -->
      <span>{{ displayValues.totalSalesByBillTypeQuantity }}</span>
      <!-- TODO(widget): ui:repeat bound to pharmacyController.departmentWiseSaleGroups not emitted: endpoint_not_available -->
      <span>{{ displayValues.totalDepartmentWiseSaleQuantity }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyController.institutionBhtIssue not emitted: table_attributes_unsupported (columnGroup, subTable) -->
      <!-- TODO(widget): ui:repeat bound to pharmacyController.departmentSaleIssueDtos not emitted: endpoint_not_available -->
      <span>{{ displayValues.grantDepartmentSaleIssueTotalQty }}</span>
      <!-- TODO(widget): ui:repeat bound to pharmacyController.transferIssuesByDepartment not emitted: endpoint_not_available -->
      <span>{{ displayValues.totalTransferIssuesByDepartmentQuantity }}</span>
      <!-- TODO(widget): ui:repeat bound to pharmacyController.transferReceivesByDepartment not emitted: endpoint_not_available -->
      <span>{{ displayValues.totalTransferReceivesByDepartmentQuantity }}</span>
      <!-- TODO(widget): ui:repeat bound to pharmacyController.disposeIssuesByDepartment not emitted: endpoint_not_available -->
      <span>{{ displayValues.totalDisposeIssuesByDepartmentQuantity }}</span>
      <!-- TODO(widget): ui:repeat bound to pharmacyController.grnDtos not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to pharmacyController.pendingGrns not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to pharmacyController.grnReturnDtos not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to pharmacyController.poDtos not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.pendingPoDtos not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): ui:repeat bound to pharmacyController.directPurchaseDtos not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyItem" type="text" formControlName="pharmacyItem" />
      <!-- TODO(widget): p:dataTable bound to pharmacyController.ampps not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): ui:repeat bound to pharmacyController.batchDetailsDtos not emitted: endpoint_not_available -->
      <span>{{ displayValues.totalBatchQuantity }}</span>
      <!-- TODO(p:commandButton class=ui-button-info event=action process=&#64;this frmDate toDate update=panelHistoryData) bound to pharmacyController.fillDetails: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton aria-label=Close class=ui-button-danger mx-1 event=action process=&#64;this update=#&#123;cc.attrs.updateOnClose&#125;) bound to offset:2380: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyHistoryComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; grantStock: number; totalSalesByBillTypeQuantity: number; totalDepartmentWiseSaleQuantity: number; grantDepartmentSaleIssueTotalQty: number; totalWholeSaleByBillTypeQuantity: number; totalTransferIssuesByDepartmentQuantity: number; totalTransferReceivesByDepartmentQuantity: number; totalDisposeIssuesByDepartmentQuantity: number; totalBatchQuantity: number } = { name: '', grantStock: 0, totalSalesByBillTypeQuantity: 0, totalDepartmentWiseSaleQuantity: 0, grantDepartmentSaleIssueTotalQty: 0, totalWholeSaleByBillTypeQuantity: 0, totalTransferIssuesByDepartmentQuantity: 0, totalTransferReceivesByDepartmentQuantity: 0, totalDisposeIssuesByDepartmentQuantity: 0, totalBatchQuantity: 0 };
  protected readonly form = this.fb.nonNullable.group({
    pharmacyItem: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected pharmacyController: { fromDate: string | null; toDate: string | null; grantStock: number | null; grantBhtIssueQty: number | null; grantBhtValue: number | null; grantDepartmentSaleIssueTotalQty: number | null } = { fromDate: null, toDate: null, grantStock: null, grantBhtIssueQty: null, grantBhtValue: null, grantDepartmentSaleIssueTotalQty: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacyControllerApi: PharmacyControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyController.fromDate = value; /* TODO(read): scalar_control_not_proven: pharmacyController.fromDate */ },
      error: (error: unknown) => { console.error('pharmacyController.fromDate', error); },
    });
    this.pharmacyControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyController.toDate = value; /* TODO(read): scalar_control_not_proven: pharmacyController.toDate */ },
      error: (error: unknown) => { console.error('pharmacyController.toDate', error); },
    });
    this.pharmacyControllerApi.getGrantStock().subscribe({
      next: (value) => { this.pharmacyController.grantStock = value;  },
      error: (error: unknown) => { console.error('pharmacyController.grantStock', error); },
    });
    this.pharmacyControllerApi.getGrantBhtIssueQty().subscribe({
      next: (value) => { this.pharmacyController.grantBhtIssueQty = value;  },
      error: (error: unknown) => { console.error('pharmacyController.grantBhtIssueQty', error); },
    });
    this.pharmacyControllerApi.getGrantBhtValue().subscribe({
      next: (value) => { this.pharmacyController.grantBhtValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.grantBhtValue', error); },
    });
    this.pharmacyControllerApi.getGrantDepartmentSaleIssueTotalQty().subscribe({
      next: (value) => { this.pharmacyController.grantDepartmentSaleIssueTotalQty = value;  },
      error: (error: unknown) => { console.error('pharmacyController.grantDepartmentSaleIssueTotalQty', error); },
    });
  }

  protected fillDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyController.fillDetails
    // business logic not yet extracted for fillDetails — see eir::uir's module docs
    console.warn("fillDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
