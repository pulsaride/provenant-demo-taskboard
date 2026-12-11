import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { DialogHost } from '../ui/dialog-host';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { AdmissionPatientChangeControllerApi } from '../api/admission-patient-change-controller.api';
import { AgentAndCcPaymentControllerApi } from '../api/agent-and-cc-payment-controller.api';
import { AiChatControllerApi } from '../api/ai-chat-controller.api';
import { ApiKeyControllerApi } from '../api/api-key-controller.api';
import { AppointmentControllerApi } from '../api/appointment-controller.api';
import { BhtEditControllerApi } from '../api/bht-edit-controller.api';
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { BillBhtControllerApi } from '../api/bill-bht-controller.api';
import { BillPackageControllerApi } from '../api/bill-package-controller.api';
import { BillSearchApi } from '../api/bill-search.api';
import { BookingControllerApi } from '../api/booking-controller.api';
import { BookingControllerViewScopeApi } from '../api/booking-controller-view-scope.api';
import { BookingControllerViewScopeMonthApi } from '../api/booking-controller-view-scope-month.api';
import { CashierReportControllerApi } from '../api/cashier-report-controller.api';
import { ClientPortalStaffRegistrationControllerApi } from '../api/client-portal-staff-registration-controller.api';
import { ClinicControllerApi } from '../api/clinic-controller.api';
import { CollectingCentreSelfCommonControllerApi } from '../api/collecting-centre-self-common-controller.api';
import { DataAdministrationControllerApi } from '../api/data-administration-controller.api';
import { DirectIssueReturnRequestControllerApi } from '../api/direct-issue-return-request-controller.api';
import { EmrControllerApi } from '../api/emr-controller.api';
import { FeeControllerApi } from '../api/fee-controller.api';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';
import { FormFormatControllerApi } from '../api/form-format-controller.api';
import { InpatientPackageAdmissionControllerApi } from '../api/inpatient-package-admission-controller.api';
import { InpatientPharmacyItemMovementControllerApi } from '../api/inpatient-pharmacy-item-movement-controller.api';
import { InstitutionControllerApi } from '../api/institution-controller.api';
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { InwardAdditionalChargeControllerApi } from '../api/inward-additional-charge-controller.api';
import { InwardLaboratoryControllerApi } from '../api/inward-laboratory-controller.api';
import { InwardProfessionalBillControllerApi } from '../api/inward-professional-bill-controller.api';
import { InwardReportControllerBhtApi } from '../api/inward-report-controller-bht.api';
import { InwardReservationControllerApi } from '../api/inward-reservation-controller.api';
import { InwardTimedItemControllerApi } from '../api/inward-timed-item-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { LaboratoryDoctorDashboardControllerApi } from '../api/laboratory-doctor-dashboard-controller.api';
import { LaboratoryManagementControllerApi } from '../api/laboratory-management-controller.api';
import { MedicationAdministrationStockSettlementControllerApi } from '../api/medication-administration-stock-settlement-controller.api';
import { MembershipControllerApi } from '../api/membership-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { OpdBillControllerApi } from '../api/opd-bill-controller.api';
import { OpdOrderControllerApi } from '../api/opd-order-controller.api';
import { OpdPreBillControllerApi } from '../api/opd-pre-bill-controller.api';
import { OpdPreSettleControllerApi } from '../api/opd-pre-settle-controller.api';
import { OpdTokenControllerApi } from '../api/opd-token-controller.api';
import { OpticianControllerApi } from '../api/optician-controller.api';
import { PastBookingControllerApi } from '../api/past-booking-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';
import { PatientTransferControllerApi } from '../api/patient-transfer-controller.api';
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';
import { PharmacyPurchaseControllerApi } from '../api/pharmacy-purchase-controller.api';
import { PharmacyReturnFromWardReceiveControllerApi } from '../api/pharmacy-return-from-ward-receive-controller.api';
import { PharmacySaleBhtControllerApi } from '../api/pharmacy-sale-bht-controller.api';
import { PharmacySaleForCashierControllerApi } from '../api/pharmacy-sale-for-cashier-controller.api';
import { ProcessControllerApi } from '../api/process-controller.api';
import { ReportControllerApi } from '../api/report-controller.api';
import { ReportsTransferApi } from '../api/reports-transfer.api';
import { RequestControllerApi } from '../api/request-controller.api';
import { RetailSaleForCashierNativeSqlControllerApi } from '../api/retail-sale-for-cashier-native-sql-controller.api';
import { RetailSaleNativeSqlControllerApi } from '../api/retail-sale-native-sql-controller.api';
import { RoomChangeControllerApi } from '../api/room-change-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';
import { StaffAdditionalFormControllerApi } from '../api/staff-additional-form-controller.api';
import { StaffControllerApi } from '../api/staff-controller.api';
import { StaffSalaryControllerApi } from '../api/staff-salary-controller.api';
import { StaffShiftControllerApi } from '../api/staff-shift-controller.api';
import { SupplierPaymentControllerApi } from '../api/supplier-payment-controller.api';
import { SurgeryBillControllerApi } from '../api/surgery-bill-controller.api';
import { TheatreDashboardControllerApi } from '../api/theatre-dashboard-controller.api';
import { ThemeControllerApi } from '../api/theme-controller.api';
import { TokenControllerApi } from '../api/token-controller.api';
import { TransferIssueControllerApi } from '../api/transfer-issue-controller.api';
import { TwoFactorAuthControllerApi } from '../api/two-factor-auth-controller.api';
import { UserNotificationControllerApi } from '../api/user-notification-controller.api';
import { VersionControllerApi } from '../api/version-controller.api';
import { WardPharmacyBhtIssueReceiveControllerApi } from '../api/ward-pharmacy-bht-issue-receive-controller.api';
import { WardPharmacyReturnToPharmacyControllerApi } from '../api/ward-pharmacy-return-to-pharmacy-controller.api';
import { WebUserControllerApi } from '../api/web-user-controller.api';
import { WorkingTimeControllerApi } from '../api/working-time-controller.api';
import { BillPackageControllerNavigateToSearchOpdPackageBillsRequest, PatientControllerToAddNewPatientRequest, SessionControllerLoggedSiteView } from '../api/models';

