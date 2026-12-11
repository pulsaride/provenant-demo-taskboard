import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { AdmissionPatientChangeControllerApi } from '../api/admission-patient-change-controller.api';
import { BhtEditControllerApi } from '../api/bht-edit-controller.api';
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { BillBhtControllerApi } from '../api/bill-bht-controller.api';
import { InpatientPharmacyItemMovementControllerApi } from '../api/inpatient-pharmacy-item-movement-controller.api';
import { InwardAdditionalChargeControllerApi } from '../api/inward-additional-charge-controller.api';
import { InwardPharmacyEncounterReportControllerApi } from '../api/inward-pharmacy-encounter-report-controller.api';
import { InwardProfessionalBillControllerApi } from '../api/inward-professional-bill-controller.api';
import { InwardReportControllerBhtApi } from '../api/inward-report-controller-bht.api';
import { InwardReservationControllerApi } from '../api/inward-reservation-controller.api';
import { InwardSearchApi } from '../api/inward-search.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientTransferControllerApi } from '../api/patient-transfer-controller.api';
import { PharmacySaleBhtControllerApi } from '../api/pharmacy-sale-bht-controller.api';
import { PostFinalBillInwardPaymentControllerApi } from '../api/post-final-bill-inward-payment-controller.api';
import { SurgeryBillControllerApi } from '../api/surgery-bill-controller.api';

