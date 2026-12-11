import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { BillControllerApi } from '../api/bill-controller.api';
import { BillDeptIdEditorControllerApi } from '../api/bill-dept-id-editor-controller.api';
import { DataAdministrationControllerApi } from '../api/data-administration-controller.api';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { PaymentControllerApi } from '../api/payment-controller.api';
import { PharmacySummaryReportControllerApi } from '../api/pharmacy-summary-report-controller.api';
import { StaffShiftControllerApi } from '../api/staff-shift-controller.api';
import { WebUserControllerApi } from '../api/web-user-controller.api';
import { DataAdministrationControllerAddBillFeesToProfessionalCancelBillsRequest, DataAdministrationControllerAddCompletedStateToBillsRequest, DataAdministrationControllerAddInstitutionToInvestigationsWithoutInstitutionRequest, DataAdministrationControllerAddWholesalePricesRequest, DataAdministrationControllerAssignPharmacyDepartmentTypeToPharmaceuticalItemsRequest, DataAdministrationControllerBackfillBfdForPreToSettleAtCashierBillsRequest, DataAdministrationControllerBackfillBfdForRetailRateAdjustmentBillsRequest, DataAdministrationControllerBackfillBfdForStockAdjustmentBillsRequest, DataAdministrationControllerClearAllJpaCachesRequest, DataAdministrationControllerCorrectBillFinanceDetailsSignsRequest, DataAdministrationControllerCorrectCancellationAndRefundPaymentValuesRequest, DataAdministrationControllerCorrectCustomDateRangeBillingFeesRequest, DataAdministrationControllerCorrectDirectIssueInwardMedicineCancellationStockValuesRequest, DataAdministrationControllerCorrectHistoricalOpdBillingFeesRequest, DataAdministrationControllerCorrectInpatientDirectIssueBillFinanceDetailsRequest, DataAdministrationControllerCorrectOpdAndPharmacyRetailSaleBillFinanceDetailsRequest, DataAdministrationControllerCorrectPharmacyDisbursementSignsNativeRequest, DataAdministrationControllerCorrectPharmacyDisbursementSignsRequest, DataAdministrationControllerCorrectReturnWithoutTracingBillFinanceDetailsRequest, DataAdministrationControllerDetectWholeSaleBillsRequest, DataAdministrationControllerMakeRateFromPurchaseRateToSaleInTransferBillsRequest, DataAdministrationControllerMigrateInwardCreditCompanyBillsRequest, DataAdministrationControllerMigrateTransferBillItemFinanceDetailsRequest, DataAdministrationControllerNavigateToListMissingBillDeptNumberRequest, DataAdministrationControllerNavigateToListOpdBillsAndBillItemsFieldsRequest, DataAdministrationControllerPreviewBackfillBfdForRetailRateAdjustmentBillsRequest, DataAdministrationControllerPreviewBackfillBfdForStockAdjustmentBillsRequest, DataAdministrationControllerPreviewPharmacyDisbursementSignsCorrectionRequest, DataAdministrationControllerRemoveAllBillsAndBillItemsRequest, DataAdministrationControllerRemoveUnsedPharmaceuticalCategoriesRequest, DataAdministrationControllerRestBillNumberRequest, DataAdministrationControllerRetireAllBillRelatedDataRequest, DataAdministrationControllerRetireAllMembershipDataRequest, DataAdministrationControllerRetireAllPharmacyRelatedDataRequest, DataAdministrationControllerUpdateHistoricalStockDataRequest } from '../api/models';