@Component({
  selector: 'app-menu',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form">
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): remote_command_not_carried -->
      <!-- TODO(ui_text): panel_group_attribute:id -->
      <!-- TODO(ui_text): conditional_rendering:implicit_object_not_mapped -->
      <div id="notifFloatBar">
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(widget): p:badge bound to unseenCount not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToRecivedNotification()" [disabled]="submitting()">navigateToRecivedNotification</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
      </div>
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <div class="ui-menu ui-menubar ui-widget ui-widget-content ui-corner-all ui-helper-clearfix">
        <!-- TODO(ui_text): menubar_widget_behaviour_not_carried -->
        <ul class="ui-menu-list ui-helper-reset">
          <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <!-- TODO(ui_text): layout_id_not_carried -->
          <li class="ui-menuitem ui-menu-parent">
            <details>
              <summary><span class="fa fa-fw fa-user-md"></span></summary>
              <ul class="ui-menu-list">
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup &amp; Registration</button>
                </li>
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToCreateNewOpdToken()" [disabled]="submitting()">OPD Token</button>
                </li>
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToOpdQueue()" [disabled]="submitting()">OPD Queue</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <!-- TODO(ui_text): layout_id_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-fw fa-file-invoice-dollar"></span><span class="ui-menuitem-text">Billing</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToNewOpdBill()" [disabled]="submitting()">OPD Billing</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToNewOpdOrder()" [disabled]="submitting()">OPD Ordering</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToBillingForCashierFromMenu()" [disabled]="submitting()">Billing for Cashier</button>
                        <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Billing for Cashier</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToCollectingCenterBillingromMenu()" [disabled]="submitting()">Collecting Centre Billing </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="clearBillValues()" [disabled]="submitting()">Package Billing</button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): layout_id_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-cash-register"></span><span class="ui-menuitem-text">Cashier</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToScanBills()" [disabled]="submitting()">Scan Bills</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToSettleOpdPreBills()" [disabled]="submitting()">Accept Payments for OPD Batch Bills</button>
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Accept Payments for OPD Batch Bills</button>
                      </li>
                      <button type="button" (click)="makeListNull()" [disabled]="submitting()">Accept Payment for OPD Batch Bills</button>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Accept Payments for Pharmacy Bills</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Refunds</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Refunds for OPD Bills</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Refunds for Pharmacy Bills</button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <!-- TODO(ui_text): layout_id_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-search"></span><span class="ui-menuitem-text">Search</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToSearchOpdBills()" [disabled]="submitting()">OPD Bill Search </button>
                        <button type="button" (click)="clearBillList()" [disabled]="submitting()">OPD Bill Search</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">OPD Bill Item Search </button>
                      </li>
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToSearchOpdPackageBills()" [disabled]="submitting()">OPD Package Bill Search </button>
                        <button type="button" (click)="clearBillList()" [disabled]="submitting()">OPD Package Bill Search</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Collecting Centre Bill Search </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="clear()" [disabled]="submitting()">Bills To Pay Search </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="clear()" [disabled]="submitting()">Credit Paid Bill Search </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="clear()" [disabled]="submitting()">Credit Paid Bills with OPD Bill Search </button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <!-- TODO(ui_text): layout_id_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-fw fa-file-invoice-dollar"></span><span class="ui-menuitem-text">Doctors</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToMarkIn()" [disabled]="submitting()">Mark In</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToListCurrentWorkTimes()" [disabled]="submitting()">Mark Out</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToListWorkTimes()" [disabled]="submitting()">Working Times</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigatetoOPDLabReportByMenu()" [disabled]="submitting()">Lab Report Print</button>
                </li>
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToOpdAnalytics()" [disabled]="submitting()">OPD Analytics </button>
                </li>
                <button type="button" (click)="navigateToOpdAnalyticsIndex()" [disabled]="submitting()">Analytics</button>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToFinancialTransactionIndex()" [disabled]="submitting()">Financial Transaction Manager </button>
                </li>
              </ul>
            </details>
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <!-- TODO(ui_text): layout_id_not_carried -->
          <li class="ui-menuitem ui-menu-parent">
            <details>
              <summary><span class="fa fa-fw fa-id-card"></span></summary>
              <ul class="ui-menu-list">
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToAddNewIndividualMembership()" [disabled]="submitting()">Add Member</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToSearchIndividualMembership()" [disabled]="submitting()">Search Members</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToAddNewFamilyMembership()" [disabled]="submitting()">Add Family</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToSearchFamilyMembership()" [disabled]="submitting()">Search Families</button>
                </li>
                <li class="ui-menuitem ui-separator"></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToAddNewCorporateMembership()" [disabled]="submitting()">Add Corporate Member</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToSearchCorporateMembership()" [disabled]="submitting()">Search Corporate Members</button>
                </li>
                <li class="ui-menuitem ui-separator"></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToMembershipAnalyticsIndex()" [disabled]="submitting()">Analytics</button>
                </li>
              </ul>
            </details>
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <!-- TODO(ui_text): layout_id_not_carried -->
          <li class="ui-menuitem ui-menu-parent">
            <details>
              <summary><span class="fa fa-fw fa-bed"></span></summary>
              <ul class="ui-menu-list">
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-sign-in-alt"></span><span class="ui-menuitem-text">Admissions</span></summary>
                    <ul class="ui-menu-list">
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigatePatientAdmit()" [disabled]="submitting()">Patient Admit </button>
                      </li>
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup &amp; Registration </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="prepereForNew()" [disabled]="submitting()">Edit Admission Details </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToChangeAdmissionPatient()" [disabled]="submitting()">Change Patient for Admission </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToPackageAdmitFromMenu()" [disabled]="submitting()">Package Admission </button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-calendar-plus"></span><span class="ui-menuitem-text">Appointment</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToInwardAppointmentFromMenu()" [disabled]="submitting()">Add Appointment </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToAppointmentAdminFromMenu()" [disabled]="submitting()">Appointment admission </button>
                      </li>
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeNull()" [disabled]="submitting()">Manage Appointment </button>
                        <button type="button" (click)="navigateToSearchAppointmentsListFromMenu()" [disabled]="submitting()">Manage Appointment</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToReservationCalendarFromMenu()" [disabled]="submitting()">Room Reservations </button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-door-open"></span><span class="ui-menuitem-text">Room</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToRoomOccupancy()" [disabled]="submitting()">Room Occupancy </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToBedBoard()" [disabled]="submitting()">Bed Board </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToRoomVacancy()" [disabled]="submitting()">Room Vacancy </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToAdmitRoomFromMenu()" [disabled]="submitting()">Admit Room </button>
                        <button type="button" (click)="recreate()" [disabled]="submitting()">Admit Room</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToRoomChange()" [disabled]="submitting()">Room Change (Deprecated) </button>
                        <button type="button" (click)="recreate()" [disabled]="submitting()">Room Change (Deprecated)</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToGuardianRoomChange()" [disabled]="submitting()">Guardian Room Change (Deprecated) </button>
                        <button type="button" (click)="recreate()" [disabled]="submitting()">Guardian Room Change (Deprecated)</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToInitiateTransfer()" [disabled]="submitting()">Initiate Transfer </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToPatientAccept()" [disabled]="submitting()">Accept Patients </button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-toolbox"></span><span class="ui-menuitem-text">Services &amp; Items</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToAddServicesFromMenu()" [disabled]="submitting()">Add Services &amp; Investigations </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToNewInwardServiceBill()" [disabled]="submitting()">Add Services &amp; Investigations with Payments </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToAddOutsideChargeFromMenu()" [disabled]="submitting()">Add Outside Charges </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToAddProfessionalFeesFromMenu()" [disabled]="submitting()">Add Professional Fee </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToAddEstimatedProfessionalFeeFromMenu()" [disabled]="submitting()">Add Estimated Professional Fee </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToAddInwardTimedServicesFromMenu()" [disabled]="submitting()">Add Timed Services </button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-file-invoice-dollar"></span><span class="ui-menuitem-text">Billing</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToIntrimBill()" [disabled]="submitting()">Interim Bill </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToIntrimBillEstimate()" [disabled]="submitting()">Interim Bill - Estimated Professional Fees </button>
                        <button type="button" (click)="clear()" [disabled]="submitting()">Interim Bill - Estimated Professional Fees</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeNull()" [disabled]="submitting()">Interim Bill Search </button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-search"></span><span class="ui-menuitem-text">Search </span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToListAdmissions()" [disabled]="submitting()">Admissions </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Service Bill</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Professional Bill</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Estimated Professional Bill</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Provisional Bill Search</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Final Bill Search</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Final Bill Search by Discharge Date</button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToCoveringLetterBatch()" [disabled]="submitting()">Covering Letters</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-prescription-bottle"></span><span class="ui-menuitem-text">Pharmacy</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToPharmacyBhtRequestFromMenu()" [disabled]="submitting()">Request Medicines from Pharmacy </button>
                        <button type="button" (click)="resetAll()" [disabled]="submitting()">Request Medicines from Pharmacy</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="openPendingList()" [disabled]="submitting()">Receive Medicines from Pharmacy </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToSettle()" [disabled]="submitting()">Deduct Administered from Ward Stock </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="resetAll()" [disabled]="submitting()">Direct Issue to BHTs (Native SQL) </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="resetAll()" [disabled]="submitting()">Direct Issue to Theatre Cases </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="resetAll()" [disabled]="submitting()">BHT Issue Requests </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToReturnAllPatients()" [disabled]="submitting()">Return Medicines to Pharmacy </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToPendingList()" [disabled]="submitting()">Accept Returns from Ward </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToRequestAllPatients()" [disabled]="submitting()">Request Return of Direct Issues </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToPendingRequests()" [disabled]="submitting()">Direct Issue Return Requests </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToSearchInwardBills()" [disabled]="submitting()">View Pharmacy Requests </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Inpatient Direct Issues by Bill </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Inpatient Direct Issues by Item </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Inpatient Direct Issue Returns by Bill </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Inpatient Direct Issue Returns by Item </button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToPendingRequests()" [disabled]="submitting()">Service/Item Requests </button>
                </li>
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToInwardLaboratoryDashboard()" [disabled]="submitting()">Laboratory Dashboard </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigatetoNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToTheatreDashboard()" [disabled]="submitting()">Theatre Dashboard </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToTheatreScheduleCalendar()" [disabled]="submitting()">Theatre Schedule </button>
                </li>
              </ul>
            </details>
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <li class="ui-menuitem">
            <button type="button" (click)="navigateToCollectingCentreSelfBillingHome()" [disabled]="submitting()"><span class="fas fa-hospital-user" title="Collecting Centre Self Billing Home"></span></button>
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <!-- TODO(ui_text): layout_id_not_carried -->
          <li class="ui-menuitem ui-menu-parent">
            <details>
              <summary><span class="fas fa-city"></span></summary>
              <ul class="ui-menu-list">
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToCollectingCenterBillingromMenu()" [disabled]="submitting()">Collecting Centre Billing </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="makeListNull()" [disabled]="submitting()">Collecting Centre Bill Search </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fas fa-money-check-dollar"></span><span class="ui-menuitem-text">Payments</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToCcDeposit()" [disabled]="submitting()">Collecting Centre Payment </button>
                        <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Collecting Centre Payment</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Collecting Centre Bill Search </button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-file-invoice"></span><span class="ui-menuitem-text">Credit/Debit Note</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Credit Note </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Credit Note Search </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Debit Note </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Debit Note Search </button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="ui-menuitem-text">Collecting Centre Reports</span></summary>
                    <ul class="ui-menu-list">
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeNull()" [disabled]="submitting()">Collecting Centre Credit Limit Update </button>
                      </li>
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                    </ul>
                  </details>
                </li>
              </ul>
            </details>
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <!-- TODO(ui_text): layout_id_not_carried -->
          <li class="ui-menuitem ui-menu-parent">
            <details>
              <summary><span class="fa fa-fw fa-flask"></span></summary>
              <ul class="ui-menu-list">
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <!-- TODO(ui_text): layout_id_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-fw fa-file-invoice-dollar"></span><span class="ui-menuitem-text">Billing</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToNewOpdBill()" [disabled]="submitting()">Lab Billing </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToBillingForCashierFromMenu()" [disabled]="submitting()">Billing for Cashier </button>
                        <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Billing for Cashier</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="clearBillValues()" [disabled]="submitting()">Package Billing </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToAddServicesFromMenu()" [disabled]="submitting()">Inpatient Billing </button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <!-- TODO(ui_text): layout_id_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-fw fa-search"></span><span class="ui-menuitem-text">Billing Search</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToSearchOpdBills()" [disabled]="submitting()">Lab Bill Search </button>
                        <button type="button" (click)="clearBillList()" [disabled]="submitting()">Lab Bill Search</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Lab Bill Item Search </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToSearchOpdPackageBills()" [disabled]="submitting()">OPD Package Bill Search </button>
                        <button type="button" (click)="clearBillList()" [disabled]="submitting()">OPD Package Bill Search</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search In-patient Bills </button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToGenerateBarcodes()" [disabled]="submitting()">Sample Management </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToLaboratoryManagementDashboard()" [disabled]="submitting()">Laboratory Dashboard </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="toPrintWorksheets()" [disabled]="submitting()">Worksheets </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToLabReportSearch()" [disabled]="submitting()">Report Management </button>
                </li>
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToPatientReportSearch()" [disabled]="submitting()">Report Search by Billing Department </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToLabAnalytics()" [disabled]="submitting()">Lab Analytics </button>
                </li>
              </ul>
            </details>
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <li class="ui-menuitem">
            <button type="button" (click)="navigateToDoctorDashboard()" [disabled]="submitting()"><span class="fa fa-microscope fa-2xl" title="Lab Doctor Dashboard"></span></button>
            <button type="button" (click)="makeNull()" [disabled]="submitting()">makeNull</button>
            <!-- TODO(ui_text): command_text_not_extracted -->
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <!-- TODO(ui_text): layout_id_not_carried -->
          <li class="ui-menuitem ui-menu-parent">
            <details>
              <summary><span class="fa fa-fw fa-prescription-bottle-alt"></span></summary>
              <ul class="ui-menu-list">
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToTokenIndex()" [disabled]="submitting()">Token Management</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fas fa-cash-register"></span><span class="ui-menuitem-text">Sale</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" class="menu-item-optimised" (click)="pharmacyRetailSaleNative()" [disabled]="submitting()">Retail Sale</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToPharmacyRetailSale()" [disabled]="submitting()">Sale (Legacy)</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" class="menu-item-optimised" (click)="makeListNull()" [disabled]="submitting()">Search Sale Bill</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem ui-separator"></li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="resetAll()" [disabled]="submitting()">Sale by Item </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="resetAll()" [disabled]="submitting()">Sale for Cashier - By Item</button>
                      </li>
                      <li class="ui-menuitem ui-separator"></li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" class="menu-item-optimised" (click)="navigateToPharmacyBillForCashierNativeFromMenu()" [disabled]="submitting()">Sale for cashier</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToPharmacyBillForCashierFromMenu()" [disabled]="submitting()">Sale for cashier (Legacy)</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Sale for Cashier Bills</button>
                      </li>
                      <li class="ui-menuitem ui-separator"></li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToPharmacySaleWithoutStocks()" [disabled]="submitting()">Sale without Stocks</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Sale Bill Items</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Return - Items Only</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Return - Items and Payments</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Return Bill (Item)</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Add To Stock</button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fas fa-truck-loading"></span><span class="ui-menuitem-text">Wholesale Transactions</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="resetAll()" [disabled]="submitting()">Sale</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Sale Bill</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Sale Bill to Pay</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Sale Bill Items</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Return - Items Only</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Return - Items and Payments</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Return Bill (Item)</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Add To Stock</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToAddNewPharmacyWholesaleDirectPurchaseBill()" [disabled]="submitting()">Wholesale Purchase</button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fas fa-procedures"></span><span class="ui-menuitem-text">Inpatient Medication Management</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="resetAll()" [disabled]="submitting()">Direct Issue to BHTs (Native SQL)</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="resetAllForDischargeIssue()" [disabled]="submitting()">Issue Discharge Medicines</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="resetAll()" [disabled]="submitting()">Direct Issue to Theatre Cases</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="resetAll()" [disabled]="submitting()">BHT Issue Requests</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="openPendingList()" [disabled]="submitting()">Receive Medicines from Pharmacy</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToSettle()" [disabled]="submitting()">Deduct Administered from Ward Stock</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToReturnAllPatients()" [disabled]="submitting()">Return Medicines to Pharmacy </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToPendingList()" [disabled]="submitting()">Accept Returns from Ward </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToPendingRequests()" [disabled]="submitting()">Direct Issue Return Requests </button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToInpatientPharmacyRequestedAndIssuedOverviewInPharmacy()" [disabled]="submitting()">Pharmacy Requested &amp; Issued Drug Overview</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToItemMovementSummaryFromPharmacy()" [disabled]="submitting()">Inpatient Pharmacy Item Summary</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToInpatientDirectIssuesByBill()" [disabled]="submitting()">Search Inpatient Direct Issues by Bill</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Inpatient Direct Issues by Item</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Inpatient Direct Issue Returns by Bill</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Inpatient Direct Issue Returns by Item</button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToDealerPaymentIndex()" [disabled]="submitting()">Supplier Payments </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="recreateModel()" [disabled]="submitting()">Pharmacy Bill Search by Bill Type </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToPharmacyBillSearch()" [disabled]="submitting()">Pharmacy Bill Search by Bill Type Atomic </button>
                  <button type="button" (click)="recreateModel()" [disabled]="submitting()">Pharmacy Bill Search by Bill Type Atomic</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToInpatientPharmacyItemListForPharmacy()" [disabled]="submitting()">Pharmacy Issued Drug List</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToPharmacyAnalytics()" [disabled]="submitting()">Pharmacy Analytics</button>
                </li>
              </ul>
            </details>
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <!-- TODO(ui_text): layout_id_not_carried -->
          <li class="ui-menuitem ui-menu-parent">
            <details>
              <summary><span class="fa fa-fw fa-cut"></span></summary>
              <ul class="ui-menu-list">
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToAddSurgeriesFromMenu()" [disabled]="submitting()">Add Surgeries</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fas fa-concierge-bell"></span><span class="ui-menuitem-text">Service</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToAddServiceFromMenu()" [disabled]="submitting()">Add Service</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Bill</button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToAddInwardTimedServiceForTheatreFromMenu()" [disabled]="submitting()">Add Timed Services</button>
                </li>
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fas fa-user-md"></span><span class="ui-menuitem-text">Professional</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Bill</button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fas fa-exchange-alt"></span><span class="ui-menuitem-text">Transfer</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Request</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToDirectPharmacyIssue()" [disabled]="submitting()">Direct Issue</button>
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Direct Issue</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Receive</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToPharmacyTransferReports()" [disabled]="submitting()">Reports</button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fas fa-procedures"></span><span class="ui-menuitem-text">BHT Issue</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem ui-menu-parent">
                        <details>
                          <summary><span class="fas fa-pills"></span><span class="ui-menuitem-text">Pharmacy Issue</span></summary>
                          <ul class="ui-menu-list">
                            <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                            <li class="ui-menuitem">
                              <button type="button" (click)="makeNull()" [disabled]="submitting()">Pharmacy BHT Issue</button>
                            </li>
                            <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                            <li class="ui-menuitem">
                              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Issue Bills</button>
                            </li>
                            <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                            <li class="ui-menuitem">
                              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Issue Bill Items</button>
                            </li>
                            <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                            <li class="ui-menuitem">
                              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Issue Return Bill</button>
                            </li>
                            <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                            <li class="ui-menuitem">
                              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Issue Return Bill Items</button>
                            </li>
                          </ul>
                        </details>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem ui-menu-parent">
                        <details>
                          <summary><span class="fas fa-box-open"></span><span class="ui-menuitem-text">General BHT Issue</span></summary>
                          <ul class="ui-menu-list">
                            <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                            <li class="ui-menuitem">
                              <button type="button" (click)="resetAll()" [disabled]="submitting()">Inward Billing</button>
                            </li>
                            <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                            <li class="ui-menuitem">
                              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Issue Bill</button>
                            </li>
                            <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                            <li class="ui-menuitem">
                              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Issue Bill Items</button>
                            </li>
                          </ul>
                        </details>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fas fa-hospital-user"></span><span class="ui-menuitem-text">Opd Issue</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="resetAll()" [disabled]="submitting()">Opd Issue For Cashier</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Opd Issue Pre Bill</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Return - Items Only</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Opd Issue Return Bill (Item)</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Add To Stock</button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToTheatreScheduleCalendar()" [disabled]="submitting()">Theatre Schedule</button>
                </li>
              </ul>
            </details>
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <!-- TODO(ui_text): layout_id_not_carried -->
          <li class="ui-menuitem ui-menu-parent">
            <details>
              <summary><span class="fa fa-fw fa-store"></span></summary>
              <ul class="ui-menu-list">
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fas fa-procedures"></span><span class="ui-menuitem-text">BHT Issue</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="resetAll()" [disabled]="submitting()">Inward Billing</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Issue Bill</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Issue Bill Items</button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fas fa-dolly"></span><span class="ui-menuitem-text">Unit Issue</span></summary>
                    <ul class="ui-menu-list">
                      <li class="ui-menuitem">
                        <button type="button" (click)="resetAll()" [disabled]="submitting()">Issue</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Issue Bill</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Issue Bill Items</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Search Issue Return Bill</button>
                      </li>
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fas fa-shopping-cart"></span><span class="ui-menuitem-text">Purchase</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="recreate()" [disabled]="submitting()">Purchase Orders</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">PO Approve</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">GRN Receive</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">GRN Return</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeNull()" [disabled]="submitting()">Direct Purchase</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Direct Purchase Return</button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fas fa-exchange-alt"></span><span class="ui-menuitem-text">Transfer</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="recreate()" [disabled]="submitting()">Request</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Issue</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Receive</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Reports</button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fas fa-sliders-h"></span><span class="ui-menuitem-text">Adjustments</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeNull()" [disabled]="submitting()">Department Stock (QTY)</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeNull()" [disabled]="submitting()">Staff Stock Adjustment</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase Rate</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Rate</button>
                      </li>
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fas fa-money-check-alt"></span><span class="ui-menuitem-text">Dealer Payment</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeNull()" [disabled]="submitting()">Dealer Due By Age</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="recreateModel2()" [disabled]="submitting()">GRN Payment Approve</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="recreateModel2()" [disabled]="submitting()">GRN Payment Done Search</button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="recreateModel()" [disabled]="submitting()">Search</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
              </ul>
            </details>
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <!-- TODO(ui_text): layout_id_not_carried -->
          <li class="ui-menuitem ui-menu-parent">
            <details>
              <summary><span class="fa fa-fw fa-calendar-check"></span></summary>
              <ul class="ui-menu-list">
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToChannelBookingFromMenu()" [disabled]="submitting()">Channel Booking View </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToChannelBookingFromMenuByDate()" [disabled]="submitting()">Channel Booking - By Dates </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToChannelBookingFromMenuByMonth()" [disabled]="submitting()">Channel Booking - By Month </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToScheduleCalendarFromMenu()" [disabled]="submitting()">Schedule Calendar  </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToChannelQueueFromMenu()" [disabled]="submitting()">Channel Queue </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToChannelDisplayFromMenu()" [disabled]="submitting()">Channel Display </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToPastChannelBookingFromMenu()" [disabled]="submitting()">Past Bookings</button>
                </li>
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-user-clock"></span><span class="ui-menuitem-text">Doctor Leave</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="resetToStartFromSelectingSpeciality()" [disabled]="submitting()">By Date</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="resetToStartFromSelectingSpeciality()" [disabled]="submitting()">By Service Session</button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Doctor Session View</button>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-hand-holding-usd"></span><span class="ui-menuitem-text">Payment</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makenull()" [disabled]="submitting()">Pay Doctor</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="recreateModel()" [disabled]="submitting()">Payment Done Search</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-cash-register"></span><span class="ui-menuitem-text">Cashier Transaction</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Income</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Income Bill Search</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Expenses</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Expenses Bill Search</button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="fa fa-file-invoice"></span><span class="ui-menuitem-text">Credit/Debit Note</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Credit Note</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Credit Note Search</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Debit Note</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Debit Note Search</button>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToFinancialTransactionIndex()" [disabled]="submitting()">Financial Transaction Manager </button>
                </li>
              </ul>
            </details>
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <!-- TODO(ui_text): layout_id_not_carried -->
          <li class="ui-menuitem ui-menu-parent">
            <details>
              <summary><span class="fa fa-fw fa-clinic-medical"></span></summary>
              <ul class="ui-menu-list">
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToClinicSessions()" [disabled]="submitting()">Clinic Sessions </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToClinicCalendar()" [disabled]="submitting()">Clinic Calendar </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToClinicQueue()" [disabled]="submitting()">Clinic Queue </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToClinicDisplay()" [disabled]="submitting()">Clinic Display </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToClinicSchedule()" [disabled]="submitting()">Scheduling Clinics </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToClinicReports()" [disabled]="submitting()">Reports </button>
                </li>
              </ul>
            </details>
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <!-- TODO(ui_text): layout_id_not_carried -->
          <li class="ui-menuitem ui-menu-parent">
            <details>
              <summary><span class="fa fa-eye"></span></summary>
              <ul class="ui-menu-list">
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToOpticianPatientManagement()" [disabled]="submitting()">Patient Management</button>
                </li>
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToOpticianAppointmentManagement()" [disabled]="submitting()">Appointment Management</button>
                </li>
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToPharmacyRetailSale()" [disabled]="submitting()">Retail Sale</button>
                </li>
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToNewOpdBill()" [disabled]="submitting()">Repair Management</button>
                </li>
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToOpticianStockManagement()" [disabled]="submitting()">Stock Management</button>
                </li>
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToOpticianProductCatalog()" [disabled]="submitting()">Product Catalog</button>
                </li>
              </ul>
            </details>
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <!-- TODO(ui_text): layout_id_not_carried -->
          <li class="ui-menuitem ui-menu-parent">
            <details>
              <summary><span class="fa fa-fw fa-money-bill-wave"></span></summary>
              <ul class="ui-menu-list">
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToFinancialTransactionIndex()" [disabled]="submitting()">Financial Transaction Manager </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToPaymentManagement()" [disabled]="submitting()">Payment Management </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToDealerPaymentIndex()" [disabled]="submitting()">Supplier Payment Management</button>
                </li>
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="ui-menuitem-text">Cash</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="ui-menuitem-text">Recieve</span></summary>
                    <ul class="ui-menu-list">
                      <li class="ui-menuitem ui-menu-parent">
                        <details>
                          <summary><span class="ui-menuitem-text">Inward Deposit</span></summary>
                          <ul class="ui-menu-list">
                            <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                            <li class="ui-menuitem">
                              <button type="button" (click)="makeNull()" [disabled]="submitting()">Payment</button>
                            </li>
                            <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                            <li class="ui-menuitem">
                              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Payment Search</button>
                            </li>
                            <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                            <li class="ui-menuitem">
                              <button type="button" (click)="makeNull()" [disabled]="submitting()">Refund</button>
                            </li>
                            <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                            <li class="ui-menuitem">
                              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Refund Search</button>
                            </li>
                          </ul>
                        </details>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem ui-menu-parent">
                        <details>
                          <summary><span class="ui-menuitem-text">Credit Company</span></summary>
                          <ul class="ui-menu-list">
                            <li class="ui-menuitem ui-menu-parent">
                              <details>
                                <summary><span class="ui-menuitem-text">OPD</span></summary>
                                <ul class="ui-menu-list">
                                  <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                                  <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                                  <li class="ui-menuitem ui-menu-parent">
                                    <details>
                                      <summary><span class="fa fa-hand-holding-usd"></span><span class="ui-menuitem-text">Payment</span></summary>
                                      <ul class="ui-menu-list">
                                        <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                                        <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                                      </ul>
                                    </details>
                                  </li>
                                </ul>
                              </details>
                            </li>
                            <li class="ui-menuitem ui-menu-parent">
                              <details>
                                <summary><span class="ui-menuitem-text">Inward</span></summary>
                                <ul class="ui-menu-list">
                                  <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                                  <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                                  <li class="ui-menuitem ui-menu-parent">
                                    <details>
                                      <summary><span class="fa fa-hand-holding-usd"></span><span class="ui-menuitem-text">Payment</span></summary>
                                      <ul class="ui-menu-list">
                                        <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                                        <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                                      </ul>
                                    </details>
                                  </li>
                                </ul>
                              </details>
                            </li>
                            <li class="ui-menuitem ui-menu-parent">
                              <details>
                                <summary><span class="fa fa-prescription-bottle"></span><span class="ui-menuitem-text">Pharmacy</span></summary>
                                <ul class="ui-menu-list">
                                  <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                                  <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                                  <li class="ui-menuitem ui-menu-parent">
                                    <details>
                                      <summary><span class="fa fa-hand-holding-usd"></span><span class="ui-menuitem-text">Payment</span></summary>
                                      <ul class="ui-menu-list">
                                        <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                                        <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                                      </ul>
                                    </details>
                                  </li>
                                </ul>
                              </details>
                            </li>
                            <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                            <li class="ui-menuitem">
                              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Payment done Search</button>
                            </li>
                            <li class="ui-menuitem">
                              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Payment done Search BillItem</button>
                            </li>
                          </ul>
                        </details>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem ui-menu-parent">
                        <details>
                          <summary><span class="ui-menuitem-text">Agent</span></summary>
                          <ul class="ui-menu-list">
                            <li class="ui-menuitem">
                              <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Agent Payment</button>
                            </li>
                            <li class="ui-menuitem">
                              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Agent Payment Bill Search</button>
                            </li>
                          </ul>
                        </details>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem ui-menu-parent">
                        <details>
                          <summary><span class="ui-menuitem-text">Collecting Centre</span></summary>
                          <ul class="ui-menu-list">
                            <li class="ui-menuitem">
                              <button type="button" (click)="navigateToCcDeposit()" [disabled]="submitting()">Collecting Centre Payment</button>
                              <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Collecting Centre Payment</button>
                            </li>
                            <li class="ui-menuitem">
                              <button type="button" (click)="makeListNull()" [disabled]="submitting()">Collecting Centre Bill Search</button>
                            </li>
                          </ul>
                        </details>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="ui-menuitem-text">Book Issuing</span></summary>
                    <ul class="ui-menu-list">
                      <li class="ui-menuitem ui-menu-parent">
                        <details>
                          <summary><span class="ui-menuitem-text">Collecting Centre Book Issuing</span></summary>
                          <ul class="ui-menu-list">
                            <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                            <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                            <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                            <li class="ui-menuitem">
                              <button type="button" (click)="makeNull()" [disabled]="submitting()">Collecting Centre Credit Limit Update</button>
                            </li>
                            <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                            <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                            <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                            <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                            <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                            <li class="ui-menuitem ui-menu-parent">
                              <details>
                                <summary><span class="fa fa-file-invoice"></span><span class="ui-menuitem-text">Credit/Debit Note</span></summary>
                                <ul class="ui-menu-list">
                                  <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                                  <li class="ui-menuitem">
                                    <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Credit Note</button>
                                  </li>
                                  <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                                  <li class="ui-menuitem">
                                    <button type="button" (click)="makeListNull()" [disabled]="submitting()">Credit Note Search</button>
                                  </li>
                                  <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                                  <li class="ui-menuitem">
                                    <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Debit Note</button>
                                  </li>
                                  <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                                  <li class="ui-menuitem">
                                    <button type="button" (click)="makeListNull()" [disabled]="submitting()">Debit Note Search</button>
                                  </li>
                                </ul>
                              </details>
                            </li>
                          </ul>
                        </details>
                      </li>
                      <li class="ui-menuitem ui-menu-parent">
                        <details>
                          <summary><span class="ui-menuitem-text">Channell Agency Book Issuing</span></summary>
                          <ul class="ui-menu-list"></ul>
                        </details>
                      </li>
                    </ul>
                  </details>
                </li>
              </ul>
            </details>
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <li class="ui-menuitem">
            <button type="button" (click)="navigateToSearchRequest()" [disabled]="submitting()"><span class="fa-solid fa-envelope" title="Request Manager"></span></button>
            <button type="button" (click)="makeNull()" [disabled]="submitting()">makeNull</button>
            <!-- TODO(ui_text): command_text_not_extracted -->
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <!-- TODO(ui_text): layout_id_not_carried -->
          <li class="ui-menuitem ui-menu-parent">
            <details>
              <summary><span class="fa fa-fw fa-users"></span></summary>
              <ul class="ui-menu-list">
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="ui-menuitem-text">Working Time</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToShiftTable()" [disabled]="submitting()">Roster Table</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem">
                        <button type="button" (click)="navigateToShiftTableFingerPrint()" [disabled]="submitting()">Analyse Attendance</button>
                      </li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem ui-menu-parent">
                  <details>
                    <summary><span class="ui-menuitem-text">Forms</span></summary>
                    <ul class="ui-menu-list">
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                      <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                      <li class="ui-menuitem ui-menu-parent">
                        <details>
                          <summary><span class="ui-menuitem-text">Additional</span></summary>
                          <ul class="ui-menu-list">
                            <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                            <li class="ui-menuitem">
                              <button type="button" (click)="navigateToExtraTime()" [disabled]="submitting()">Extra Time</button>
                            </li>
                            <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                            <li class="ui-menuitem">
                              <button type="button" (click)="navigateToExtraShift()" [disabled]="submitting()">Extra Shift Normal </button>
                            </li>
                            <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                            <li class="ui-menuitem">
                              <button type="button" (click)="navigateToExtraShiftDayOff()" [disabled]="submitting()">Extra Shift Day Off /PH </button>
                            </li>
                          </ul>
                        </details>
                      </li>
                    </ul>
                  </details>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToSalaryAdvance()" [disabled]="submitting()">Staff Salary Advance</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToSalary()" [disabled]="submitting()">Staff Salary</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToSalarySpecial()" [disabled]="submitting()">Staff Salary Special</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToSalaryPrint()" [disabled]="submitting()">Staff Salary Print</button>
                </li>
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToProcessIndex()" [disabled]="submitting()">Processes</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
              </ul>
            </details>
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <!-- TODO(ui_text): layout_id_not_carried -->
          <li class="ui-menuitem ui-menu-parent">
            <details>
              <summary><span class="fa fa-fw fa-stethoscope"></span></summary>
              <ul class="ui-menu-list">
                <li class="ui-menuitem">
                  <button type="button" (click)="toSearchPatient()" [disabled]="submitting()">Patient Search</button>
                </li>
                <li class="ui-menuitem">
                  <button type="button" (click)="toAddNewPatient()" [disabled]="submitting()">Add New Patient</button>
                </li>
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToClinicalQueue()" [disabled]="submitting()">Queue</button>
                </li>
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToClinicalReportsIndex()" [disabled]="submitting()">EMR Analytics</button>
                </li>
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToSettings()" [disabled]="submitting()">Settings</button>
                </li>
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToEmrAdmin()" [disabled]="submitting()">Administration</button>
                </li>
              </ul>
            </details>
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <!-- TODO(ui_text): layout_id_not_carried -->
          <li class="ui-menuitem ui-menu-parent">
            <details>
              <summary><span class="pi pi-chart-bar"></span></summary>
              <ul class="ui-menu-list">
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToAnalytics()" [disabled]="submitting()">Analytics</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
              </ul>
            </details>
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <!-- TODO(ui_text): layout_id_not_carried -->
          <li class="ui-menuitem ui-menu-parent">
            <details>
              <summary><span class="pi pi-cog"></span></summary>
              <ul class="ui-menu-list">
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToFinancialTransactionIndex()" [disabled]="submitting()">My Financial Transaction Manager </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToChangePasswordByUser()" [disabled]="submitting()">Change My Password </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToMyAuthenticator()" [disabled]="submitting()">My Authenticator App </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToChangeOwnTheme()" [disabled]="submitting()">Change My Theme </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToManageOwnWebUserPreferences()" [disabled]="submitting()">Change My Preferences </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="toManageMyApiKeys()" [disabled]="submitting()">Manage My API Keys </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="toAiChat()" [disabled]="submitting()">AI Assistant </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToAboutSoftware()" [disabled]="submitting()">About Software </button>
                </li>
              </ul>
            </details>
          </li>
          <!-- TODO(ui_text): menu_entry_condition_not_carried -->
          <li class="ui-menuitem ui-menu-parent">
            <details>
              <summary><span class="fa fa-wrench"></span><span class="ui-menuitem-text">Administration</span></summary>
              <ul class="ui-menu-list">
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToManageUsers()" [disabled]="submitting()">Manage Users </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToStaffAssistedRegistration()" [disabled]="submitting()">Create Client Portal Account </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="toAdminManageInstitutions()" [disabled]="submitting()">Manage Institutions </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToManageStaffIndex()" [disabled]="submitting()">Manage Staff </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToLimsAdminIndex()" [disabled]="submitting()">Manage Lab Services </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToManageForms()" [disabled]="submitting()">Manage EMR </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="toManageItemIndex()" [disabled]="submitting()">Manage Items </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToManagePharmaceuticals()" [disabled]="submitting()">Pharmaceutical Management </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem"><!-- TODO(ui_text): command_text_not_carried --></li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToAdminFee()" [disabled]="submitting()">Manage Pricing </button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToMembershipAdministrationIndex()" [disabled]="submitting()">Membership Administration</button>
                </li>
                <!-- TODO(ui_text): menu_entry_condition_not_carried -->
                <li class="ui-menuitem">
                  <button type="button" (click)="navigateToAdminDataAdministration()" [disabled]="submitting()">Manage Metadata  </button>
                </li>
              </ul>
            </details>
          </li>
          <li class="ui-menuitem ui-menubar-options ui-widget ui-corner-all" role="none">
            <div class="d-flex align-items-center">
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="refreshCashNetTotalForMenu()" [disabled]="submitting()">refreshCashNetTotalForMenu</button>
              <!-- TODO(ui_text): command_text_not_extracted -->
              <button type="button" (click)="logout()" [disabled]="submitting()">logout</button>
              <!-- TODO(ui_text): command_text_not_extracted -->
            </div>
            <!-- TODO(ui_text): tooltip_content_not_carried -->
          </li>
        </ul>
      </div>
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): f:param bound to pendingTransferReceiveCountForLoggedDepartment not emitted: widget_not_proven -->
      <!-- TODO(widget): f:param bound to name not emitted: widget_not_proven -->
      <button type="button" (click)="makeListNull()" [disabled]="submitting()">Receive Now</button>
      <button type="button" routerLink="/pharmacy-transfer-issued-list" [queryParams]="conversation.carried()">pharmacy-transfer-issued-list</button>
    </form>
  `,
})
export class MenuComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected sessionController: { loggedSite: SessionControllerLoggedSiteView | null } = { loggedSite: null };

  protected userNotificationController: { unseenCount: number | null } = { unseenCount: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly dialogHost: DialogHost,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly admissionPatientChangeControllerApi: AdmissionPatientChangeControllerApi,
    private readonly agentAndCcPaymentControllerApi: AgentAndCcPaymentControllerApi,
    private readonly aiChatControllerApi: AiChatControllerApi,
    private readonly apiKeyControllerApi: ApiKeyControllerApi,
    private readonly appointmentControllerApi: AppointmentControllerApi,
    private readonly bhtEditControllerApi: BhtEditControllerApi,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly billBhtControllerApi: BillBhtControllerApi,
    private readonly billPackageControllerApi: BillPackageControllerApi,
    private readonly billSearchApi: BillSearchApi,
    private readonly bookingControllerApi: BookingControllerApi,
    private readonly bookingControllerViewScopeApi: BookingControllerViewScopeApi,
    private readonly bookingControllerViewScopeMonthApi: BookingControllerViewScopeMonthApi,
    private readonly cashierReportControllerApi: CashierReportControllerApi,
    private readonly clientPortalStaffRegistrationControllerApi: ClientPortalStaffRegistrationControllerApi,
    private readonly clinicControllerApi: ClinicControllerApi,
    private readonly collectingCentreSelfCommonControllerApi: CollectingCentreSelfCommonControllerApi,
    private readonly dataAdministrationControllerApi: DataAdministrationControllerApi,
    private readonly directIssueReturnRequestControllerApi: DirectIssueReturnRequestControllerApi,
    private readonly emrControllerApi: EmrControllerApi,
    private readonly feeControllerApi: FeeControllerApi,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
    private readonly formFormatControllerApi: FormFormatControllerApi,
    private readonly inpatientPackageAdmissionControllerApi: InpatientPackageAdmissionControllerApi,
    private readonly inpatientPharmacyItemMovementControllerApi: InpatientPharmacyItemMovementControllerApi,
    private readonly institutionControllerApi: InstitutionControllerApi,
    private readonly investigationControllerApi: InvestigationControllerApi,
    private readonly inwardAdditionalChargeControllerApi: InwardAdditionalChargeControllerApi,
    private readonly inwardLaboratoryControllerApi: InwardLaboratoryControllerApi,
    private readonly inwardProfessionalBillControllerApi: InwardProfessionalBillControllerApi,
    private readonly inwardReportControllerBhtApi: InwardReportControllerBhtApi,
    private readonly inwardReservationControllerApi: InwardReservationControllerApi,
    private readonly inwardTimedItemControllerApi: InwardTimedItemControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly laboratoryDoctorDashboardControllerApi: LaboratoryDoctorDashboardControllerApi,
    private readonly laboratoryManagementControllerApi: LaboratoryManagementControllerApi,
    private readonly medicationAdministrationStockSettlementControllerApi: MedicationAdministrationStockSettlementControllerApi,
    private readonly membershipControllerApi: MembershipControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly opdBillControllerApi: OpdBillControllerApi,
    private readonly opdOrderControllerApi: OpdOrderControllerApi,
    private readonly opdPreBillControllerApi: OpdPreBillControllerApi,
    private readonly opdPreSettleControllerApi: OpdPreSettleControllerApi,
    private readonly opdTokenControllerApi: OpdTokenControllerApi,
    private readonly opticianControllerApi: OpticianControllerApi,
    private readonly pastBookingControllerApi: PastBookingControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
    private readonly patientTransferControllerApi: PatientTransferControllerApi,
    private readonly pharmacyControllerApi: PharmacyControllerApi,
    private readonly pharmacyPurchaseControllerApi: PharmacyPurchaseControllerApi,
    private readonly pharmacyReturnFromWardReceiveControllerApi: PharmacyReturnFromWardReceiveControllerApi,
    private readonly pharmacySaleBhtControllerApi: PharmacySaleBhtControllerApi,
    private readonly pharmacySaleForCashierControllerApi: PharmacySaleForCashierControllerApi,
    private readonly processControllerApi: ProcessControllerApi,
    private readonly reportControllerApi: ReportControllerApi,
    private readonly reportsTransferApi: ReportsTransferApi,
    private readonly requestControllerApi: RequestControllerApi,
    private readonly retailSaleForCashierNativeSqlControllerApi: RetailSaleForCashierNativeSqlControllerApi,
    private readonly retailSaleNativeSqlControllerApi: RetailSaleNativeSqlControllerApi,
    private readonly roomChangeControllerApi: RoomChangeControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
    private readonly staffAdditionalFormControllerApi: StaffAdditionalFormControllerApi,
    private readonly staffControllerApi: StaffControllerApi,
    private readonly staffSalaryControllerApi: StaffSalaryControllerApi,
    private readonly staffShiftControllerApi: StaffShiftControllerApi,
    private readonly supplierPaymentControllerApi: SupplierPaymentControllerApi,
    private readonly surgeryBillControllerApi: SurgeryBillControllerApi,
    private readonly theatreDashboardControllerApi: TheatreDashboardControllerApi,
    private readonly themeControllerApi: ThemeControllerApi,
    private readonly tokenControllerApi: TokenControllerApi,
    private readonly transferIssueControllerApi: TransferIssueControllerApi,
    private readonly twoFactorAuthControllerApi: TwoFactorAuthControllerApi,
    private readonly userNotificationControllerApi: UserNotificationControllerApi,
    private readonly versionControllerApi: VersionControllerApi,
    private readonly wardPharmacyBhtIssueReceiveControllerApi: WardPharmacyBhtIssueReceiveControllerApi,
    private readonly wardPharmacyReturnToPharmacyControllerApi: WardPharmacyReturnToPharmacyControllerApi,
    private readonly webUserControllerApi: WebUserControllerApi,
    private readonly workingTimeControllerApi: WorkingTimeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.userNotificationControllerApi.getUnseenCount().subscribe({
      next: (value) => { this.userNotificationController.unseenCount = value;  },
      error: (error: unknown) => { console.error('userNotificationController.unseenCount', error); },
    });
    this.sessionControllerApi.getLoggedSite().subscribe({
      next: (value) => { this.sessionController.loggedSite = value;  },
      error: (error: unknown) => { console.error('sessionController.loggedSite', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected navigateToRecivedNotification(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.userNotificationControllerApi.navigateToRecivedNotification().subscribe({
      next: () => {
        void this.router.navigateByUrl('/user-notifications');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRecivedNotification', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.navigateToSearchPatients
    // business logic not yet extracted for navigateToSearchPatients — see eir::uir's module docs
    console.warn("navigateToSearchPatients: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /opd-patient-search; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.submitting.set(false);
  }

  protected navigateToCreateNewOpdToken(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdTokenControllerApi.navigateToCreateNewOpdToken().subscribe({
      next: () => {
        void this.router.navigateByUrl('/token-opd-token');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCreateNewOpdToken', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdQueue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdTokenController.navigateToOpdQueue
    // business logic not yet extracted for navigateToOpdQueue — see eir::uir's module docs
    console.warn("navigateToOpdQueue: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /opd-queue; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.submitting.set(false);
  }

  protected navigateToNewOpdBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.navigateToNewOpdBill
    // business logic not yet extracted for navigateToNewOpdBill — see eir::uir's module docs
    console.warn("navigateToNewOpdBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome "/Optician/repair_bill?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    // TODO(nav): outcome "/opd/opd_bill?faces-redirect=true" -> /opd-opd-bill; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    // TODO(nav): outcome "/opd/opd_bill_ac?faces-redirect=true" -> /opd-bill-ac; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.submitting.set(false);
  }

  protected navigateToNewOpdOrder(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    // TODO(nav): outcome "/opd/opd_bill?faces-redirect=true" -> /opd-opd-bill; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    // TODO(nav): outcome "/opd/opd_bill_ac?faces-redirect=true" -> /opd-bill-ac; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.opdOrderControllerApi.navigateToNewOpdOrder().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToNewOpdOrder', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBillingForCashierFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdPreBillControllerApi.navigateToBillingForCashierFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-pre-bill');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBillingForCashierFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareNewBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: agentAndCcPaymentController.prepareNewBill
    // business logic not yet extracted for prepareNewBill — see eir::uir's module docs
    console.warn("prepareNewBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToCollectingCenterBillingromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: collectingCentreBillController.navigateToCollectingCenterBillingromMenu
    // business logic not yet extracted for navigateToCollectingCenterBillingromMenu — see eir::uir's module docs
    console.warn("navigateToCollectingCenterBillingromMenu: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /webapp-collecting-centre-bill; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.submitting.set(false);
  }

  protected clearBillValues(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billPackageControllerApi.clearBillValues().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('clearBillValues', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToScanBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdPreSettleControllerApi.navigateToScanBills().subscribe({
      next: () => {
        void this.router.navigateByUrl('/scan-bill-by-barcode-scanner');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToScanBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSettleOpdPreBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdPreSettleControllerApi.navigateToSettleOpdPreBills().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-search-pre-bill');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSettleOpdPreBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeListNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.makeListNull().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeListNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSearchOpdBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.navigateToSearchOpdBills
    // business logic not yet extracted for navigateToSearchOpdBills — see eir::uir's module docs
    console.warn("navigateToSearchOpdBills: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /opd-bill-search; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.submitting.set(false);
  }

  protected clearBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.clearBillList().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('clearBillList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSearchOpdPackageBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: billPackageController.navigateToSearchOpdPackageBills
    // business logic not yet extracted for navigateToSearchOpdPackageBills — see eir::uir's module docs
    console.warn("navigateToSearchOpdPackageBills: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /opd-package-bill-search; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.submitting.set(false);
  }

  protected clear(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.clear
    // business logic not yet extracted for clear — see eir::uir's module docs
    console.warn("clear: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToMarkIn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.workingTimeControllerApi.navigateToMarkIn().subscribe({
      next: () => {
        void this.router.navigateByUrl('/mark-in');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMarkIn', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListCurrentWorkTimes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.workingTimeControllerApi.navigateToListCurrentWorkTimes().subscribe({
      next: () => {
        void this.router.navigateByUrl('/marked-ins-current');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListCurrentWorkTimes', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListWorkTimes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.workingTimeControllerApi.navigateToListWorkTimes().subscribe({
      next: () => {
        void this.router.navigateByUrl('/work-times');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListWorkTimes', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatetoOPDLabReportByMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigatetoOPDLabReportByMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-for-opd-print');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatetoOPDLabReportByMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdAnalytics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.cashierReportControllerApi.navigateToOpdAnalytics().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdAnalytics', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdAnalyticsIndex(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdBillControllerApi.navigateToOpdAnalyticsIndex().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-analytics-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdAnalyticsIndex', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFinancialTransactionIndex(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.navigateToFinancialTransactionIndex().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-cashier-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFinancialTransactionIndex', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddNewIndividualMembership(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToAddNewIndividualMembership().subscribe({
      next: () => {
        void this.router.navigateByUrl('/individual-membership-new');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewIndividualMembership', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSearchIndividualMembership(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchIndividualMembership().subscribe({
      next: () => {
        void this.router.navigateByUrl('/individual-membership-search');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSearchIndividualMembership', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddNewFamilyMembership(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToAddNewFamilyMembership().subscribe({
      next: () => {
        void this.router.navigateByUrl('/family-membership-new');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewFamilyMembership', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSearchFamilyMembership(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchFamilyMembership().subscribe({
      next: () => {
        void this.router.navigateByUrl('/family-membership-search');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSearchFamilyMembership', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddNewCorporateMembership(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToAddNewCorporateMembership().subscribe({
      next: () => {
        void this.router.navigateByUrl('/corporate-membership-new');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewCorporateMembership', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSearchCorporateMembership(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchCorporateMembership().subscribe({
      next: () => {
        void this.router.navigateByUrl('/corporate-membership-search');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSearchCorporateMembership', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMembershipAnalyticsIndex(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.membershipControllerApi.navigateToMembershipAnalyticsIndex().subscribe({
      next: () => {
        void this.router.navigateByUrl('/membership-analytics-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMembershipAnalyticsIndex', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatePatientAdmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigatePatientAdmit().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-admission');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatePatientAdmit', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepereForNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bhtEditControllerApi.prepereForNew().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('prepereForNew', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToChangeAdmissionPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionPatientChangeControllerApi.navigateToChangeAdmissionPatient().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-change-patient');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToChangeAdmissionPatient', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPackageAdmitFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inpatientPackageAdmissionControllerApi.navigateToPackageAdmitFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/package-admit');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPackageAdmitFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInwardAppointmentFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.appointmentControllerApi.navigateToInwardAppointmentFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-appointment');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInwardAppointmentFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAppointmentAdminFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.appointmentControllerApi.navigateToAppointmentAdminFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/appointment-admit');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAppointmentAdminFromMenu', error);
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
    // TODO(call): accessor_not_proven: inwardPaymentController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToSearchAppointmentsListFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.appointmentControllerApi.navigateToSearchAppointmentsListFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/view-appointment');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSearchAppointmentsListFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReservationCalendarFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardReservationControllerApi.navigateToReservationCalendarFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-reservations-schedule-calendar');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReservationCalendarFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRoomOccupancy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.navigateToRoomOccupancy().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-room-occupancy');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRoomOccupancy', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBedBoard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.navigateToBedBoard().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-bed-board');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBedBoard', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRoomVacancy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.navigateToRoomVacancy().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-room-vacant');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRoomVacancy', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdmitRoomFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.roomChangeControllerApi.navigateToAdmitRoomFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admit-room');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmitRoomFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected recreate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // business logic not yet extracted for recreate — see eir::uir's module docs
    console.warn("recreate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToRoomChange(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.navigateToRoomChange().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-room-change');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRoomChange', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToGuardianRoomChange(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.navigateToGuardianRoomChange().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-room-change-guardian');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToGuardianRoomChange', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInitiateTransfer(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientTransferControllerApi.navigateToInitiateTransfer().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-transfer-initiate');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInitiateTransfer', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPatientAccept(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientTransferControllerApi.navigateToPatientAccept().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-patient-accept');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientAccept', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddServicesFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billBhtControllerApi.navigateToAddServicesFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-bill-service');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddServicesFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToNewInwardServiceBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    // TODO(nav): outcome "/inward/inward_service_bill?faces-redirect=true" -> /inward-service-bill; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    // TODO(nav): outcome "/inward/inward_service_bill_ac?faces-redirect=true" -> /inward-service-bill-ac; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.opdBillControllerApi.navigateToNewInwardServiceBill().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToNewInwardServiceBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddOutsideChargeFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardAdditionalChargeControllerApi.navigateToAddOutsideChargeFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-bill-outside-charge');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddOutsideChargeFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddProfessionalFeesFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardProfessionalBillControllerApi.navigateToAddProfessionalFeesFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-bill-professional');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddProfessionalFeesFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddEstimatedProfessionalFeeFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardProfessionalBillControllerApi.navigateToAddEstimatedProfessionalFeeFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-bill-professional-estimate');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddEstimatedProfessionalFeeFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddInwardTimedServicesFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardTimedItemControllerApi.navigateToAddInwardTimedServicesFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-timed-service-consume');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddInwardTimedServicesFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToIntrimBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bhtSummeryControllerApi.navigateToIntrimBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-bill-intrim');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToIntrimBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToIntrimBillEstimate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bhtSummeryControllerApi.navigateToIntrimBillEstimate().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-bill-intrim-estimate');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToIntrimBillEstimate', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListAdmissions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.navigateToListAdmissions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inpatient-search');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListAdmissions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCoveringLetterBatch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: coveringLetterController.navigateToCoveringLetterBatch
    // business logic not yet extracted for navigateToCoveringLetterBatch — see eir::uir's module docs
    console.warn("navigateToCoveringLetterBatch: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /covering-letter-batch; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.submitting.set(false);
  }

  protected navigateToPharmacyBhtRequestFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.navigateToPharmacyBhtRequestFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/ward-pharmacy-bht-issue-request-bill');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyBhtRequestFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleController.resetAll
    // business logic not yet extracted for resetAll — see eir::uir's module docs
    console.warn("resetAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected openPendingList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.wardPharmacyBhtIssueReceiveControllerApi.openPendingList().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('openPendingList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSettle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.medicationAdministrationStockSettlementControllerApi.navigateToSettle().subscribe({
      next: () => {
        void this.router.navigateByUrl('/ward-medication-administration-settle');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSettle', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReturnAllPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.wardPharmacyReturnToPharmacyControllerApi.navigateToReturnAllPatients().subscribe({
      next: () => {
        void this.router.navigateByUrl('/ward-pharmacy-return-to-pharmacy');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReturnAllPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPendingList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyReturnFromWardReceiveControllerApi.navigateToPendingList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-return-from-ward-receive-list');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPendingList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRequestAllPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.directIssueReturnRequestControllerApi.navigateToRequestAllPatients().subscribe({
      next: () => {
        void this.router.navigateByUrl('/ward-direct-issue-return-request');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRequestAllPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPendingRequests(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // business logic not yet extracted for navigateToPendingRequests — see eir::uir's module docs
    console.warn("navigateToPendingRequests: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome "/inward/item_request_pending_list?faces-redirect=true" -> /item-request-pending-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_direct_issue_return_request_list?faces-redirect=true" -> /pharmacy-direct-issue-return-request-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.submitting.set(false);
  }

  protected navigateToSearchInwardBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.navigateToSearchInwardBills().subscribe({
      next: () => {
        void this.router.navigateByUrl('/ward-pharmacy-bht-issue-request-bill-search');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSearchInwardBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInwardLaboratoryDashboard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardLaboratoryControllerApi.navigateToInwardLaboratoryDashboard().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-lab-dashboard');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInwardLaboratoryDashboard', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatetoNursingWorkBench(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.nursingWorkBenchControllerApi.navigatetoNursingWorkBench().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-nurse-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatetoNursingWorkBench', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTheatreDashboard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.theatreDashboardControllerApi.navigateToTheatreDashboard().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTheatreDashboard', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTheatreScheduleCalendar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.inwardReservationControllerApi.navigateToTheatreScheduleCalendar().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTheatreScheduleCalendar', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCollectingCentreSelfBillingHome(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.collectingCentreSelfCommonControllerApi.navigateToCollectingCentreSelfBillingHome().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectingCentreSelfBillingHome', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCcDeposit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.agentAndCcPaymentControllerApi.navigateToCcDeposit().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collecting-centre-deposit-bill');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCcDeposit', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToGenerateBarcodes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientInvestigationControllerApi.navigateToGenerateBarcodes().subscribe({
      next: () => {
        void this.router.navigateByUrl('/generate-barcode-p');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToGenerateBarcodes', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLaboratoryManagementDashboard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laboratoryManagementControllerApi.navigateToLaboratoryManagementDashboard().subscribe({
      next: () => {
        void this.router.navigateByUrl('/laboratory-management-dashboard');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLaboratoryManagementDashboard', error);
        this.submitting.set(false);
      },
    });
  }

  protected toPrintWorksheets(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientInvestigationControllerApi.toPrintWorksheets().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toPrintWorksheets', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLabReportSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToLabReportSearch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/search-for-reporting-ondemand');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLabReportSearch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPatientReportSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToPatientReportSearch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/patient-reports-search');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientReportSearch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLabAnalytics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToLabAnalytics().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lab-summeries-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLabAnalytics', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDoctorDashboard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laboratoryDoctorDashboardControllerApi.navigateToDoctorDashboard().subscribe({
      next: () => {
        void this.router.navigateByUrl('/laboratory-doctor-dashboard');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDoctorDashboard', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTokenIndex(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.tokenControllerApi.navigateToTokenIndex().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-token-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTokenIndex', error);
        this.submitting.set(false);
      },
    });
  }

  protected pharmacyRetailSaleNative(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_bill_retail_sale_native?faces-redirect=true" -> /pharmacy-bill-retail-sale-native; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.retailSaleNativeSqlControllerApi.pharmacyRetailSaleNative().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('pharmacyRetailSaleNative', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyRetailSale(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): argument_type_unproven: pharmacySaleController.navigateToPharmacyRetailSale
    // business logic not yet extracted for navigateToPharmacyRetailSale — see eir::uir's module docs
    console.warn("navigateToPharmacyRetailSale: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    // TODO(nav): outcome "/optician/retail_sale?faces-redirect=true" -> /retail-sale; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_bill_retail_sale?faces-redirect=true" -> /pharmacy-bill-retail-sale; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.submitting.set(false);
  }

  protected navigateToPharmacyBillForCashierNativeFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_bill_retail_sale_for_cashier_native?faces-redirect=true" -> /pharmacy-bill-retail-sale-for-cashier-native; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.retailSaleForCashierNativeSqlControllerApi.navigateToPharmacyBillForCashierNativeFromMenu().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyBillForCashierNativeFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyBillForCashierFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleForCashierControllerApi.navigateToPharmacyBillForCashierFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-bill-retail-sale-for-cashier');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyBillForCashierFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacySaleWithoutStocks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleWithoutStockController.navigateToPharmacySaleWithoutStocks
    // business logic not yet extracted for navigateToPharmacySaleWithoutStocks — see eir::uir's module docs
    console.warn("navigateToPharmacySaleWithoutStocks: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-sale-without-stock; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.submitting.set(false);
  }

  protected navigateToAddNewPharmacyWholesaleDirectPurchaseBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyPurchaseControllerApi.navigateToAddNewPharmacyWholesaleDirectPurchaseBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-wholesale-pharmacy-purchase');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewPharmacyWholesaleDirectPurchaseBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetAllForDischargeIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleBhtControllerApi.resetAllForDischargeIssue().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('resetAllForDischargeIssue', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientPharmacyRequestedAndIssuedOverviewInPharmacy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardReportControllerBhtApi.navigateToInpatientPharmacyRequestedAndIssuedOverviewInPharmacy().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inpatient-pharmacy-requested-item-overview-by-bill');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInpatientPharmacyRequestedAndIssuedOverviewInPharmacy', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemMovementSummaryFromPharmacy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inpatientPharmacyItemMovementControllerApi.navigateToItemMovementSummaryFromPharmacy().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inpatient-pharmacy-item-movement-summary');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemMovementSummaryFromPharmacy', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientDirectIssuesByBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToInpatientDirectIssuesByBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-search-sale-bill-bht');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInpatientDirectIssuesByBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDealerPaymentIndex(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.navigateToDealerPaymentIndex().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-dealer-payment-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDealerPaymentIndex', error);
        this.submitting.set(false);
      },
    });
  }

  protected recreateModel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billSearchApi.recreateModel().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('recreateModel', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyBillSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToPharmacyBillSearch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-search-by-bill-type-atomic');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyBillSearch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientPharmacyItemListForPharmacy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardReportControllerBhtApi.navigateToInpatientPharmacyItemListForPharmacy().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-reports-inpatient-pharmacy-item-list');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInpatientPharmacyItemListForPharmacy', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyAnalytics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToPharmacyAnalytics().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-analytics');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyAnalytics', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddSurgeriesFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.surgeryBillControllerApi.navigateToAddSurgeriesFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/surgery-add');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddSurgeriesFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddServiceFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billBhtControllerApi.navigateToAddServiceFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-bill-service');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddServiceFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddInwardTimedServiceForTheatreFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardTimedItemControllerApi.navigateToAddInwardTimedServiceForTheatreFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/theater-inward-timed-service-consume-surgery');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddInwardTimedServiceForTheatreFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDirectPharmacyIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.transferIssueControllerApi.navigateToDirectPharmacyIssue().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-transfer-issue-direct-department');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDirectPharmacyIssue', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyTransferReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.reportsTransferApi.navigateToPharmacyTransferReports().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyTransferReports', error);
        this.submitting.set(false);
      },
    });
  }

  protected recreateModel2(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billSearchApi.recreateModel2().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('recreateModel2', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToChannelBookingFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    // TODO(nav): outcome "/channel/channel_booking?faces-redirect=true" -> /channel-booking; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.bookingControllerApi.navigateToChannelBookingFromMenu().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToChannelBookingFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToChannelBookingFromMenuByDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    // TODO(nav): outcome "/channel/channel_booking_by_date?faces-redirect=true" -> /channel-booking-by-date; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.bookingControllerViewScopeApi.navigateToChannelBookingFromMenuByDate().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToChannelBookingFromMenuByDate', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToChannelBookingFromMenuByMonth(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    // TODO(nav): outcome "/channel/channel_booking_by_month?faces-redirect=true" -> /channel-booking-by-month; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.bookingControllerViewScopeMonthApi.navigateToChannelBookingFromMenuByMonth().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToChannelBookingFromMenuByMonth', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToScheduleCalendarFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerViewScopeApi.navigateToScheduleCalendarFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/schedule-calendar');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToScheduleCalendarFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToChannelQueueFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.navigateToChannelQueueFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/channel-queue');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToChannelQueueFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToChannelDisplayFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.navigateToChannelDisplayFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/channel-display');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToChannelDisplayFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPastChannelBookingFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pastBookingControllerApi.navigateToPastChannelBookingFromMenu().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPastChannelBookingFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetToStartFromSelectingSpeciality(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.resetToStartFromSelectingSpeciality
    // business logic not yet extracted for resetToStartFromSelectingSpeciality — see eir::uir's module docs
    console.warn("resetToStartFromSelectingSpeciality: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelScheduleController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makenull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: channelStaffPaymentBillController.makenull
    // business logic not yet extracted for makenull — see eir::uir's module docs
    console.warn("makenull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToClinicSessions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.clinicControllerApi.navigateToClinicSessions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/sessions');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToClinicSessions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToClinicCalendar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.clinicControllerApi.navigateToClinicCalendar().subscribe({
      next: () => {
        void this.router.navigateByUrl('/calendar');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToClinicCalendar', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToClinicQueue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.clinicControllerApi.navigateToClinicQueue().subscribe({
      next: () => {
        void this.router.navigateByUrl('/queue');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToClinicQueue', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToClinicDisplay(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.clinicControllerApi.navigateToClinicDisplay().subscribe({
      next: () => {
        void this.router.navigateByUrl('/display');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToClinicDisplay', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToClinicSchedule(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.clinicControllerApi.navigateToClinicSchedule().subscribe({
      next: () => {
        void this.router.navigateByUrl('/schedule');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToClinicSchedule', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToClinicReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.clinicControllerApi.navigateToClinicReports().subscribe({
      next: () => {
        void this.router.navigateByUrl('/clinic-reports');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToClinicReports', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpticianPatientManagement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opticianControllerApi.navigateToOpticianPatientManagement().subscribe({
      next: () => {
        void this.router.navigateByUrl('/patient-management');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpticianPatientManagement', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpticianAppointmentManagement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opticianControllerApi.navigateToOpticianAppointmentManagement().subscribe({
      next: () => {
        void this.router.navigateByUrl('/appointment-management');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpticianAppointmentManagement', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpticianStockManagement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opticianControllerApi.navigateToOpticianStockManagement().subscribe({
      next: () => {
        void this.router.navigateByUrl('/stock-management');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpticianStockManagement', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpticianProductCatalog(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opticianControllerApi.navigateToOpticianProductCatalog().subscribe({
      next: () => {
        void this.router.navigateByUrl('/product-catalog');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpticianProductCatalog', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPaymentManagement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    // TODO(nav): outcome "/payments/pay_index?faces-redirect=true" -> /pay-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.financialTransactionControllerApi.navigateToPaymentManagement().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPaymentManagement', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSearchRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.requestControllerApi.navigateToSearchRequest().subscribe({
      next: () => {
        void this.router.navigateByUrl('/view-request');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSearchRequest', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToShiftTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffShiftController.navigateToShiftTable
    // business logic not yet extracted for navigateToShiftTable — see eir::uir's module docs
    console.warn("navigateToShiftTable: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /hr-shift-table; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.submitting.set(false);
  }

  protected navigateToShiftTableFingerPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffShiftControllerApi.navigateToShiftTableFingerPrint().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-shift-table-finger-print');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToShiftTableFingerPrint', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToExtraTime(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffAdditionalFormControllerApi.navigateToExtraTime().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-form-staff-additional-extra');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToExtraTime', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToExtraShift(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffAdditionalFormControllerApi.navigateToExtraShift().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-form-staff-additional-shift');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToExtraShift', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToExtraShiftDayOff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffAdditionalFormControllerApi.navigateToExtraShiftDayOff().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-form-staff-additional-shift-day-off');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToExtraShiftDayOff', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSalaryAdvance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffSalaryControllerApi.navigateToSalaryAdvance().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-staff-salary-advance');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSalaryAdvance', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSalary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffSalaryControllerApi.navigateToSalary().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-staff-salary');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSalary', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSalarySpecial(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffSalaryControllerApi.navigateToSalarySpecial().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-staff-salary-special');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSalarySpecial', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSalaryPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffSalaryControllerApi.navigateToSalaryPrint().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-staff-salary-print');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSalaryPrint', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToProcessIndex(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.processControllerApi.navigateToProcessIndex().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-process-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToProcessIndex', error);
        this.submitting.set(false);
      },
    });
  }

  protected toSearchPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.toSearchPatient().subscribe({
      next: () => {
        void this.router.navigateByUrl('/emr-patient-search');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toSearchPatient', error);
        this.submitting.set(false);
      },
    });
  }

  protected toAddNewPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: patientController.toAddNewPatient
    // business logic not yet extracted for toAddNewPatient — see eir::uir's module docs
    console.warn("toAddNewPatient: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /webapp-emr-patient; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.submitting.set(false);
  }

  protected navigateToClinicalQueue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.emrControllerApi.navigateToClinicalQueue().subscribe({
      next: () => {
        void this.router.navigateByUrl('/clinical-queue');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToClinicalQueue', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToClinicalReportsIndex(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.emrControllerApi.navigateToClinicalReportsIndex().subscribe({
      next: () => {
        void this.router.navigateByUrl('/emr-reports-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToClinicalReportsIndex', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSettings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.emrControllerApi.navigateToSettings().subscribe({
      next: () => {
        void this.router.navigateByUrl('/emr-settings-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSettings', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEmrAdmin(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.emrControllerApi.navigateToEmrAdmin().subscribe({
      next: () => {
        void this.router.navigateByUrl('/emr-admin-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToEmrAdmin', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAnalytics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToAnalytics().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-analytics-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAnalytics', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToChangePasswordByUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.sessionControllerApi.navigateToChangePasswordByUser().subscribe({
      next: () => {
        void this.router.navigateByUrl('/user-change-password');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToChangePasswordByUser', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMyAuthenticator(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.twoFactorAuthControllerApi.navigateToMyAuthenticator().subscribe({
      next: () => {
        void this.router.navigateByUrl('/user-authenticator');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMyAuthenticator', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToChangeOwnTheme(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.themeControllerApi.navigateToChangeOwnTheme().subscribe({
      next: () => {
        void this.router.navigateByUrl('/user-theme');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToChangeOwnTheme', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageOwnWebUserPreferences(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.sessionControllerApi.navigateToManageOwnWebUserPreferences().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageOwnWebUserPreferences', error);
        this.submitting.set(false);
      },
    });
  }

  protected toManageMyApiKeys(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.apiKeyControllerApi.toManageMyApiKeys().subscribe({
      next: () => {
        void this.router.navigateByUrl('/user-api-key');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toManageMyApiKeys', error);
        this.submitting.set(false);
      },
    });
  }

  protected toAiChat(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.aiChatControllerApi.toAiChat().subscribe({
      next: () => {
        void this.router.navigateByUrl('/ai-chat');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAiChat', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAboutSoftware(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.versionControllerApi.navigateToAboutSoftware().subscribe({
      next: () => {
        void this.router.navigateByUrl('/about-software');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAboutSoftware', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageUsers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webUserControllerApi.navigateToManageUsers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-users-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageUsers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStaffAssistedRegistration(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    // TODO(nav): outcome "/admin/client_portal/staff_assisted_registration?faces-redirect=true" -> /staff-assisted-registration; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/menu.xhtml)
    this.clientPortalStaffRegistrationControllerApi.navigateToStaffAssistedRegistration().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStaffAssistedRegistration', error);
        this.submitting.set(false);
      },
    });
  }

  protected toAdminManageInstitutions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.institutionControllerApi.toAdminManageInstitutions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-institutions-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAdminManageInstitutions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageStaffIndex(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffControllerApi.navigateToManageStaffIndex().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-manage-staff-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageStaffIndex', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLimsAdminIndex(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.navigateToLimsAdminIndex().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-lims-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLimsAdminIndex', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageForms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.formFormatControllerApi.navigateToManageForms().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-forms-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageForms', error);
        this.submitting.set(false);
      },
    });
  }

  protected toManageItemIndex(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.toManageItemIndex().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-items-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toManageItemIndex', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManagePharmaceuticals(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToManagePharmaceuticals().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-admin-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManagePharmaceuticals', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdminFee(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.feeControllerApi.navigateToAdminFee().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-pricing-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdminFee', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMembershipAdministrationIndex(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.membershipControllerApi.navigateToMembershipAdministrationIndex().subscribe({
      next: () => {
        void this.router.navigateByUrl('/membership-admin-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMembershipAdministrationIndex', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdminDataAdministration(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataAdministrationControllerApi.navigateToAdminDataAdministration().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-data-administration');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdminDataAdministration', error);
        this.submitting.set(false);
      },
    });
  }

  protected refreshCashNetTotalForMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.financialTransactionControllerApi.refreshCashNetTotalForMenu().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('refreshCashNetTotalForMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected logout(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.sessionControllerApi.logout().subscribe({
      next: (answer) => {
        this.dialogHost.run(answer, { onReturn: () => {  }, update: (id) => { this.reloadTarget(id); } });
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('logout', error);
        this.submitting.set(false);
      },
    });
  }

  /** The ids a server answer asks to re-render; an id this screen does not hold is ignored. */
  private reloadTarget(id: string): void {
    switch (id.split(':').pop()) {
      default:
        break;
    }
  }
}