@Component({
  selector: 'app-admission-profile',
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
        <div class="ui-growl ui-widget" id="inpatientDashboardGrowl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between">
                <div><label class="mt-2 mx-3">Inpatient Dashboard</label><!-- TODO(ui_text): conditional_rendering:content_not_static --></div>
                <div>
                  <div class="d-flex gap-2">
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <button type="button" (click)="navigateToSearchAdmissions()" [disabled]="submitting()">Back to Search Admission</button>
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
                  </div>
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="d-flex flex-wrap gap-4 align-items-center p-3 mb-2 rounded" style="background:#f0f4f8; border-left:6px solid #0d6efd;">
              <div>
                <div class="text-muted small">Name</div>
                <div class="fs-4 fw-bold"><!-- TODO(widget): output bound to admissionController.current.patient.person.nameWithTitle not emitted: endpoint_not_available --></div>
              </div>
              <div>
                <div class="text-muted small">Age</div>
                <div class="fs-4 fw-bold"><!-- TODO(widget): output bound to admissionController.current.patient.person.ageAsString not emitted: endpoint_not_available --></div>
              </div>
              <div>
                <div class="text-muted small">Sex</div>
                <div class="fs-4 fw-bold"><!-- TODO(widget): output bound to admissionController.current.patient.person.sex not emitted: endpoint_not_available --></div>
              </div>
              <div>
                <div class="text-muted small">BHT No</div>
                <div class="fs-4 fw-bold"><!-- TODO(widget): output bound to admissionController.current.bhtNo not emitted: endpoint_not_available --></div>
              </div>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(widget): p:tag bound to label not emitted: widget_not_proven -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(widget): p:tag bound to label not emitted: widget_not_proven -->
            </div>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToOpdPatientEdit()" [disabled]="submitting()">Add Patient Data</button>
            <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
            <button type="button" (click)="navigateToEditAdmission()" [disabled]="submitting()">Edit Admission Details</button>
            <button type="button" (click)="navigateToChangeAdmissionPatientFromProfile()" [disabled]="submitting()">Change Patient</button>
            <button type="button" (click)="markRapidTempAdmissionComplete()" [disabled]="submitting()">Mark as Verified</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToAppointmentDepositConversion()" [disabled]="submitting()">Convert to Inward Deposit</button>
            <div class="row">
              <div class="col-3">
                <div class="m-1">
                  <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                  <div class="row">
                    <div class="col-md-5"><label>Name</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(widget): output bound to admissionController.current.patient.person.nameWithTitle not emitted: endpoint_not_available --></div>
                    <div class="col-md-5"><label>Gender</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(widget): output bound to admissionController.current.patient.person.sex not emitted: endpoint_not_available --></div>
                    <div class="col-md-5"><label>Age</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(widget): output bound to admissionController.current.patient.person.ageAsString not emitted: endpoint_not_available --></div>
                    <div class="col-md-5"><label>Mobile No.</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(widget): output bound to admissionController.current.patient.person.mobile not emitted: endpoint_not_available --></div>
                    <div class="col-md-5"><label>Phone No.</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(widget): output bound to admissionController.current.patient.person.phone not emitted: endpoint_not_available --></div>
                    <div class="col-md-5"><label>NIC</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(ui_text): text_expression_not_carried --></div>
                    <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                    <label>Registration Source</label>
                    <label class="mx-2">:</label>
                    <!-- TODO(widget): p:badge bound to label not emitted: widget_not_proven -->
                  </div>
                </div>
                <div class="m-1"><!-- TODO(ui_text): component_library_not_modelled --></div>
                <div class="m-1">
                  <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <div class="alert alert-warning py-1 px-2 my-1" role="alert"><!-- TODO(ui_text): text_expression_not_carried --></div>
                </div>
              </div>
              <div class="col-3">
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToEditAdmission()" [disabled]="submitting()">Edit Admission</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToOpdPatientEdit()" [disabled]="submitting()">Edit Patient Details</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToEditPaymentDetails()" [disabled]="submitting()">Edit Payment Details</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToCancelAdmission()" [disabled]="submitting()">Cancel Admission</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to admissionController.navigateToAdmissionProfileById not emitted: endpoint_not_available -->
                <button type="button" (click)="navigateToAddBabyAdmission()" [disabled]="submitting()">Add Baby Admission</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:repeat bound to admissionController.childAdmissions not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <label class="fw-bold">Current Package: </label>
      <!-- TODO(widget): output bound to admissionController.current.inpatientPackage.name not emitted: endpoint_not_available -->
                <button type="button" (click)="navigateToPackageChange()" [disabled]="submitting()">Change Package</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to admissionController.current.lastProcessBy.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to admissionController.current.lastProcessAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to admissionController.current.totalAtFinalProcessing not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to admissionController.current.discountAvailableAtFinalProcessing not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to admissionController.current.totalPatientPaidAtFinalProcessing not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to admissionController.current.totalCompanyPaidAtFinalProcessing not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to admissionController.current.amountDueAtFinalProcessing not emitted: endpoint_not_available -->
                <button type="button" (click)="navigateToIntrimBillFromPatientProfile()" [disabled]="submitting()">Interim Bill</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToProvisionalBillForAdmission()" [disabled]="submitting()">Provisional Bill</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToFinalBillForAdmission()" [disabled]="submitting()">Final Bill</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToManageFinalBills()" [disabled]="submitting()">Manage Final Bills</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToPostDischargeReports()" [disabled]="submitting()">Post-Discharge Reports</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateDoctorPayment()" [disabled]="submitting()">Make a Payment</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateMakeDeposit()" [disabled]="submitting()">Make a Deposit</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToPostFinalPayment()" [disabled]="submitting()">Post Final Payment</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToIntrimBillEstimate()" [disabled]="submitting()">Estimated Bill</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to professionalPaymentHoldController.navigateToProfessionalPaymentHold not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to professionalFeeHoldController.navigateToProfessionalFeeHold not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToAddServicesFromAdmissionProfile()" [disabled]="submitting()">Add Services &amp; Investigations</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToAddOutsideChargeFromInpatientProfile()" [disabled]="submitting()">Add Outside Charges</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to inwardProfessionalBillController.navigateToAddProfessionalFeesFromInpatientProfile not emitted: endpoint_not_available -->
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToAddEstimatedProfessionalFeeFromInpatientProfile()" [disabled]="submitting()">Add Estimated Professional Fee</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to inwardTimedItemController.navigateToAddInwardTimedServicesFromInpatientProfile not emitted: endpoint_not_available -->
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to admissionController.activePatientRooms not emitted: endpoint_not_available -->
                <button type="button" (click)="navigateToPatientRoomDetails()" [disabled]="submitting()">Room Details</button>
                <button type="button" (click)="navigateToAddRoom()" [disabled]="submitting()">Add New Room</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToAddGuardianRoom()" [disabled]="submitting()">Add Guardian Room</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToRoomChange()" [disabled]="submitting()">Room Change</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToGuardianRoomChange()" [disabled]="submitting()">Guardian Room Change</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to patientTransferController.navigateToInitiateTransferForAdmission not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to patientTransferController.navigateToPatientAcceptForAdmission not emitted: endpoint_not_available -->
              </div>
              <div class="col-3">
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to bhtSummeryController.surgeryBills not emitted: endpoint_not_available -->
                <button type="button" (click)="navigateToAddSurgeriesFromAdmissionProfile()" [disabled]="submitting()">Add Surgeries</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToSurgeryListFromAdmissionProfile()" [disabled]="submitting()">Manage Surgeries</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to patientTransferController.navigateToSendToTheatre not emitted: endpoint_not_available -->
                <button type="button" (click)="navigateToTheatreAccept()" [disabled]="submitting()">Accept Theatre Patient</button>
      <!-- TODO(widget): call bound to patientTransferController.navigateToTheatreStatus not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to patientTransferController.acceptReturnToWardForAdmission not emitted: endpoint_not_available -->
                <button type="button" (click)="navigateToTheatreScheduleCalendar()" [disabled]="submitting()">Theatre Schedule</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): call bound to inpatientClinicalDataController.navigateToClinicalDischargeFromAdmission not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to nursingDischargeController.navigateToNursingDischarge not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to nursingDischargeController.navigateToPhysicalDischarge not emitted: endpoint_not_available -->
                <button type="button" (click)="navigateToManageAllergies()" [disabled]="submitting()">Manage Allergies</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToPatientProfileFromAdmissionProfile()" [disabled]="submitting()">Patient History</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToInpatientClinicalAssessmentList()" [disabled]="submitting()">Clinical Notes</button>
      <!-- TODO(widget): call bound to inpatientClinicalDataController.navigateToInwardMedicinesFromAdmission not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to inpatientClinicalDataController.navigateToWardMedicinesTimeline not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to inpatientClinicalDataController.navigateToDischargeMedicinesFromAdmission not emitted: endpoint_not_available -->
                <button type="button" (click)="navigateToInpatientInvestigations()" [disabled]="submitting()">Investigations</button>
                <button type="button" (click)="navigateToInpatientImages()" [disabled]="submitting()">Images</button>
                <button type="button" (click)="navigateToInpatientDiagnosisCard()" [disabled]="submitting()">Diagnosis Card</button>
      <!-- TODO(widget): call bound to inpatientEventHistoryController.navigateToEventHistory not emitted: endpoint_not_available -->
              </div>
              <div class="col-3">
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPharmacyBhtRequest()" [disabled]="submitting()">Request from Pharmacy</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="resetAll()" [disabled]="submitting()">Direct Issue to BHTs</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="resetAllForDischargeIssue()" [disabled]="submitting()">Issue Discharge Medicines</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="resetAll()" [disabled]="submitting()">Direct Issue to Theatre Cases</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to wardPharmacyBhtIssueReceiveController.navigateToPendingListForAdmission not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to wardPharmacyReturnToPharmacyController.navigateToReturn not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to directIssueReturnRequestController.navigateToRequestForEncounter not emitted: endpoint_not_available -->
                <button type="button" (click)="navigateToInpatientPharmacyRequestsList()" [disabled]="submitting()">Pharmacy Requests</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToInpatientPharmacyRequestDraftsList()" [disabled]="submitting()">Draft Pharmacy Requests</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToInpatientPharmacyDirectIssuesList()" [disabled]="submitting()">Direct Issues</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToInpatientPharmacyReturnsList()" [disabled]="submitting()">Issue Returns</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToInpatientPharmacyUnacceptedIssuesList()" [disabled]="submitting()">Unaccepted Issues</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToItemMovementSummaryForAdmission()" [disabled]="submitting()">Pharmacy Item Summary</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): call bound to inwardFormController.navigateToInwardFormsFromAdmissionProfile not emitted: endpoint_not_available -->
                <button type="button" (click)="navigateToInpatientDocuments()" [disabled]="submitting()">Uploads</button>
                <button type="button" (click)="navigateToInpatientLetters()" [disabled]="submitting()">Letters</button>
      <!-- TODO(widget): call bound to inpatientEmailComposeController.startComposeForAdmission not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to emailController.navigateToAdmissionSentEmails not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToInpatientPharmacyItemListDto()" [disabled]="submitting()">Pharmacy Issue Summary</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToInpatientServiceItemListDto()" [disabled]="submitting()">Service Summary</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToInpatientServiceBillListDto()" [disabled]="submitting()">All Inward Service Bills</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToInpatientPaymentBillListDto()" [disabled]="submitting()">Payments &amp; Cancellations</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToInpatientPharmacyAndServiceItemListDto()" [disabled]="submitting()">Pharmacy &amp; Services Summary</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                <button type="button" (click)="navigateToInpatientLabItemList()" [disabled]="submitting()">Lab Bill Summary</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to encounterLaboratoryChartViewController.navigateToProcessInvestigations not emitted: endpoint_not_available -->
                <button type="button" (click)="navigateToInpatientPharmacyItemList()" [disabled]="submitting()">Pharmacy Issue Summary (Legacy)</button>
                <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/inward-bill-surgery-issue">inward-bill-surgery-issue</button>
      <button type="button" routerLink="/patient-surgery">patient-surgery</button>
      <button type="button" routerLink="/pharmacy-bill-issue-bht">pharmacy-bill-issue-bht</button>
      <button type="button" routerLink="/pharmacy-discharge-medicine-issue">pharmacy-discharge-medicine-issue</button>
      <!-- TODO(p:commandButton class=ui-button-secondary event=action process=&#64;this update=form) bound to admissionController.markRapidTempAdmissionComplete: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class AdmissionProfileComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly admissionPatientChangeControllerApi: AdmissionPatientChangeControllerApi,
    private readonly bhtEditControllerApi: BhtEditControllerApi,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly billBhtControllerApi: BillBhtControllerApi,
    private readonly inpatientPharmacyItemMovementControllerApi: InpatientPharmacyItemMovementControllerApi,
    private readonly inwardAdditionalChargeControllerApi: InwardAdditionalChargeControllerApi,
    private readonly inwardPharmacyEncounterReportControllerApi: InwardPharmacyEncounterReportControllerApi,
    private readonly inwardProfessionalBillControllerApi: InwardProfessionalBillControllerApi,
    private readonly inwardReportControllerBhtApi: InwardReportControllerBhtApi,
    private readonly inwardReservationControllerApi: InwardReservationControllerApi,
    private readonly inwardSearchApi: InwardSearchApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly patientTransferControllerApi: PatientTransferControllerApi,
    private readonly pharmacySaleBhtControllerApi: PharmacySaleBhtControllerApi,
    private readonly postFinalBillInwardPaymentControllerApi: PostFinalBillInwardPaymentControllerApi,
    private readonly surgeryBillControllerApi: SurgeryBillControllerApi,
  ) {}
  // TODO(nav): outcome "/inward/inward_timed_service_consume?faces-redirect=true" -> /inward-timed-service-consume; action method navigateToAddInwardTimedServicesFromInpatientProfile(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome "/inward/inward_bill_professional?faces-redirect=true" -> /inward-bill-professional; action method navigateToAddProfessionalFeesFromInpatientProfile(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToAdmissionProfileById(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToAdmissionSentEmails(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome "/inward/inward_clinical_discharge?faces-redirect=true" -> /inward-clinical-discharge; action method navigateToClinicalDischargeFromAdmission(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome "/inward/inward_assessment_discharge_medicines?faces-redirect=true" -> /inward-assessment-discharge-medicines; action method navigateToDischargeMedicinesFromAdmission(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToEventHistory(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome "/inward/inward_transfer_initiate?faces-redirect=true" -> /inward-transfer-initiate; action method navigateToInitiateTransferForAdmission(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToInwardFormsFromAdmissionProfile(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToInwardMedicinesFromAdmission(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome "/inward/inward_nursing_discharge?faces-redirect=true" -> /inward-nursing-discharge; action method navigateToNursingDischarge(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToPatientAcceptForAdmission(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome "/ward/ward_pharmacy_bht_issue_receive_list_for_admission?faces-redirect=true" -> /ward-pharmacy-bht-issue-receive-list-for-admission; action method navigateToPendingListForAdmission(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome "/inward/inward_physical_discharge?faces-redirect=true" -> /inward-physical-discharge; action method navigateToPhysicalDischarge(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome "/lab/bht_lab_investigation_list?faces-redirect=true" -> /bht-lab-investigation-list; action method navigateToProcessInvestigations(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome "/inward/inward_professional_fee_hold?faces-redirect=true" -> /inward-professional-fee-hold; action method navigateToProfessionalFeeHold(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome "/inward/inward_professional_payment_hold?faces-redirect=true" -> /inward-professional-payment-hold; action method navigateToProfessionalPaymentHold(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToRequestForEncounter(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome "/ward/ward_direct_issue_return_request?faces-redirect=true" -> /ward-direct-issue-return-request; action method navigateToRequestForEncounter(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToReturn(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome "/ward/ward_pharmacy_return_to_pharmacy?faces-redirect=true" -> /ward-pharmacy-return-to-pharmacy; action method navigateToReturn(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome "/inward/inward_send_to_theatre?faces-redirect=true" -> /inward-send-to-theatre; action method navigateToSendToTheatre(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToTheatreStatus(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToWardMedicinesTimeline(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/admission_profile.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method startComposeForAdmission(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/admission_profile.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-admission-profile-xhtml');
  }

  protected navigateToSearchAdmissions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.navigateToSearchAdmissions().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/inpatient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToSearchAdmissions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBackNursingWorkBench(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.nursingWorkBenchControllerApi.navigateToBackNursingWorkBench().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/webapp-nurse-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToBackNursingWorkBench', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdPatientEdit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/admission_profile.xhtml)
    this.patientControllerApi.navigateToOpdPatientEdit().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToOpdPatientEdit', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEditAdmission(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/admission_profile.xhtml)
    this.admissionControllerApi.navigateToEditAdmission().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToEditAdmission', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToChangeAdmissionPatientFromProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionPatientChangeControllerApi.navigateToChangeAdmissionPatientFromProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/inward-change-patient');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToChangeAdmissionPatientFromProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected markRapidTempAdmissionComplete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.markRapidTempAdmissionComplete().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('markRapidTempAdmissionComplete', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAppointmentDepositConversion(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/admission_profile.xhtml)
    this.admissionControllerApi.navigateToAppointmentDepositConversion().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAppointmentDepositConversion', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEditPaymentDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/admission_profile.xhtml)
    this.bhtEditControllerApi.navigateToEditPaymentDetails().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToEditPaymentDetails', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCancelAdmission(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/admission_profile.xhtml)
    this.bhtEditControllerApi.navigateToCancelAdmission().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCancelAdmission', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddBabyAdmission(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/admission_profile.xhtml)
    this.admissionControllerApi.navigateToAddBabyAdmission().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAddBabyAdmission', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPackageChange(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.navigateToPackageChange().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/inward-package-change');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToPackageChange', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToIntrimBillFromPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/admission_profile.xhtml)
    this.bhtSummeryControllerApi.navigateToIntrimBillFromPatientProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToIntrimBillFromPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToProvisionalBillForAdmission(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardSearchApi.navigateToProvisionalBillForAdmission().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToProvisionalBillForAdmission', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFinalBillForAdmission(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardSearchApi.navigateToFinalBillForAdmission().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToFinalBillForAdmission', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageFinalBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardSearchApi.navigateToManageFinalBills().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToManageFinalBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPostDischargeReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/admission_profile.xhtml)
    // TODO(nav): outcome "/inward/reports/post_discharge_reports?faces-redirect=true" -> /post-discharge-reports; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardReportControllerBhtApi.navigateToPostDischargeReports().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToPostDischargeReports', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateDoctorPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    // TODO(nav): outcome "/inward/inward_bill_payment?faces-redirect=true" -> /inward-bill-payment; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardSearchApi.navigateDoctorPayment().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateDoctorPayment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateMakeDeposit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardSearchApi.navigateMakeDeposit().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateMakeDeposit', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPostFinalPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    // TODO(nav): outcome "/inward/admission_profile?faces-redirect=true" -> /admission-profile; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    // TODO(nav): outcome "/inward/inward_bill_post_final_payment?faces-redirect=true" -> /inward-bill-post-final-payment; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    this.postFinalBillInwardPaymentControllerApi.navigateToPostFinalPayment().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToPostFinalPayment', error);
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
        this.facesMessages.clear();
        void this.router.navigateByUrl('/inward-bill-intrim-estimate');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToIntrimBillEstimate', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddServicesFromAdmissionProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billBhtControllerApi.navigateToAddServicesFromAdmissionProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/inward-bill-service');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAddServicesFromAdmissionProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddOutsideChargeFromInpatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardAdditionalChargeControllerApi.navigateToAddOutsideChargeFromInpatientProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/inward-bill-outside-charge');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAddOutsideChargeFromInpatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddEstimatedProfessionalFeeFromInpatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardProfessionalBillControllerApi.navigateToAddEstimatedProfessionalFeeFromInpatientProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/inward-bill-professional-estimate');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAddEstimatedProfessionalFeeFromInpatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPatientRoomDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/admission_profile.xhtml)
    this.admissionControllerApi.navigateToPatientRoomDetails().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToPatientRoomDetails', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddRoom(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.navigateToAddRoom().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/inward-add-room');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAddRoom', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddGuardianRoom(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.navigateToAddGuardianRoom().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/inward-add-guardian-room');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAddGuardianRoom', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRoomChange(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.navigateToRoomChange().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/inward-room-change');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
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
        this.facesMessages.clear();
        void this.router.navigateByUrl('/inward-room-change-guardian');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToGuardianRoomChange', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddSurgeriesFromAdmissionProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.surgeryBillControllerApi.navigateToAddSurgeriesFromAdmissionProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/surgery-add');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAddSurgeriesFromAdmissionProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSurgeryListFromAdmissionProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.surgeryBillControllerApi.navigateToSurgeryListFromAdmissionProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/inward-bill-surgery-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToSurgeryListFromAdmissionProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTheatreAccept(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientTransferControllerApi.navigateToTheatreAccept().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/theatre-patient-accept');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToTheatreAccept', error);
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardReservationControllerApi.navigateToTheatreScheduleCalendar().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToTheatreScheduleCalendar', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageAllergies(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/admission_profile.xhtml)
    this.bhtEditControllerApi.navigateToManageAllergies().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToManageAllergies', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPatientProfileFromAdmissionProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/admission_profile.xhtml)
    this.patientControllerApi.navigateToPatientProfileFromAdmissionProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToPatientProfileFromAdmissionProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientClinicalAssessmentList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/admission_profile.xhtml)
    this.admissionControllerApi.navigateToInpatientClinicalAssessmentList().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientClinicalAssessmentList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientInvestigations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/admission_profile.xhtml)
    this.admissionControllerApi.navigateToInpatientInvestigations().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientInvestigations', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientImages(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/admission_profile.xhtml)
    this.admissionControllerApi.navigateToInpatientImages().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientImages', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientDiagnosisCard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/admission_profile.xhtml)
    this.admissionControllerApi.navigateToInpatientDiagnosisCard().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientDiagnosisCard', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyBhtRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.navigateToPharmacyBhtRequest().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/ward-pharmacy-bht-issue-request-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToPharmacyBhtRequest', error);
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
    // business logic not yet extracted for resetAll — see eir::uir's module docs
    console.warn("resetAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected resetAllForDischargeIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleBhtControllerApi.resetAllForDischargeIssue().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('resetAllForDischargeIssue', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientPharmacyRequestsList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/admission_profile.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_requests_list?faces-redirect=true" -> /inpatient-pharmacy-requests-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardPharmacyEncounterReportControllerApi.navigateToInpatientPharmacyRequestsList().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientPharmacyRequestsList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientPharmacyRequestDraftsList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/admission_profile.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_request_drafts_list?faces-redirect=true" -> /inpatient-pharmacy-request-drafts-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardPharmacyEncounterReportControllerApi.navigateToInpatientPharmacyRequestDraftsList().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientPharmacyRequestDraftsList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientPharmacyDirectIssuesList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/admission_profile.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_direct_issues_list?faces-redirect=true" -> /inpatient-pharmacy-direct-issues-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardPharmacyEncounterReportControllerApi.navigateToInpatientPharmacyDirectIssuesList().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientPharmacyDirectIssuesList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientPharmacyReturnsList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/admission_profile.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_returns_list?faces-redirect=true" -> /inpatient-pharmacy-returns-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardPharmacyEncounterReportControllerApi.navigateToInpatientPharmacyReturnsList().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientPharmacyReturnsList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientPharmacyUnacceptedIssuesList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/admission_profile.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_unaccepted_issues_list?faces-redirect=true" -> /inpatient-pharmacy-unaccepted-issues-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardPharmacyEncounterReportControllerApi.navigateToInpatientPharmacyUnacceptedIssuesList().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientPharmacyUnacceptedIssuesList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemMovementSummaryForAdmission(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/admission_profile.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_item_movement_summary?faces-redirect=true" -> /inpatient-pharmacy-item-movement-summary; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inpatientPharmacyItemMovementControllerApi.navigateToItemMovementSummaryForAdmission().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToItemMovementSummaryForAdmission', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientDocuments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/admission_profile.xhtml)
    this.admissionControllerApi.navigateToInpatientDocuments().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientDocuments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientLetters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/admission_profile.xhtml)
    this.admissionControllerApi.navigateToInpatientLetters().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientLetters', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientPharmacyItemListDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/admission_profile.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_item_list_dto?faces-redirect=true" -> /inpatient-pharmacy-item-list-dto; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardReportControllerBhtApi.navigateToInpatientPharmacyItemListDto().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientPharmacyItemListDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientServiceItemListDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/admission_profile.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_service_item_list_dto?faces-redirect=true" -> /inpatient-service-item-list-dto; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardReportControllerBhtApi.navigateToInpatientServiceItemListDto().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientServiceItemListDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientServiceBillListDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/admission_profile.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_service_bill_list_dto?faces-redirect=true" -> /inpatient-service-bill-list-dto; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardReportControllerBhtApi.navigateToInpatientServiceBillListDto().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientServiceBillListDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientPaymentBillListDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/admission_profile.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_payment_bill_list_dto?faces-redirect=true" -> /inpatient-payment-bill-list-dto; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardReportControllerBhtApi.navigateToInpatientPaymentBillListDto().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientPaymentBillListDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientPharmacyAndServiceItemListDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/admission_profile.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_and_service_item_list_dto?faces-redirect=true" -> /inpatient-pharmacy-and-service-item-list-dto; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardReportControllerBhtApi.navigateToInpatientPharmacyAndServiceItemListDto().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientPharmacyAndServiceItemListDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientLabItemList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/admission_profile.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_lab_investigation_item_list?faces-redirect=true" -> /inpatient-lab-investigation-item-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardReportControllerBhtApi.navigateToInpatientLabItemList().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientLabItemList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientPharmacyItemList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/admission_profile.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_item_list?faces-redirect=true" -> /inward-reports-inpatient-pharmacy-item-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/admission_profile.xhtml)
    this.inwardReportControllerBhtApi.navigateToInpatientPharmacyItemList().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientPharmacyItemList', error);
        this.submitting.set(false);
      },
    });
  }
}
