import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { AmpControllerApi } from '../api/amp-controller.api';
import { CommonReportApi } from '../api/common-report.api';
import { PharmacyAdjustmentControllerApi } from '../api/pharmacy-adjustment-controller.api';
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';
import { PharmacyDailyStockDrillDownLevel1ControllerApi } from '../api/pharmacy-daily-stock-drill-down-level1-controller.api';
import { PharmacyDailyStockReportOptimizedControllerApi } from '../api/pharmacy-daily-stock-report-optimized-controller.api';
import { PharmacyOrderingAnalyticsControllerApi } from '../api/pharmacy-ordering-analytics-controller.api';
import { PharmacyProcurementReportControllerApi } from '../api/pharmacy-procurement-report-controller.api';
import { PharmacyPurchaseControllerApi } from '../api/pharmacy-purchase-controller.api';
import { PharmacyReportControllerApi } from '../api/pharmacy-report-controller.api';
import { PharmacySaleReportControllerApi } from '../api/pharmacy-sale-report-controller.api';
import { PharmacyStockMovementAnalyticsControllerApi } from '../api/pharmacy-stock-movement-analytics-controller.api';
import { PharmacySummaryReportControllerApi } from '../api/pharmacy-summary-report-controller.api';
import { PrescriptionListControllerApi } from '../api/prescription-list-controller.api';
import { PurchaseOrderStatusReportControllerApi } from '../api/purchase-order-status-report-controller.api';
import { ReferringDoctorSaleReportControllerApi } from '../api/referring-doctor-sale-report-controller.api';
import { ReportControllerApi } from '../api/report-controller.api';
import { ReportsStockApi } from '../api/reports-stock.api';
import { ReportsTransferApi } from '../api/reports-transfer.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { StockHistoryControllerApi } from '../api/stock-history-controller.api';