@Component({
  selector: 'app-admin-functions',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" (change)="ajax_fromDate_dateSelect()" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" (change)="ajax_toDate_dateSelect()" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
      <button type="button" (click)="clearAllJpaCaches()" [disabled]="submitting()">Clear JPA Shared Cache</button>
      <button type="button" class="ui-button-danger m-1" (click)="correctCancellationAndRefundPaymentValues()" [disabled]="submitting()">Correct Payment Values</button>
      <span>{{ billController.output }}</span>
      <button type="button" class="ui-button-success m-1" (click)="addCompletedStateToBills()" [disabled]="submitting()">Add Completed State</button>
      <span>{{ billController.output }}</span>
      <button type="button" (click)="addWebUserCodesFromUserNames()" [disabled]="submitting()">Add WebUser Codes</button>
      <span>{{ webUserController.output }}</span>
      <button type="button" (click)="addStaffCodesFromUserCodes()" [disabled]="submitting()">Add Staff Codes</button>
      <span>{{ webUserController.output }}</span>
      <button type="button" (click)="addStaffStaffCodesFromCodes()" [disabled]="submitting()">Copy to StaffCode</button>
      <span>{{ webUserController.output }}</span>
      <button type="button" (click)="navigateToBillDeptIdEditor()" [disabled]="submitting()">Bill DeptId Editor</button>
      <button type="button" (click)="fixReferancesInPharmacyGrnReturns()" [disabled]="submitting()">Correct Reference Bill in GRN Returns</button>
      <span>{{ billController.output }}</span>
      <button type="button" (click)="correctBillFinanceDetailsSigns()" [disabled]="submitting()">Correct Finance Details Signs</button>
      <span>{{ dataAdministrationController.executionFeedback }}</span>
      <button type="button" (click)="updateHistoricalStockData()" [disabled]="submitting()">Update Historical Stock Data</button>
      <span>{{ dataAdministrationController.executionFeedback }}</span>
      <button type="button" class="ui-button-warning m-1" (click)="addFinancialDetailsForPharmacySaleBillsFromBillItemData()" [disabled]="submitting()">Calculate Finance Details </button>
      <span>{{ billController.output }}</span>
      <button type="button" class="ui-button-warning m-1" (click)="addFinancialDetailsForPharmacyPurchaseOrdersFromBillItemData()" [disabled]="submitting()">Calculate Finance Details </button>
      <span>{{ billController.output }}</span>
      <button type="button" (click)="correctReturnWithoutTracingBillFinanceDetails()" [disabled]="submitting()">Add Return Without Tracing Finance Details</button>
      <span>{{ dataAdministrationController.executionFeedback }}</span>
      <button type="button" (click)="correctInpatientDirectIssueBillFinanceDetails()" [disabled]="submitting()">Correct Inpatient Issue Finance Details</button>
      <span>{{ dataAdministrationController.executionFeedback }}</span>
      <button type="button" (click)="correctOpdAndPharmacyRetailSaleBillFinanceDetails()" [disabled]="submitting()">Correct OPD &amp; Retail Sale Finance Details</button>
      <span>{{ dataAdministrationController.executionFeedback }}</span>
      <button type="button" (click)="backfillBfdForPreToSettleAtCashierBills()" [disabled]="submitting()">Backfill Pre-Bill BFDs</button>
      <span>{{ dataAdministrationController.executionFeedback }}</span>
      <button type="button" (click)="previewBackfillBfdForStockAdjustmentBills()" [disabled]="submitting()">Preview Stock Adjustment BFDs</button>
      <button type="button" (click)="backfillBfdForStockAdjustmentBills()" [disabled]="submitting()">Backfill Stock Adjustment BFDs</button>
      <span>{{ dataAdministrationController.executionFeedback }}</span>
      <button type="button" (click)="previewBackfillBfdForRetailRateAdjustmentBills()" [disabled]="submitting()">Preview Retail Rate BFDs</button>
      <button type="button" (click)="backfillBfdForRetailRateAdjustmentBills()" [disabled]="submitting()">Backfill Retail Rate Adjustment BFDs</button>
      <span>{{ dataAdministrationController.executionFeedback }}</span>
      <button type="button" class="ui-button-info m-1" (click)="assignPharmacyDepartmentTypeToPharmaceuticalItems()" [disabled]="submitting()">Assign Pharmacy Department Type</button>
      <span>{{ billController.output }}</span>
      <button type="button" class="ui-button-success m-1" (click)="migrateTransferBillItemFinanceDetails()" [disabled]="submitting()">Migrate Transfer Finance Details</button>
      <span>{{ dataAdministrationController.executionFeedback }}</span>
      <button type="button" (click)="migrateInwardCreditCompanyBills()" [disabled]="submitting()">Migrate Inward CC Bills</button>
      <span>{{ dataAdministrationController.executionFeedback }}</span>
      <button type="button" (click)="correctPharmacyDisbursementSigns()" [disabled]="submitting()">Correct Signs (Legacy)</button>
      <span>{{ dataAdministrationController.executionFeedback }}</span>
      <button type="button" (click)="previewPharmacyDisbursementSignsCorrection()" [disabled]="submitting()">Preview</button>
      <button type="button" (click)="correctPharmacyDisbursementSignsNative()" [disabled]="submitting()">Correct Signs (Fast)</button>
      <span>{{ dataAdministrationController.executionFeedback }}</span>
      <button type="button" (click)="correctDirectIssueInwardMedicineCancellationStockValues()" [disabled]="submitting()">Correct DIIM Cancellation Signs</button>
      <span>{{ displayValues.executionFeedback }}</span>
      <button type="button" (click)="addMissingBillTypeAtomics()" [disabled]="submitting()">Add Bill Type Atomics</button>
      <button type="button" (click)="fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS()" [disabled]="submitting()">FIX Gross Total in PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS Bills</button>
      <button type="button" (click)="fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY()" [disabled]="submitting()">FIX Gross Total in PHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY Bills</button>
      <button type="button" (click)="correctBillItemRatesInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY()" [disabled]="submitting()">Correct Bill Item Rates in PHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY Bills</button>
      <button type="button" (click)="convertPharmaceuticalBillItemReferanceFromErronouslyRecordedPharmacyRetailSaleCancellationPreBillToPharmacyRetailSalePreBillForAllBills()" [disabled]="submitting()">Fix All Pharmaceutical BillItem Reference for All PHARMACY_RETAIL_SALE_CANCELLED Bills</button>
      <button type="button" (click)="correctBillItemRatesInDIRECT_ISSUE_INWARD_MEDICINE_RETURN()" [disabled]="submitting()">Correct Bill Item Rates in DIRECT_ISSUE_INWARD_MEDICINE_RETURN Bills</button>
      <button type="button" (click)="addMissingBillTimeData()" [disabled]="submitting()">Fix Missing Bill Time Data</button>
      <button type="button" (click)="addMissingBackwordReferancesForShiftStartBills()" [disabled]="submitting()">Add Handover Accept Bill Referance to Handover Create Bill</button>
      <button type="button" (click)="retireAllMembershipData()" [disabled]="submitting()">Delete All Memberships </button>
      <button type="button" (click)="retireAllMembershipData()" [disabled]="submitting()">Delete All Patient Investigation Related Data </button>
      <button type="button" (click)="retireAllBillRelatedData()" [disabled]="submitting()">Delete All Bill Related Data </button>
      <button type="button" (click)="retireAllPharmacyRelatedData()" [disabled]="submitting()">Delete All Pharmacy Related Data </button>
      <button type="button" (click)="navigateToListOpdBillsAndBillItemsFields()" [disabled]="submitting()">Missing Bill Items</button>
      <button type="button" (click)="makeAllItemsToAllowDiscounts()" [disabled]="submitting()">Make All OPD Services and Investigations to Allow Discounts</button>
      <button type="button" (click)="addMissingPaymentDates()" [disabled]="submitting()">Add Missing Payment Dates</button>
      <button type="button" (click)="addMissingRefundStatusForCcRefunds()" [disabled]="submitting()">Add Missing Refund Status to CC Bills</button>
      <button type="button" (click)="addMissingValuesForCcCancellationBillItems()" [disabled]="submitting()">Add Missing CC Fees Bills</button>
      <button type="button" (click)="navigateToListMissingBillDeptNumber()" [disabled]="submitting()">Missing Bill Number (Dept Bill Number)</button>
      <button type="button" (click)="addBillFeesToProfessionalCancelBills()" [disabled]="submitting()">1. Add bill fees to professional fee cancel bills</button>
      <button type="button" (click)="removeAllBillsAndBillItems()" [disabled]="submitting()">2. Remove All Bills with Bill Items</button>
      <button type="button" (click)="restBillNumber()" [disabled]="submitting()">3. Reset Bill Number</button>
      <button type="button" (click)="makeRateFromPurchaseRateToSaleInTransferBills()" [disabled]="submitting()">4. Make Rate From Purchase Rate To Sale In Transfer Bills</button>
      <button type="button" (click)="removeUnsedPharmaceuticalCategories()" [disabled]="submitting()">5. Remove Unused Pharmaceutical Categories</button>
      <button type="button" (click)="addWholesalePrices()" [disabled]="submitting()">7. Add Wholesale Prices</button>
      <button type="button" (click)="detectWholeSaleBills()" [disabled]="submitting()">8. Convert Sale Bills to Wholesale Bills</button>
      <button type="button" (click)="addInstitutionToInvestigationsWithoutInstitution()" [disabled]="submitting()">11. Add Institutions to Investigations without Institution</button>
      <button type="button" (click)="updateStaffShiftWithoutRoster()" [disabled]="submitting()">12. Update Staff Shift Without Roster</button>
      <button type="button" (click)="correctHistoricalOpdBillingFees()" [disabled]="submitting()">Check Affected Bills</button>
      <div class="ui-messages ui-widget" aria-live="polite" id="msgCheckHistorical">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span></li></ul>
          </div>
        }
      </div>
      <!-- TODO(widget): p:command bound to executeHistoricalOpdBillingFeesCorrection not emitted: command_script_not_carried:onclick -->
      <div class="ui-messages ui-widget" aria-live="polite" id="msgExecuteHistorical">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span></li></ul>
          </div>
        }
      </div>
      <button type="button" (click)="correctCustomDateRangeBillingFees()" [disabled]="submitting()">Check Custom Range</button>
      <div class="ui-messages ui-widget" aria-live="polite" id="msgCheckCustomRange">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span></li></ul>
          </div>
        }
      </div>
      <!-- TODO(widget): p:command bound to executeCustomDateRangeBillingFeesCorrection not emitted: command_script_not_carried:onclick -->
      <div class="ui-messages ui-widget" aria-live="polite" id="msgExecuteCustomRange">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span></li></ul>
          </div>
        }
      </div>
      <!-- TODO(widget): p:command bound to dischargeOldDuplicateEncounters not emitted: command_script_not_carried:onclick -->
      <div class="ui-messages ui-widget" aria-live="polite">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span></li></ul>
          </div>
        }
      </div>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="staleEncounterDays" type="text" formControlName="staleEncounterDays" />
      <!-- TODO(widget-attributes): attributes bound to staleEncounterDays not reproduced: size -->
      <!-- TODO(widget): p:command bound to dischargeStaleEncounters not emitted: command_script_not_carried:onclick -->
      <div class="ui-messages ui-widget" aria-live="polite">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span></li></ul>
          </div>
        }
      </div>
      <!-- TODO(widget): p:command bound to markStaleHandoverCreateBillsAsCompleted not emitted: command_script_not_carried:onclick -->
      <span>{{ dataAdministrationController.executionFeedback }}</span>
      <button type="button" routerLink="/change-categories">change-categories</button>
      <button type="button" routerLink="/channel-report-agent-referece-book-bulk-delete">channel-report-agent-referece-book-bulk-delete</button>
      <button type="button" routerLink="/inward-search-service-with-payment-methord">inward-search-service-with-payment-methord</button>
      <button type="button" routerLink="/retire-payments-for-individual-opd-bills">retire-payments-for-individual-opd-bills</button>
      <!-- TODO(p:commandButton event=action update=&#64;form) bound to dataAdministrationController.correctHistoricalOpdBillingFees: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:commandButton event=action onclick=return confirm(&#39;This will modify bill-level fee data for thousands of historical bills. Continue?&#39;); update=&#64;form) bound to dataAdministrationController.executeHistoricalOpdBillingFeesCorrection: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:commandButton event=action update=&#64;form) bound to dataAdministrationController.correctCustomDateRangeBillingFees: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:commandButton event=action onclick=return confirm(&#39;This will modify bill-level fee data for bills in the selected date range. Continue?&#39;); update=&#64;form) bound to dataAdministrationController.executeCustomDateRangeBillingFeesCorrection: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:commandButton event=action onclick=return confirm(&#39;This will discharge all but the latest undischarged encounter per room. Continue?&#39;); update=&#64;form) bound to dataAdministrationController.dischargeOldDuplicateEncounters: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:commandButton event=action onclick=return confirm(&#39;This will discharge all undischarged encounters older than the specified days. Continue?&#39;); update=&#64;form) bound to dataAdministrationController.dischargeStaleEncounters: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:commandButton event=action onclick=return confirm(&#39;This will mark all stale handover create bills (from already-closed shifts) as completed. Continue?&#39;); update=&#64;form) bound to dataAdministrationController.markStaleHandoverCreateBillsAsCompleted: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class AdminFunctionsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { executionFeedback: string } = { executionFeedback: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    staleEncounterDays: [0],
  });


  protected billController: { output: string | null } = { output: null };

  protected dataAdministrationController: { fromDate: string | null; toDate: string | null; executionFeedback: string | null; staleEncounterDays: number | null } = { fromDate: null, toDate: null, executionFeedback: null, staleEncounterDays: null };

  protected webUserController: { output: string | null } = { output: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    private readonly billControllerApi: BillControllerApi,
    private readonly billDeptIdEditorControllerApi: BillDeptIdEditorControllerApi,
    private readonly dataAdministrationControllerApi: DataAdministrationControllerApi,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly paymentControllerApi: PaymentControllerApi,
    private readonly pharmacySummaryReportControllerApi: PharmacySummaryReportControllerApi,
    private readonly staffShiftControllerApi: StaffShiftControllerApi,
    private readonly webUserControllerApi: WebUserControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.dataAdministrationControllerApi.getFromDate().subscribe({
      next: (value) => { this.dataAdministrationController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('dataAdministrationController.fromDate', error); },
    });
    this.dataAdministrationControllerApi.getToDate().subscribe({
      next: (value) => { this.dataAdministrationController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('dataAdministrationController.toDate', error); },
    });
    this.billControllerApi.getOutput().subscribe({
      next: (value) => { this.billController.output = value;  },
      error: (error: unknown) => { console.error('billController.output', error); },
    });
    this.webUserControllerApi.getOutput().subscribe({
      next: (value) => { this.webUserController.output = value;  },
      error: (error: unknown) => { console.error('webUserController.output', error); },
    });
    this.dataAdministrationControllerApi.getExecutionFeedback().subscribe({
      next: (value) => { this.dataAdministrationController.executionFeedback = value;  },
      error: (error: unknown) => { console.error('dataAdministrationController.executionFeedback', error); },
    });
    this.dataAdministrationControllerApi.getStaleEncounterDays().subscribe({
      next: (value) => { this.dataAdministrationController.staleEncounterDays = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.staleEncounterDays */ },
      error: (error: unknown) => { console.error('dataAdministrationController.staleEncounterDays', error); },
    });
  }

  protected clearAllJpaCaches(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerClearAllJpaCachesRequest;
    this.dataAdministrationControllerApi.clearAllJpaCaches(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('clearAllJpaCaches', error);
        this.submitting.set(false);
      },
    });
  }

  protected correctCancellationAndRefundPaymentValues(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerCorrectCancellationAndRefundPaymentValuesRequest;
    this.dataAdministrationControllerApi.correctCancellationAndRefundPaymentValues(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('correctCancellationAndRefundPaymentValues', error);
        this.submitting.set(false);
      },
    });
  }

  protected addCompletedStateToBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerAddCompletedStateToBillsRequest;
    this.dataAdministrationControllerApi.addCompletedStateToBills(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addCompletedStateToBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected addWebUserCodesFromUserNames(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webUserControllerApi.addWebUserCodesFromUserNames().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addWebUserCodesFromUserNames', error);
        this.submitting.set(false);
      },
    });
  }

  protected addStaffCodesFromUserCodes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webUserControllerApi.addStaffCodesFromUserCodes().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addStaffCodesFromUserCodes', error);
        this.submitting.set(false);
      },
    });
  }

  protected addStaffStaffCodesFromCodes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webUserControllerApi.addStaffStaffCodesFromCodes().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addStaffStaffCodesFromCodes', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBillDeptIdEditor(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billDeptIdEditorControllerApi.navigateToBillDeptIdEditor().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/bill-deptid-editor');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToBillDeptIdEditor', error);
        this.submitting.set(false);
      },
    });
  }

  protected fixReferancesInPharmacyGrnReturns(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billControllerApi.fixReferancesInPharmacyGrnReturns().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fixReferancesInPharmacyGrnReturns', error);
        this.submitting.set(false);
      },
    });
  }

  protected correctBillFinanceDetailsSigns(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerCorrectBillFinanceDetailsSignsRequest;
    this.dataAdministrationControllerApi.correctBillFinanceDetailsSigns(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('correctBillFinanceDetailsSigns', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateHistoricalStockData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerUpdateHistoricalStockDataRequest;
    this.dataAdministrationControllerApi.updateHistoricalStockData(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('updateHistoricalStockData', error);
        this.submitting.set(false);
      },
    });
  }

  protected addFinancialDetailsForPharmacySaleBillsFromBillItemData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySummaryReportControllerApi.addFinancialDetailsForPharmacySaleBillsFromBillItemData().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addFinancialDetailsForPharmacySaleBillsFromBillItemData', error);
        this.submitting.set(false);
      },
    });
  }

  protected addFinancialDetailsForPharmacyPurchaseOrdersFromBillItemData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySummaryReportControllerApi.addFinancialDetailsForPharmacyPurchaseOrdersFromBillItemData().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addFinancialDetailsForPharmacyPurchaseOrdersFromBillItemData', error);
        this.submitting.set(false);
      },
    });
  }

  protected correctReturnWithoutTracingBillFinanceDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerCorrectReturnWithoutTracingBillFinanceDetailsRequest;
    this.dataAdministrationControllerApi.correctReturnWithoutTracingBillFinanceDetails(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('correctReturnWithoutTracingBillFinanceDetails', error);
        this.submitting.set(false);
      },
    });
  }

  protected correctInpatientDirectIssueBillFinanceDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerCorrectInpatientDirectIssueBillFinanceDetailsRequest;
    this.dataAdministrationControllerApi.correctInpatientDirectIssueBillFinanceDetails(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('correctInpatientDirectIssueBillFinanceDetails', error);
        this.submitting.set(false);
      },
    });
  }

  protected correctOpdAndPharmacyRetailSaleBillFinanceDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerCorrectOpdAndPharmacyRetailSaleBillFinanceDetailsRequest;
    this.dataAdministrationControllerApi.correctOpdAndPharmacyRetailSaleBillFinanceDetails(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('correctOpdAndPharmacyRetailSaleBillFinanceDetails', error);
        this.submitting.set(false);
      },
    });
  }

  protected backfillBfdForPreToSettleAtCashierBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerBackfillBfdForPreToSettleAtCashierBillsRequest;
    this.dataAdministrationControllerApi.backfillBfdForPreToSettleAtCashierBills(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('backfillBfdForPreToSettleAtCashierBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected previewBackfillBfdForStockAdjustmentBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerPreviewBackfillBfdForStockAdjustmentBillsRequest;
    this.dataAdministrationControllerApi.previewBackfillBfdForStockAdjustmentBills(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('previewBackfillBfdForStockAdjustmentBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected backfillBfdForStockAdjustmentBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerBackfillBfdForStockAdjustmentBillsRequest;
    this.dataAdministrationControllerApi.backfillBfdForStockAdjustmentBills(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('backfillBfdForStockAdjustmentBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected previewBackfillBfdForRetailRateAdjustmentBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerPreviewBackfillBfdForRetailRateAdjustmentBillsRequest;
    this.dataAdministrationControllerApi.previewBackfillBfdForRetailRateAdjustmentBills(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('previewBackfillBfdForRetailRateAdjustmentBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected backfillBfdForRetailRateAdjustmentBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerBackfillBfdForRetailRateAdjustmentBillsRequest;
    this.dataAdministrationControllerApi.backfillBfdForRetailRateAdjustmentBills(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('backfillBfdForRetailRateAdjustmentBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected assignPharmacyDepartmentTypeToPharmaceuticalItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerAssignPharmacyDepartmentTypeToPharmaceuticalItemsRequest;
    this.dataAdministrationControllerApi.assignPharmacyDepartmentTypeToPharmaceuticalItems(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('assignPharmacyDepartmentTypeToPharmaceuticalItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected migrateTransferBillItemFinanceDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerMigrateTransferBillItemFinanceDetailsRequest;
    this.dataAdministrationControllerApi.migrateTransferBillItemFinanceDetails(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('migrateTransferBillItemFinanceDetails', error);
        this.submitting.set(false);
      },
    });
  }

  protected migrateInwardCreditCompanyBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerMigrateInwardCreditCompanyBillsRequest;
    this.dataAdministrationControllerApi.migrateInwardCreditCompanyBills(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('migrateInwardCreditCompanyBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected correctPharmacyDisbursementSigns(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerCorrectPharmacyDisbursementSignsRequest;
    this.dataAdministrationControllerApi.correctPharmacyDisbursementSigns(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('correctPharmacyDisbursementSigns', error);
        this.submitting.set(false);
      },
    });
  }

  protected previewPharmacyDisbursementSignsCorrection(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerPreviewPharmacyDisbursementSignsCorrectionRequest;
    this.dataAdministrationControllerApi.previewPharmacyDisbursementSignsCorrection(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('previewPharmacyDisbursementSignsCorrection', error);
        this.submitting.set(false);
      },
    });
  }

  protected correctPharmacyDisbursementSignsNative(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerCorrectPharmacyDisbursementSignsNativeRequest;
    this.dataAdministrationControllerApi.correctPharmacyDisbursementSignsNative(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('correctPharmacyDisbursementSignsNative', error);
        this.submitting.set(false);
      },
    });
  }

  protected correctDirectIssueInwardMedicineCancellationStockValues(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerCorrectDirectIssueInwardMedicineCancellationStockValuesRequest;
    this.dataAdministrationControllerApi.correctDirectIssueInwardMedicineCancellationStockValues(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('correctDirectIssueInwardMedicineCancellationStockValues', error);
        this.submitting.set(false);
      },
    });
  }

  protected addMissingBillTypeAtomics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billControllerApi.addMissingBillTypeAtomics().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addMissingBillTypeAtomics', error);
        this.submitting.set(false);
      },
    });
  }

  protected fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billControllerApi.fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS', error);
        this.submitting.set(false);
      },
    });
  }

  protected fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billControllerApi.fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY', error);
        this.submitting.set(false);
      },
    });
  }

  protected correctBillItemRatesInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billControllerApi.correctBillItemRatesInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('correctBillItemRatesInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY', error);
        this.submitting.set(false);
      },
    });
  }

  protected convertPharmaceuticalBillItemReferanceFromErronouslyRecordedPharmacyRetailSaleCancellationPreBillToPharmacyRetailSalePreBillForAllBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billControllerApi.convertPharmaceuticalBillItemReferanceFromErronouslyRecordedPharmacyRetailSaleCancellationPreBillToPharmacyRetailSalePreBillForAllBills().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('convertPharmaceuticalBillItemReferanceFromErronouslyRecordedPharmacyRetailSaleCancellationPreBillToPharmacyRetailSalePreBillForAllBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected correctBillItemRatesInDIRECT_ISSUE_INWARD_MEDICINE_RETURN(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billControllerApi.correctBillItemRatesInDIRECT_ISSUE_INWARD_MEDICINE_RETURN().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('correctBillItemRatesInDIRECT_ISSUE_INWARD_MEDICINE_RETURN', error);
        this.submitting.set(false);
      },
    });
  }

  protected addMissingBillTimeData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.addMissingBillTimeData().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addMissingBillTimeData', error);
        this.submitting.set(false);
      },
    });
  }

  protected addMissingBackwordReferancesForShiftStartBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.addMissingBackwordReferancesForShiftStartBills().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addMissingBackwordReferancesForShiftStartBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected retireAllMembershipData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerRetireAllMembershipDataRequest;
    this.dataAdministrationControllerApi.retireAllMembershipData(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('retireAllMembershipData', error);
        this.submitting.set(false);
      },
    });
  }

  protected retireAllBillRelatedData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerRetireAllBillRelatedDataRequest;
    this.dataAdministrationControllerApi.retireAllBillRelatedData(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('retireAllBillRelatedData', error);
        this.submitting.set(false);
      },
    });
  }

  protected retireAllPharmacyRelatedData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerRetireAllPharmacyRelatedDataRequest;
    this.dataAdministrationControllerApi.retireAllPharmacyRelatedData(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('retireAllPharmacyRelatedData', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListOpdBillsAndBillItemsFields(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerNavigateToListOpdBillsAndBillItemsFieldsRequest;
    this.dataAdministrationControllerApi.navigateToListOpdBillsAndBillItemsFields(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/opd-bills-and-bill-items');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToListOpdBillsAndBillItemsFields', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeAllItemsToAllowDiscounts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.makeAllItemsToAllowDiscounts().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('makeAllItemsToAllowDiscounts', error);
        this.submitting.set(false);
      },
    });
  }

  protected addMissingPaymentDates(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.paymentControllerApi.addMissingPaymentDates().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addMissingPaymentDates', error);
        this.submitting.set(false);
      },
    });
  }

  protected addMissingRefundStatusForCcRefunds(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billControllerApi.addMissingRefundStatusForCcRefunds().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addMissingRefundStatusForCcRefunds', error);
        this.submitting.set(false);
      },
    });
  }

  protected addMissingValuesForCcCancellationBillItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billControllerApi.addMissingValuesForCcCancellationBillItems().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addMissingValuesForCcCancellationBillItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListMissingBillDeptNumber(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerNavigateToListMissingBillDeptNumberRequest;
    this.dataAdministrationControllerApi.navigateToListMissingBillDeptNumber(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/fill-missing-dept-bill-number');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToListMissingBillDeptNumber', error);
        this.submitting.set(false);
      },
    });
  }

  protected addBillFeesToProfessionalCancelBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerAddBillFeesToProfessionalCancelBillsRequest;
    this.dataAdministrationControllerApi.addBillFeesToProfessionalCancelBills(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addBillFeesToProfessionalCancelBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected removeAllBillsAndBillItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerRemoveAllBillsAndBillItemsRequest;
    this.dataAdministrationControllerApi.removeAllBillsAndBillItems(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('removeAllBillsAndBillItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected restBillNumber(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerRestBillNumberRequest;
    this.dataAdministrationControllerApi.restBillNumber(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('restBillNumber', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeRateFromPurchaseRateToSaleInTransferBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerMakeRateFromPurchaseRateToSaleInTransferBillsRequest;
    this.dataAdministrationControllerApi.makeRateFromPurchaseRateToSaleInTransferBills(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('makeRateFromPurchaseRateToSaleInTransferBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected removeUnsedPharmaceuticalCategories(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerRemoveUnsedPharmaceuticalCategoriesRequest;
    this.dataAdministrationControllerApi.removeUnsedPharmaceuticalCategories(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('removeUnsedPharmaceuticalCategories', error);
        this.submitting.set(false);
      },
    });
  }

  protected addWholesalePrices(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerAddWholesalePricesRequest;
    this.dataAdministrationControllerApi.addWholesalePrices(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addWholesalePrices', error);
        this.submitting.set(false);
      },
    });
  }

  protected detectWholeSaleBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerDetectWholeSaleBillsRequest;
    this.dataAdministrationControllerApi.detectWholeSaleBills(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('detectWholeSaleBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected addInstitutionToInvestigationsWithoutInstitution(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerAddInstitutionToInvestigationsWithoutInstitutionRequest;
    this.dataAdministrationControllerApi.addInstitutionToInvestigationsWithoutInstitution(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addInstitutionToInvestigationsWithoutInstitution', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateStaffShiftWithoutRoster(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffShiftControllerApi.updateStaffShiftWithoutRoster().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('updateStaffShiftWithoutRoster', error);
        this.submitting.set(false);
      },
    });
  }

  protected correctHistoricalOpdBillingFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerCorrectHistoricalOpdBillingFeesRequest;
    this.dataAdministrationControllerApi.correctHistoricalOpdBillingFees(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('correctHistoricalOpdBillingFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected correctCustomDateRangeBillingFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, staleEncounterDays: this.form.getRawValue().staleEncounterDays, toDate: this.form.getRawValue().toDate } as unknown as DataAdministrationControllerCorrectCustomDateRangeBillingFeesRequest;
    this.dataAdministrationControllerApi.correctCustomDateRangeBillingFees(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('correctCustomDateRangeBillingFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_fromDate_dateSelect(): void {
    if (this.form.controls['fromDate'].invalid) {
      this.form.controls['fromDate'].markAsTouched();
      return;
    }
  }

  protected ajax_toDate_dateSelect(): void {
    if (this.form.controls['toDate'].invalid) {
      this.form.controls['toDate'].markAsTouched();
      return;
    }
  }
}