@Component({
  selector: 'app-pharmacy-analytics',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <label class="mx-1">Pharmacy Analytics</label>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-2">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyIncomeReport()" [disabled]="submitting()">Pharmacy Income Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyIncomeAndCostReport()" [disabled]="submitting()">Pharmacy Income and Cost</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToDailyStockReport()" [disabled]="submitting()">Daily Stock Values (F-15)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToLevel1()" [disabled]="submitting()">F-15 Drill-Down (Level 1)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToF9bReport()" [disabled]="submitting()">F 9B</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToBillTypeIncome()" [disabled]="submitting()">Bill Types</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToAllItemMovementSummary()" [disabled]="submitting()">All Item Movement Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportCashierDetailedByUser1()" [disabled]="submitting()">Cashier Report</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Cashier Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportCashierSummaryByUser()" [disabled]="submitting()">Cashier Summary</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Cashier Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportCashierSummaryAll()" [disabled]="submitting()">All Cashier Report</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">All Cashier Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportCashierSummaryAllTotalOnly()" [disabled]="submitting()">All Cashier Summary </button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">All Cashier Summary </button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportCashierDetailedByDepartment()" [disabled]="submitting()">Cashier Detailed Report by Department</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Cashier Detailed Report by Department</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacySaleSummery()" [disabled]="submitting()">Pharmacy Sale Summary</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Pharmacy Sale Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacySaleSummeryByDate()" [disabled]="submitting()">Pharmacy Sale Summary Date</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Pharmacy Sale Summary Date</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyReportSummary()" [disabled]="submitting()">All Department Sale Summary </button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyReportSaleByDateSummary()" [disabled]="submitting()">Sale Summary - By Bill Type</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Summary - By Bill Type</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyReportSaleByDateSummaryPaymentMethod()" [disabled]="submitting()">Sale Summary - By Payment Method </button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Summary - By Payment Method </button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyReportSaleByDateSummaryPaymentMethodByBill()" [disabled]="submitting()">Sale Summary - By Payment Method (By Bill) </button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Summary - By Payment Method (By Bill) </button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyStockOverviewReport()" [disabled]="submitting()">Stock Overview Report </button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToStockReportByBatchDto()" [disabled]="submitting()">Batch Stock</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyReportDepartmentStockByItemDTO()" [disabled]="submitting()">Item (AMP) Stock</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToVmpStockReport()" [disabled]="submitting()">VMP Stock Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToShortExpiryByAmpPeriod()" [disabled]="submitting()">Short Expiry (by AMP Period)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyReportDepartmentStockByZeroItem()" [disabled]="submitting()">Zero Stock Item Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyReportDepartmentStockByItem()" [disabled]="submitting()">Stock Report by Item</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyReportDepartmentStockByItemOrderByVmp()" [disabled]="submitting()">Stock Report by Item - Order by VMP</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="viewPharmacyStockHistory()" [disabled]="submitting()">Stock History</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToDepartmentViceStockReport()" [disabled]="submitting()">Department Vice Stock</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToStockReportByBatchForExport()" [disabled]="submitting()">Stock Report by Batch for Export</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToStockReportByBatch()" [disabled]="submitting()">Stock Report by Batch for Developers to cross check</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToBinCard()" [disabled]="submitting()">Bin Card</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToItemBinCard()" [disabled]="submitting()">Item Bin Card</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToBatchBinCard()" [disabled]="submitting()">Batch Bin Card</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToCreateItemList()" [disabled]="submitting()">Items (AMP) List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToCreateMedicineList()" [disabled]="submitting()">Medicine (VTM,ATM,VMP,AMP,VMPP and AMPP) List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToItemTransactionDetails()" [disabled]="submitting()">Single Item Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToAllItemsTransactionSummary()" [disabled]="submitting()">All Items Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToMakeNullAndReportItemsWithoutDistributor()" [disabled]="submitting()">Items Without Distributor</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToItemsWithSuppliersAndPrices()" [disabled]="submitting()">Items With Suppliers and Prices</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToMakeNullAndItemsWithDistributor()" [disabled]="submitting()">Items With Distributor</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToMakeNullAndItemsWithMultipleDistributorsItemsOnly()" [disabled]="submitting()">Items With Multiple Distributor(Items Only)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToMakeNullAndItemWithMultipleDistributors()" [disabled]="submitting()">Item With Multiple Distributor</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReorderManagement()" [disabled]="submitting()">ROL and ROQ Management</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReorderAnalysis()" [disabled]="submitting()">Reorder Analysis</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportCategoryViceMovement()" [disabled]="submitting()">Movement Report Stock By Date</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportCategoryViceMovementItemBach()" [disabled]="submitting()">Movement Report Stock By Date - By Batch</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportSummaryAll()" [disabled]="submitting()">Pharmacy All Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToOrderingRequirementReport()" [disabled]="submitting()">Ordering Requirement Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyMovementOutBySaleIssueAndConsumptionWithCurrentStockReport()" [disabled]="submitting()">Movement Out by Sale, Issue, and Consumption with Current Stock Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToStockMovementTimeline()" [disabled]="submitting()">Stock Movement Timeline (Graphical)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReferringDoctorSaleReport()" [disabled]="submitting()">Referring Doctor Wise Sale Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPrescriptionSummaryReport()" [disabled]="submitting()">Prescription Summary (Legacy)</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Prescription Summary (Legacy)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPrescriptionList()" [disabled]="submitting()">Prescription List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportPharmacyRetailSaleBillList()" [disabled]="submitting()">Retail Sale Bill List</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Retail Sale Bill List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyReportSaleByDateDetail()" [disabled]="submitting()">Sale Detail - By Bill </button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Detail - By Bill </button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyReportSaleByBillItems()" [disabled]="submitting()">Sale Detail - By Bill Items</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Detail - By Bill Items</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyReportSaleByDateDetailByPaymentScheme()" [disabled]="submitting()">Sale Detail - By Discount Scheme</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Detail - By Discount Scheme</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyReportSaleByDateDetailByPaymentScheme1()" [disabled]="submitting()">Sale Summary By Discount Scheme Summary</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Summary By Discount Scheme Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyReportSaleByDateDetailByPaymentMethod()" [disabled]="submitting()">Sale Detail - By Payment Method</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Detail - By Payment Method</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyBillReport()" [disabled]="submitting()">Pharmacy Sale Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyWholeBillReport()" [disabled]="submitting()">Pharmacy Wholesale Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportCredit()" [disabled]="submitting()">Pharmacy Wholesale Credit Bills</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportBhtIssueBill()" [disabled]="submitting()">BHT Issue - By Bill</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">BHT Issue - By Bill</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportBhtIssueBillItem()" [disabled]="submitting()">BHT Issue - By Bill Item</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">BHT Issue - By Bill Item</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateReportBhtIssueByItem()" [disabled]="submitting()">BHT Issue - By Item</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportStaffIssueBill()" [disabled]="submitting()">BHT Issue - Staff </button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportBhtIssueItemWithMargin()" [disabled]="submitting()">BHT Issue With Margin Report </button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyProcurementReport()" [disabled]="submitting()">Pharmacy Procurement Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToDirectPurchaseSummeryReport()" [disabled]="submitting()">Pharmacy Direct purchase Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportGrnDetail()" [disabled]="submitting()">GRN Summary</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">GRN Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPurchaseOrderStatusReport()" [disabled]="submitting()">Purchase Order Status</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToItemWiseProcurementReport()" [disabled]="submitting()">Item-wise Procurement</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyBillSearchByItem()" [disabled]="submitting()">Pharmacy Bill Search by Item</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToFreeItemsReceivedReport()" [disabled]="submitting()">Free Items Received (GRN / Direct Purchase)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportGrnDetailBySupplier()" [disabled]="submitting()">GRN Summary By Supplier</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">GRN Summary By Supplier</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportGrnBillItem()" [disabled]="submitting()">GRN Bill Item Report</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">GRN Bill Item Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportGrnRegistory()" [disabled]="submitting()">GRN Registry</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyGrnReturn()" [disabled]="submitting()">GRN Return List</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">GRN Return List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyPurchaseOrderReportDetail()" [disabled]="submitting()">Purchase Order Summary</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase Order Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportPurchaseBillByDepartment()" [disabled]="submitting()">Purchase Bills by Department</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase Bills by Department</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportPurchaseDetailBySupplier()" [disabled]="submitting()">Purchase Summary By Supplier</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase Summary By Supplier</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportPurchaseDetail()" [disabled]="submitting()">Purchase Summary (Credit / Cash )</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase Summary (Credit / Cash )</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportGrnAndPurchaseDetail()" [disabled]="submitting()">Purchase and GRN Summary (Credit / Cash )</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase and GRN Summary (Credit / Cash )</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportPurchaseDetailBySupplier()" [disabled]="submitting()">Purchase Summary By Supplier (Credit / Cash)</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase Summary By Supplier (Credit / Cash)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportGrnPaymentDetail()" [disabled]="submitting()">GRN Payment Summary</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">GRN Payment Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportGrnPaymentDetailBySupplier()" [disabled]="submitting()">GRN Payment Summary By Supplier</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">GRN Payment Summary By Supplier</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToViewListOfPharmacyReturnWithoutTracingReceipt()" [disabled]="submitting()">Pharmacy Return Without Traising</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPurchaseItemList()" [disabled]="submitting()">Procurement Bill Item List</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToDonationBillList()" [disabled]="submitting()">Donation Bills</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToTransferIssueByBillItem()" [disabled]="submitting()">Transfer Issue By Bill Item</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToTransferIssueByBillSummary()" [disabled]="submitting()">Transfer Issue Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToTransferReceiveByBillItem()" [disabled]="submitting()">Transfer Receive By Bill Item</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToTransferReceiveByBill()" [disabled]="submitting()">Transfer Receive by Bill</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyTransferReportSummary()" [disabled]="submitting()">Transfer Report Summary</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Transfer Report Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportIssueByDateSummary()" [disabled]="submitting()">Transfer Issue Summary Report By Date</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Transfer Issue Summary Report By Date</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportTransferRecieveItemCount()" [disabled]="submitting()">Transfer Receive Vs BHT Issue Quntity Totals By Item</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToViewReportOnItemviceAdjustments()" [disabled]="submitting()">Item-wise adjustments</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportUnitIssueBill()" [disabled]="submitting()">Unit Issue by bill</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Unit Issue by bill</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportUnitIssueDepartmentByDepartment()" [disabled]="submitting()">Unit Issue by Department</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Unit Issue by Department</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportUnitReportByItem()" [disabled]="submitting()">Unit Issue by Item (Batch)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportUnitReportByItem1()" [disabled]="submitting()">Unit Issue by Item</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyIncomeReport()" [disabled]="submitting()">Pharmacy Income Report</button>
                <button type="button" (click)="navigateToPharmacyIncomeAndCostReport()" [disabled]="submitting()">Pharmacy Income and Cost</button>
                <button type="button" (click)="navigateToDailyStockValuesReport()" [disabled]="submitting()">Daily Stock Values - Legacy</button>
                <button type="button" (click)="navigateToDailyStockReport()" [disabled]="submitting()">Daily Stock Values (F-15)</button>
                <button type="button" (click)="navigateToLevel1()" [disabled]="submitting()">F-15 Drill-Down (Level 1)</button>
                <button type="button" (click)="navigateToF9bReport()" [disabled]="submitting()">F 9B</button>
                <button type="button" (click)="navigateToBillTypeIncome()" [disabled]="submitting()">Bill Types</button>
                <button type="button" (click)="navigateToAllItemMovementSummary()" [disabled]="submitting()">All Item Movement Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportCashierDetailedByUser1()" [disabled]="submitting()">Cashier Report</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Cashier Report</button>
                <button type="button" (click)="navigateToReportCashierSummaryByUser()" [disabled]="submitting()">Cashier Summary</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Cashier Summary</button>
                <button type="button" (click)="navigateToReportCashierSummaryAll()" [disabled]="submitting()">All Cashier Report</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">All Cashier Report</button>
                <button type="button" (click)="navigateToReportCashierSummaryAllTotalOnly()" [disabled]="submitting()">All Cashier Summary </button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">All Cashier Summary </button>
                <button type="button" (click)="navigateToReportCashierDetailedByDepartment()" [disabled]="submitting()">Cashier Detailed Report by Department</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Cashier Detailed Report by Department</button>
                <button type="button" (click)="navigateToPharmacySaleSummery()" [disabled]="submitting()">Pharmacy Sale Summary</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Pharmacy Sale Summary</button>
                <button type="button" (click)="navigateToPharmacySaleSummeryByDate()" [disabled]="submitting()">Pharmacy Sale Summary Date</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Pharmacy Sale Summary Date</button>
                <button type="button" (click)="navigateToPharmacyReportSummary()" [disabled]="submitting()">All Department Sale Summary </button>
                <button type="button" (click)="navigateToPharmacyReportSaleByDateSummary()" [disabled]="submitting()">Sale Summary - By Bill Type</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Summary - By Bill Type</button>
                <button type="button" (click)="navigateToPharmacyReportSaleByDateSummaryPaymentMethod()" [disabled]="submitting()">Sale Summary - By Payment Method </button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Summary - By Payment Method </button>
                <button type="button" (click)="navigateToPharmacyReportSaleByDateSummaryPaymentMethodByBill()" [disabled]="submitting()">Sale Summary - By Payment Method (By Bill) </button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Summary - By Payment Method (By Bill) </button>
                <button type="button" (click)="navigateToPharmacyStockOverviewReport()" [disabled]="submitting()">Stock Overview Report </button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToStockReportByBatchDto()" [disabled]="submitting()">Batch Stock</button>
                <button type="button" (click)="navigateToPharmacyReportDepartmentStockByItemDTO()" [disabled]="submitting()">Item (AMP) Stock</button>
                <button type="button" (click)="navigateToVmpStockReport()" [disabled]="submitting()">VMP Stock Report</button>
                <button type="button" (click)="navigateToShortExpiryByAmpPeriod()" [disabled]="submitting()">Short Expiry (by AMP Period)</button>
                <button type="button" (click)="navigateToPharmacyReportDepartmentStockByZeroItem()" [disabled]="submitting()">Zero Stock Item Report</button>
                <button type="button" (click)="navigateToPharmacyReportDepartmentStockByItem()" [disabled]="submitting()">Stock Report by Item</button>
                <button type="button" (click)="navigateToPharmacyReportDepartmentStockByItemOrderByVmp()" [disabled]="submitting()">Stock Report by Item - Order by VMP</button>
                <button type="button" (click)="viewPharmacyStockHistory()" [disabled]="submitting()">Stock History</button>
                <button type="button" (click)="navigateToDepartmentViceStockReport()" [disabled]="submitting()">Department Vice Stock</button>
                <button type="button" (click)="navigateToStockReportByBatchForExport()" [disabled]="submitting()">Stock Report by Batch for Export</button>
                <button type="button" (click)="navigateToStockReportByBatch()" [disabled]="submitting()">Stock Report by Batch for Developers to cross check</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToBinCard()" [disabled]="submitting()">Bin Card</button>
                <button type="button" (click)="navigateToItemBinCard()" [disabled]="submitting()">Item Bin Card</button>
                <button type="button" (click)="navigateToBatchBinCard()" [disabled]="submitting()">Batch Bin Card</button>
                <button type="button" (click)="navigateToCreateItemList()" [disabled]="submitting()">Items (AMP) List</button>
                <button type="button" (click)="navigateToCreateMedicineList()" [disabled]="submitting()">Medicine (VTM,ATM,VMP,AMP,VMPP and AMPP) List</button>
                <button type="button" (click)="navigateToItemTransactionDetails()" [disabled]="submitting()">Single Item Summary</button>
                <button type="button" (click)="navigateToAllItemsTransactionSummary()" [disabled]="submitting()">All Items Summary</button>
                <button type="button" (click)="navigateToMakeNullAndReportItemsWithoutDistributor()" [disabled]="submitting()">Items Without Distributor</button>
                <button type="button" (click)="navigateToItemsWithSuppliersAndPrices()" [disabled]="submitting()">Items With Suppliers and Prices</button>
                <button type="button" (click)="navigateToMakeNullAndItemsWithDistributor()" [disabled]="submitting()">Items With Distributor</button>
                <button type="button" (click)="navigateToMakeNullAndItemsWithMultipleDistributorsItemsOnly()" [disabled]="submitting()">Items With Multiple Distributor(Items Only)</button>
                <button type="button" (click)="navigateToMakeNullAndItemWithMultipleDistributors()" [disabled]="submitting()">Item With Multiple Distributor</button>
                <button type="button" (click)="navigateToReorderManagement()" [disabled]="submitting()">ROL and ROQ Management</button>
                <button type="button" (click)="navigateToReorderAnalysis()" [disabled]="submitting()">Reorder Analysis</button>
                <button type="button" (click)="navigatePharmacyReportCategoryViceMovement()" [disabled]="submitting()">Movement Report Stock By Date</button>
                <button type="button" (click)="navigatePharmacyReportCategoryViceMovementItemBach()" [disabled]="submitting()">Movement Report Stock By Date - By Batch</button>
                <button type="button" (click)="navigatePharmacyReportSummaryAll()" [disabled]="submitting()">Pharmacy All Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToOrderingRequirementReport()" [disabled]="submitting()">Ordering Requirement Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyMovementOutBySaleIssueAndConsumptionWithCurrentStockReport()" [disabled]="submitting()">Movement Out by Sale, Issue, and Consumption with Current Stock Report</button>
                <button type="button" (click)="navigateToStockMovementTimeline()" [disabled]="submitting()">Stock Movement Timeline (Graphical)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReferringDoctorSaleReport()" [disabled]="submitting()">Referring Doctor Wise Sale Report</button>
                <button type="button" (click)="navigateToPrescriptionSummaryReport()" [disabled]="submitting()">Prescription Summary (Legacy)</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Prescription Summary (Legacy)</button>
                <button type="button" (click)="navigateToPrescriptionList()" [disabled]="submitting()">Prescription List</button>
                <button type="button" (click)="navigateToReportPharmacyRetailSaleBillList()" [disabled]="submitting()">Retail Sale Bill List</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Retail Sale Bill List</button>
                <button type="button" (click)="navigateToPharmacyReportSaleByDateDetail()" [disabled]="submitting()">Sale Detail - By Bill </button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Detail - By Bill </button>
                <button type="button" (click)="navigateToPharmacyReportSaleByBillItems()" [disabled]="submitting()">Sale Detail - By Bill Items</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Detail - By Bill Items</button>
                <button type="button" (click)="navigateToPharmacyReportSaleByDateDetailByPaymentScheme()" [disabled]="submitting()">Sale Detail - By Discount Scheme</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Detail - By Discount Scheme</button>
                <button type="button" (click)="navigateToPharmacyReportSaleByDateDetailByPaymentScheme1()" [disabled]="submitting()">Sale Summary By Discount Scheme Summary</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Summary By Discount Scheme Summary</button>
                <button type="button" (click)="navigateToPharmacyReportSaleByDateDetailByPaymentMethod()" [disabled]="submitting()">Sale Detail - By Payment Method</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Detail - By Payment Method</button>
                <button type="button" (click)="navigatePharmacyBillReport()" [disabled]="submitting()">Pharmacy Sale Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyWholeBillReport()" [disabled]="submitting()">Pharmacy Wholesale Report</button>
                <button type="button" (click)="navigatePharmacyReportCredit()" [disabled]="submitting()">Pharmacy Wholesale Credit Bills</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportBhtIssueBill()" [disabled]="submitting()">BHT Issue - By Bill</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">BHT Issue - By Bill</button>
                <button type="button" (click)="navigatePharmacyReportBhtIssueBillItem()" [disabled]="submitting()">BHT Issue - By Bill Item</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">BHT Issue - By Bill Item</button>
                <button type="button" (click)="navigateReportBhtIssueByItem()" [disabled]="submitting()">BHT Issue - By Item</button>
                <button type="button" (click)="navigatePharmacyReportStaffIssueBill()" [disabled]="submitting()">BHT Issue - Staff </button>
                <button type="button" (click)="navigatePharmacyReportBhtIssueItemWithMargin()" [disabled]="submitting()">BHT Issue With Margin Report </button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyProcurementReport()" [disabled]="submitting()">Pharmacy Procurement Report</button>
                <button type="button" (click)="navigateToDirectPurchaseSummeryReport()" [disabled]="submitting()">Pharmacy Direct purchase Report</button>
                <button type="button" (click)="navigatePharmacyReportGrnDetail()" [disabled]="submitting()">GRN Summary</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">GRN Summary</button>
                <button type="button" (click)="navigateToPurchaseOrderStatusReport()" [disabled]="submitting()">Purchase Order Status</button>
                <button type="button" (click)="navigateToItemWiseProcurementReport()" [disabled]="submitting()">Item-wise Procurement</button>
                <button type="button" (click)="navigateToPharmacyBillSearchByItem()" [disabled]="submitting()">Pharmacy Bill Search by Item</button>
                <button type="button" (click)="navigateToFreeItemsReceivedReport()" [disabled]="submitting()">Free Items Received (GRN / Direct Purchase)</button>
                <button type="button" (click)="navigatePharmacyReportGrnDetailBySupplier()" [disabled]="submitting()">GRN Summary By Supplier</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">GRN Summary By Supplier</button>
                <button type="button" (click)="navigatePharmacyReportGrnBillItem()" [disabled]="submitting()">GRN Bill Item Report</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">GRN Bill Item Report</button>
                <button type="button" (click)="navigatePharmacyReportGrnRegistory()" [disabled]="submitting()">GRN Registry</button>
                <button type="button" (click)="navigateToPharmacyGrnReturn()" [disabled]="submitting()">GRN Return List</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">GRN Return List</button>
                <button type="button" (click)="navigateToPharmacyPurchaseOrderReportDetail()" [disabled]="submitting()">Purchase Order Summary</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase Order Summary</button>
                <button type="button" (click)="navigatePharmacyReportPurchaseBillByDepartment()" [disabled]="submitting()">Purchase Bills by Department</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase Bills by Department</button>
                <button type="button" (click)="navigatePharmacyReportPurchaseDetailBySupplier()" [disabled]="submitting()">Purchase Summary By Supplier</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase Summary By Supplier</button>
                <button type="button" (click)="navigatePharmacyReportPurchaseDetail()" [disabled]="submitting()">Purchase Summary (Credit / Cash )</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase Summary (Credit / Cash )</button>
                <button type="button" (click)="navigatePharmacyReportGrnAndPurchaseDetail()" [disabled]="submitting()">Purchase and GRN Summary (Credit / Cash )</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase and GRN Summary (Credit / Cash )</button>
                <button type="button" (click)="navigatePharmacyReportPurchaseDetailBySupplier()" [disabled]="submitting()">Purchase Summary By Supplier (Credit / Cash)</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase Summary By Supplier (Credit / Cash)</button>
                <button type="button" (click)="navigatePharmacyReportGrnPaymentDetail()" [disabled]="submitting()">GRN Payment Summary</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">GRN Payment Summary</button>
                <button type="button" (click)="navigatePharmacyReportGrnPaymentDetailBySupplier()" [disabled]="submitting()">GRN Payment Summary By Supplier</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">GRN Payment Summary By Supplier</button>
                <button type="button" (click)="navigateToViewListOfPharmacyReturnWithoutTracingReceipt()" [disabled]="submitting()">Pharmacy Return Without Traising</button>
                <button type="button" (click)="navigateToPurchaseItemList()" [disabled]="submitting()">Procurement Bill Item List</button>
                <button type="button" (click)="navigateToDonationBillList()" [disabled]="submitting()">Donation Bills</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToTransferIssueByBillItem()" [disabled]="submitting()">Transfer Issue By Bill Item</button>
                <button type="button" (click)="navigateToTransferIssueByBillSummary()" [disabled]="submitting()">Transfer Issue Summary</button>
                <button type="button" (click)="navigateToTransferReceiveByBillItem()" [disabled]="submitting()">Transfer Receive By Bill Item</button>
                <button type="button" (click)="navigateToTransferReceiveByBill()" [disabled]="submitting()">Transfer Receive by Bill</button>
                <button type="button" (click)="navigateToPharmacyTransferReportSummary()" [disabled]="submitting()">Transfer Report Summary</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Transfer Report Summary</button>
                <button type="button" (click)="navigatePharmacyReportIssueByDateSummary()" [disabled]="submitting()">Transfer Issue Summary Report By Date</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Transfer Issue Summary Report By Date</button>
                <button type="button" (click)="navigatePharmacyReportTransferRecieveItemCount()" [disabled]="submitting()">Transfer Receive Vs BHT Issue Quntity Totals By Item</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToViewReportOnItemviceAdjustments()" [disabled]="submitting()">Item-wise adjustments</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigatePharmacyReportUnitIssueBill()" [disabled]="submitting()">Unit Issue by bill</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Unit Issue by bill</button>
                <button type="button" (click)="navigatePharmacyReportUnitIssueDepartmentByDepartment()" [disabled]="submitting()">Unit Issue by Department</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Unit Issue by Department</button>
                <button type="button" (click)="navigatePharmacyReportUnitReportByItem()" [disabled]="submitting()">Unit Issue by Item (Batch)</button>
                <button type="button" (click)="navigatePharmacyReportUnitReportByItem1()" [disabled]="submitting()">Unit Issue by Item</button>
              </div>
              <div class="col-md-10"></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/cash-in-out-ledger" [queryParams]="conversation.carried()">cash-in-out-ledger</button>
      <button type="button" routerLink="/list-of-all-sale-bills" [queryParams]="conversation.carried()">list-of-all-sale-bills</button>
      <button type="button" routerLink="/pharmacy-department-stock-by-batch-toupload" [queryParams]="conversation.carried()">pharmacy-department-stock-by-batch-toupload</button>
      <button type="button" routerLink="/pharmacy-department-stock-report-by-batch" [queryParams]="conversation.carried()">pharmacy-department-stock-report-by-batch</button>
      <button type="button" routerLink="/pharmacy-income-summary-category" [queryParams]="conversation.carried()">pharmacy-income-summary-category</button>
      <button type="button" routerLink="/pharmacy-report-adjustment-bill-for-stock-taking" [queryParams]="conversation.carried()">pharmacy-report-adjustment-bill-for-stock-taking</button>
      <button type="button" routerLink="/pharmacy-report-adjustment-expiry-date" [queryParams]="conversation.carried()">pharmacy-report-adjustment-expiry-date</button>
      <button type="button" routerLink="/pharmacy-report-after-stock-taking" [queryParams]="conversation.carried()">pharmacy-report-after-stock-taking</button>
      <button type="button" routerLink="/pharmacy-report-all-staff-stock-by-batch" [queryParams]="conversation.carried()">pharmacy-report-all-staff-stock-by-batch</button>
      <button type="button" routerLink="/pharmacy-report-all-supplier-stock" [queryParams]="conversation.carried()">pharmacy-report-all-supplier-stock</button>
      <button type="button" routerLink="/pharmacy-report-before-stock-taking" [queryParams]="conversation.carried()">pharmacy-report-before-stock-taking</button>
      <button type="button" routerLink="/pharmacy-report-category-stock-by-batch" [queryParams]="conversation.carried()">pharmacy-report-category-stock-by-batch</button>
      <button type="button" routerLink="/pharmacy-report-category-stock-by-category" [queryParams]="conversation.carried()">pharmacy-report-category-stock-by-category</button>
      <button type="button" routerLink="/pharmacy-report-department-fast-moving" [queryParams]="conversation.carried()">pharmacy-report-department-fast-moving</button>
      <button type="button" routerLink="/pharmacy-report-department-non-moving" [queryParams]="conversation.carried()">pharmacy-report-department-non-moving</button>
      <button type="button" routerLink="/pharmacy-report-department-slow-moving" [queryParams]="conversation.carried()">pharmacy-report-department-slow-moving</button>
      <button type="button" routerLink="/pharmacy-report-department-stock-by-batch-expiary" [queryParams]="conversation.carried()">pharmacy-report-department-stock-by-batch-expiary</button>
      <button type="button" routerLink="/pharmacy-report-department-stock-by-product" [queryParams]="conversation.carried()">pharmacy-report-department-stock-by-product</button>
      <button type="button" routerLink="/pharmacy-report-department-stock-by-single-product" [queryParams]="conversation.carried()">pharmacy-report-department-stock-by-single-product</button>
      <button type="button" routerLink="/pharmacy-report-institution-movement" [queryParams]="conversation.carried()">pharmacy-report-institution-movement</button>
      <button type="button" routerLink="/pharmacy-report-item-stock-sale" [queryParams]="conversation.carried()">pharmacy-report-item-stock-sale</button>
      <button type="button" routerLink="/pharmacy-report-staff-stock-by-batch" [queryParams]="conversation.carried()">pharmacy-report-staff-stock-by-batch</button>
      <button type="button" routerLink="/pharmacy-report-stock-report-with-supplier" [queryParams]="conversation.carried()">pharmacy-report-stock-report-with-supplier</button>
      <button type="button" routerLink="/pharmacy-report-supplier-expiary-stock-by-batch" [queryParams]="conversation.carried()">pharmacy-report-supplier-expiary-stock-by-batch</button>
      <button type="button" routerLink="/pharmacy-report-supplier-stock-by-batch" [queryParams]="conversation.carried()">pharmacy-report-supplier-stock-by-batch</button>
      <button type="button" routerLink="/pharmacy-report-transfer-issue-bill-dto" [queryParams]="conversation.carried()">pharmacy-report-transfer-issue-bill-dto</button>
      <button type="button" routerLink="/pharmacy-report-transfer-receive-bill-summery" [queryParams]="conversation.carried()">pharmacy-report-transfer-receive-bill-summery</button>
      <button type="button" routerLink="/pharmacy-search-purcharse-bill" [queryParams]="conversation.carried()">pharmacy-search-purcharse-bill</button>
      <button type="button" routerLink="/pharmacy-search-purcharse-bill-1" [queryParams]="conversation.carried()">pharmacy-search-purcharse-bill-1</button>
      <button type="button" routerLink="/pharmacy-search-purcharse-grn-bill" [queryParams]="conversation.carried()">pharmacy-search-purcharse-grn-bill</button>
      <button type="button" routerLink="/pharmacy-stock-summary-with-supplier" [queryParams]="conversation.carried()">pharmacy-stock-summary-with-supplier</button>
      <button type="button" routerLink="/pharmacy-transfer-issued-list-report" [queryParams]="conversation.carried()">pharmacy-transfer-issued-list-report</button>
      <button type="button" routerLink="/report-prescreption" [queryParams]="conversation.carried()">report-prescreption</button>
      <button type="button" routerLink="/webapp-pharmacy-sale-report" [queryParams]="conversation.carried()">webapp-pharmacy-sale-report</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:1583: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyAnalyticsComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly ampControllerApi: AmpControllerApi,
    private readonly commonReportApi: CommonReportApi,
    private readonly pharmacyAdjustmentControllerApi: PharmacyAdjustmentControllerApi,
    private readonly pharmacyControllerApi: PharmacyControllerApi,
    private readonly pharmacyDailyStockDrillDownLevel1ControllerApi: PharmacyDailyStockDrillDownLevel1ControllerApi,
    private readonly pharmacyDailyStockReportOptimizedControllerApi: PharmacyDailyStockReportOptimizedControllerApi,
    private readonly pharmacyOrderingAnalyticsControllerApi: PharmacyOrderingAnalyticsControllerApi,
    private readonly pharmacyProcurementReportControllerApi: PharmacyProcurementReportControllerApi,
    private readonly pharmacyPurchaseControllerApi: PharmacyPurchaseControllerApi,
    private readonly pharmacyReportControllerApi: PharmacyReportControllerApi,
    private readonly pharmacySaleReportControllerApi: PharmacySaleReportControllerApi,
    private readonly pharmacyStockMovementAnalyticsControllerApi: PharmacyStockMovementAnalyticsControllerApi,
    private readonly pharmacySummaryReportControllerApi: PharmacySummaryReportControllerApi,
    private readonly prescriptionListControllerApi: PrescriptionListControllerApi,
    private readonly purchaseOrderStatusReportControllerApi: PurchaseOrderStatusReportControllerApi,
    private readonly referringDoctorSaleReportControllerApi: ReferringDoctorSaleReportControllerApi,
    private readonly reportControllerApi: ReportControllerApi,
    private readonly reportsStockApi: ReportsStockApi,
    private readonly reportsTransferApi: ReportsTransferApi,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly stockHistoryControllerApi: StockHistoryControllerApi,
  ) {}
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_analytics.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-analytics-xhtml');
  }

  protected navigateToPharmacyIncomeReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySummaryReportControllerApi.navigateToPharmacyIncomeReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-income-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyIncomeReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyIncomeAndCostReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySummaryReportControllerApi.navigateToPharmacyIncomeAndCostReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-income-and-cost-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyIncomeAndCostReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDailyStockReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyDailyStockReportOptimizedControllerApi.navigateToDailyStockReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/daily-stock-values-report-optimized');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDailyStockReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLevel1(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyDailyStockDrillDownLevel1ControllerApi.navigateToLevel1().subscribe({
      next: () => {
        void this.router.navigateByUrl('/daily-stock-values-drill-down-level1');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLevel1', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToF9bReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySummaryReportControllerApi.navigateToF9bReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-f9b-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToF9bReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBillTypeIncome(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySummaryReportControllerApi.navigateToBillTypeIncome().subscribe({
      next: () => {
        void this.router.navigateByUrl('/bill-type-income');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBillTypeIncome', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAllItemMovementSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySummaryReportControllerApi.navigateToAllItemMovementSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/all-item-movement-summary');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAllItemMovementSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportCashierDetailedByUser1(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToReportCashierDetailedByUser1().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-cashier-detailed-by-user');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportCashierDetailedByUser1', error);
        this.submitting.set(false);
      },
    });
  }

  protected recreteModal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // business logic not yet extracted for recreteModal — see eir::uir's module docs
    console.warn("recreteModal: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToReportCashierSummaryByUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToReportCashierSummaryByUser().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-cashier-summery-by-user');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportCashierSummaryByUser', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportCashierSummaryAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToReportCashierSummaryAll().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-cashier-summery-all');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportCashierSummaryAll', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportCashierSummaryAllTotalOnly(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToReportCashierSummaryAllTotalOnly().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-cashier-summery-all-total-only');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportCashierSummaryAllTotalOnly', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportCashierDetailedByDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToReportCashierDetailedByDepartment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-cashier-detailed-by-department');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportCashierDetailedByDepartment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacySaleSummery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToPharmacySaleSummery().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-pharmacy-sale-bill-summary');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacySaleSummery', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacySaleSummeryByDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToPharmacySaleSummeryByDate().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-pharmacy-sale-bill-summary-date');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacySaleSummeryByDate', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyReportSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToPharmacyReportSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-summery');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyReportSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyReportSaleByDateSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToPharmacyReportSaleByDateSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-sale-by-date-summery');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyReportSaleByDateSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToPharmacyReportSaleByDateSummaryPaymentMethod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToPharmacyReportSaleByDateSummaryPaymentMethod().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-sale-by-date-summery-payment-method');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyReportSaleByDateSummaryPaymentMethod', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyReportSaleByDateSummaryPaymentMethodByBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToPharmacyReportSaleByDateSummaryPaymentMethodByBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-sale-by-date-summery-payment-method-by-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyReportSaleByDateSummaryPaymentMethodByBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyStockOverviewReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsStockApi.navigateToPharmacyStockOverviewReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-department-stock-overview');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyStockOverviewReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStockReportByBatchDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsStockApi.navigateToStockReportByBatchDto().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-department-stock-by-batch-dto');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStockReportByBatchDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyReportDepartmentStockByItemDTO(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsStockApi.navigateToPharmacyReportDepartmentStockByItemDTO().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-department-stock-by-item-dto');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyReportDepartmentStockByItemDTO', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToVmpStockReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsStockApi.navigateToVmpStockReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-department-stock-by-vmp-dto');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToVmpStockReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToShortExpiryByAmpPeriod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsStockApi.navigateToShortExpiryByAmpPeriod().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-short-expiry-by-amp-period');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToShortExpiryByAmpPeriod', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyReportDepartmentStockByZeroItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsStockApi.navigateToPharmacyReportDepartmentStockByZeroItem().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-department-stock-by-zero-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyReportDepartmentStockByZeroItem', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyReportDepartmentStockByItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsStockApi.navigateToPharmacyReportDepartmentStockByItem().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-department-stock-by-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyReportDepartmentStockByItem', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyReportDepartmentStockByItemOrderByVmp(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsStockApi.navigateToPharmacyReportDepartmentStockByItemOrderByVmp().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-department-stock-by-item-order-by-vmp');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyReportDepartmentStockByItemOrderByVmp', error);
        this.submitting.set(false);
      },
    });
  }

  protected viewPharmacyStockHistory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.stockHistoryControllerApi.viewPharmacyStockHistory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-department-stock-history');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('viewPharmacyStockHistory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDepartmentViceStockReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsStockApi.navigateToDepartmentViceStockReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-department-vice-stock');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDepartmentViceStockReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStockReportByBatchForExport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsStockApi.navigateToStockReportByBatchForExport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-department-stock-by-batch-for-export');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStockReportByBatchForExport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStockReportByBatch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsStockApi.navigateToStockReportByBatch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-department-stock-by-batch');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStockReportByBatch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBinCard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToBinCard().subscribe({
      next: () => {
        void this.router.navigateByUrl('/bin-card-dto');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBinCard', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemBinCard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToItemBinCard().subscribe({
      next: () => {
        void this.router.navigateByUrl('/bin-card-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemBinCard', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBatchBinCard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToBatchBinCard().subscribe({
      next: () => {
        void this.router.navigateByUrl('/bin-card-batch');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBatchBinCard', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCreateItemList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.ampControllerApi.navigateToCreateItemList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-list-amps');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCreateItemList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCreateMedicineList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.ampControllerApi.navigateToCreateMedicineList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/list-medicines');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCreateMedicineList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemTransactionDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToItemTransactionDetails().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-item-transactions');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemTransactionDetails', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAllItemsTransactionSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToAllItemsTransactionSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/raport-all-item-transaction-summery');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAllItemsTransactionSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMakeNullAndReportItemsWithoutDistributor(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigateToMakeNullAndReportItemsWithoutDistributor().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-list-amps-with-out-distributor');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMakeNullAndReportItemsWithoutDistributor', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemsWithSuppliersAndPrices(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToItemsWithSuppliersAndPrices().subscribe({
      next: () => {
        void this.router.navigateByUrl('/item-supplier-prices');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemsWithSuppliersAndPrices', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMakeNullAndItemsWithDistributor(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigateToMakeNullAndItemsWithDistributor().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-list-distributor-with-distributor-items');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMakeNullAndItemsWithDistributor', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMakeNullAndItemsWithMultipleDistributorsItemsOnly(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigateToMakeNullAndItemsWithMultipleDistributorsItemsOnly().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-list-grater-than-one-distributor');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMakeNullAndItemsWithMultipleDistributorsItemsOnly', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMakeNullAndItemWithMultipleDistributors(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigateToMakeNullAndItemWithMultipleDistributors().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-list-item-with-multiple-dealor');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMakeNullAndItemWithMultipleDistributors', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReorderManagement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToReorderManagement().subscribe({
      next: () => {
        void this.router.navigateByUrl('/reorder-management');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReorderManagement', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReorderAnalysis(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToReorderAnalysis().subscribe({
      next: () => {
        void this.router.navigateByUrl('/ordering-data');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReorderAnalysis', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportCategoryViceMovement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportCategoryViceMovement().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-category-vice-movement');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportCategoryViceMovement', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportCategoryViceMovementItemBach(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportCategoryViceMovementItemBach().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-category-vice-movement-item-batch');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportCategoryViceMovementItemBach', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportSummaryAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportSummaryAll().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-summery-all');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportSummaryAll', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOrderingRequirementReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyOrderingAnalyticsControllerApi.navigateToOrderingRequirementReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/ordering-requirement-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOrderingRequirementReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyMovementOutBySaleIssueAndConsumptionWithCurrentStockReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySummaryReportControllerApi.navigateToPharmacyMovementOutBySaleIssueAndConsumptionWithCurrentStockReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/movement-out-by-sale-issue-and-consumption-with-current-stock-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyMovementOutBySaleIssueAndConsumptionWithCurrentStockReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStockMovementTimeline(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyStockMovementAnalyticsControllerApi.navigateToStockMovementTimeline().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-stock-movement-timeline');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStockMovementTimeline', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReferringDoctorSaleReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.referringDoctorSaleReportControllerApi.navigateToReferringDoctorSaleReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/referring-doctor-sale-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReferringDoctorSaleReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPrescriptionSummaryReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToPrescriptionSummaryReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/prescription-summary-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPrescriptionSummaryReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPrescriptionList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.prescriptionListControllerApi.navigateToPrescriptionList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/prescription-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPrescriptionList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportPharmacyRetailSaleBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigateToReportPharmacyRetailSaleBillList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-pharmacy-retail-sale-bill-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportPharmacyRetailSaleBillList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyReportSaleByDateDetail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToPharmacyReportSaleByDateDetail().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-sale-by-date-detail');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyReportSaleByDateDetail', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyReportSaleByBillItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToPharmacyReportSaleByBillItems().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-sale-by-bill-items');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyReportSaleByBillItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyReportSaleByDateDetailByPaymentScheme(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToPharmacyReportSaleByDateDetailByPaymentScheme().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-sale-by-date-detail-by-payment-scheme');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyReportSaleByDateDetailByPaymentScheme', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyReportSaleByDateDetailByPaymentScheme1(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToPharmacyReportSaleByDateDetailByPaymentScheme1().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-sale-by-date-detail-by-payment-scheme-1');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyReportSaleByDateDetailByPaymentScheme1', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyReportSaleByDateDetailByPaymentMethod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToPharmacyReportSaleByDateDetailByPaymentMethod().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-sale-by-date-detail-payment-method');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyReportSaleByDateDetailByPaymentMethod', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyBillReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyBillReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-bill-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyBillReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyWholeBillReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyWholeBillReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-whole-bill-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyWholeBillReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportCredit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportCredit().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-credit');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportCredit', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportBhtIssueBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportBhtIssueBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-bht-issue-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportBhtIssueBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportBhtIssueBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportBhtIssueBillItem().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-bht-issue-bill-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportBhtIssueBillItem', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateReportBhtIssueByItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigateReportBhtIssueByItem().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-bht-issue-by-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateReportBhtIssueByItem', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportStaffIssueBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportStaffIssueBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-staff-issue-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportStaffIssueBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportBhtIssueItemWithMargin(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportBhtIssueItemWithMargin().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-bht-issue-item-with-margin');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportBhtIssueItemWithMargin', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyProcurementReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySummaryReportControllerApi.navigateToPharmacyProcurementReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-procurement-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyProcurementReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDirectPurchaseSummeryReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyReportControllerApi.navigateToDirectPurchaseSummeryReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/direct-purchase-summery-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDirectPurchaseSummeryReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportGrnDetail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportGrnDetail().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-grn-detail');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportGrnDetail', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPurchaseOrderStatusReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/pharmacy/pharmacy_analytics.xhtml)
    // TODO(nav): outcome "/pharmacy/reports/procurement_reports/purchase_order_status_report?faces-redirect=true" -> /purchase-order-status-report; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_analytics.xhtml)
    this.purchaseOrderStatusReportControllerApi.navigateToPurchaseOrderStatusReport().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPurchaseOrderStatusReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemWiseProcurementReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyPurchaseControllerApi.navigateToItemWiseProcurementReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-item-vice-purchase-and-good-receive');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemWiseProcurementReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyBillSearchByItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToPharmacyBillSearchByItem().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-bill-search-by-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyBillSearchByItem', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFreeItemsReceivedReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyProcurementReportControllerApi.navigateToFreeItemsReceivedReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-grn-free-items-by-supplier');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFreeItemsReceivedReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportGrnDetailBySupplier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportGrnDetailBySupplier().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-grn-detail-by-supplier');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportGrnDetailBySupplier', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportGrnBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportGrnBillItem().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-grn-billitem');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportGrnBillItem', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportGrnRegistory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportGrnRegistory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-grn-registory');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportGrnRegistory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyGrnReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigateToPharmacyGrnReturn().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-grn-return-detail');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyGrnReturn', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyPurchaseOrderReportDetail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToPharmacyPurchaseOrderReportDetail().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-purchase-order-report-detail');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyPurchaseOrderReportDetail', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportPurchaseBillByDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportPurchaseBillByDepartment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-purchase-bills-by-department');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportPurchaseBillByDepartment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportPurchaseDetailBySupplier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportPurchaseDetailBySupplier().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-purchase-detail-by-supplier');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportPurchaseDetailBySupplier', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportPurchaseDetail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportPurchaseDetail().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-purchase-detail');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportPurchaseDetail', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportGrnAndPurchaseDetail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportGrnAndPurchaseDetail().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-grn-and-purchase-detail');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportGrnAndPurchaseDetail', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportGrnPaymentDetail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportGrnPaymentDetail().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-grn-payment-detail');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportGrnPaymentDetail', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportGrnPaymentDetailBySupplier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportGrnPaymentDetailBySupplier().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-grn-payment-detail-by-supplier');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportGrnPaymentDetailBySupplier', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToViewListOfPharmacyReturnWithoutTracingReceipt(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigateToViewListOfPharmacyReturnWithoutTracingReceipt().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-return-without-tracing-receipt-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToViewListOfPharmacyReturnWithoutTracingReceipt', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPurchaseItemList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyProcurementReportControllerApi.navigateToPurchaseItemList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/purchase-item-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPurchaseItemList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDonationBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyProcurementReportControllerApi.navigateToDonationBillList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/donation-bill-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDonationBillList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTransferIssueByBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsTransferApi.navigateToTransferIssueByBillItem().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-transfer-issue-bill-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTransferIssueByBillItem', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTransferIssueByBillSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsTransferApi.navigateToTransferIssueByBillSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-transfer-issue-bill-summery');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTransferIssueByBillSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTransferReceiveByBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsTransferApi.navigateToTransferReceiveByBillItem().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-transfer-receive-bill-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTransferReceiveByBillItem', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTransferReceiveByBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsTransferApi.navigateToTransferReceiveByBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-transfer-receive-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTransferReceiveByBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyTransferReportSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToPharmacyTransferReportSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-transer-request-report-detail');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyTransferReportSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportIssueByDateSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportIssueByDateSummary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-issue-by-date-summery');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportIssueByDateSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportTransferRecieveItemCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/pharmacy/pharmacy_report_transfer_receive_item_count_bht_issue_count?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_analytics.xhtml)
    this.pharmacySaleReportControllerApi.navigatePharmacyReportTransferRecieveItemCount().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportTransferRecieveItemCount', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToViewReportOnItemviceAdjustments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyAdjustmentControllerApi.navigateToViewReportOnItemviceAdjustments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-adjustment-bill-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToViewReportOnItemviceAdjustments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportUnitIssueBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportUnitIssueBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-unit-issue-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportUnitIssueBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportUnitIssueDepartmentByDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportUnitIssueDepartmentByDepartment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-unit-issue-department-by-department');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportUnitIssueDepartmentByDepartment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportUnitReportByItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportUnitReportByItem().subscribe({
      next: () => {
        void this.router.navigateByUrl('/unit-report-by-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportUnitReportByItem', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePharmacyReportUnitReportByItem1(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.navigatePharmacyReportUnitReportByItem1().subscribe({
      next: () => {
        void this.router.navigateByUrl('/unit-report-by-item-1');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePharmacyReportUnitReportByItem1', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDailyStockValuesReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySummaryReportControllerApi.navigateToDailyStockValuesReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/daily-stock-values-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDailyStockValuesReport', error);
        this.submitting.set(false);
      },
    });
  }
}
