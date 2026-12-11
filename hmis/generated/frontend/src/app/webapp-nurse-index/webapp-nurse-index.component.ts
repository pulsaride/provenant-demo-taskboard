import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { BhtEditControllerApi } from '../api/bht-edit-controller.api';
import { BillBhtControllerApi } from '../api/bill-bht-controller.api';
import { DirectIssueReturnRequestControllerApi } from '../api/direct-issue-return-request-controller.api';
import { EmailControllerApi } from '../api/email-controller.api';
import { InwardAdditionalChargeControllerApi } from '../api/inward-additional-charge-controller.api';
import { InwardLaboratoryControllerApi } from '../api/inward-laboratory-controller.api';
import { InwardPharmacyEncounterReportControllerApi } from '../api/inward-pharmacy-encounter-report-controller.api';
import { InwardProfessionalBillControllerApi } from '../api/inward-professional-bill-controller.api';
import { InwardReportControllerBhtApi } from '../api/inward-report-controller-bht.api';
import { InwardReservationControllerApi } from '../api/inward-reservation-controller.api';
import { MedicationAdministrationStockSettlementControllerApi } from '../api/medication-administration-stock-settlement-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientTransferControllerApi } from '../api/patient-transfer-controller.api';
import { PharmacySaleBhtControllerApi } from '../api/pharmacy-sale-bht-controller.api';
import { RoomChangeControllerApi } from '../api/room-change-controller.api';
import { SurgeryBillControllerApi } from '../api/surgery-bill-controller.api';
import { WardPharmacyBhtIssueReceiveControllerApi } from '../api/ward-pharmacy-bht-issue-receive-controller.api';
import { WardPharmacyReturnToPharmacyControllerApi } from '../api/ward-pharmacy-return-to-pharmacy-controller.api';
import { InwardReportControllerBhtNavigateToInwardPaymentBillListForDepartmentRequest, NursingWorkBenchControllerBhtListView, NursingWorkBenchControllerRoomListView } from '../api/models';

@Component({
  selector: 'app-webapp-nurse-index',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, EzcompLoginComponent, FirstLoginComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center">
        <div class="ui-growl ui-widget" id="growl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
      </div>
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1524')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): output bound to sessionController.department.name not emitted: endpoint_not_available -->
        @for (room of nursingWorkBenchController.roomList; track $index) {
          <button type="button" (click)="selectAdmission(room.admissionId)">selectAdmission</button>
          <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): p:commandButton bound to currentRoomNo not emitted: widget_not_proven -->
        }
        @for (bht of nursingWorkBenchController.bhtList; track $index) {
          <button type="button" (click)="selectAdmission(bht.admissionId)">selectAdmission</button>
          <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): p:commandButton bound to bhtNo not emitted: widget_not_proven -->
        }
      <!-- TODO(widget): output bound to admissionController.current.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to admissionController.current.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to admissionController.current.patient.person.ageAsString not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to admissionController.current.patient.person.sex not emitted: endpoint_not_available -->
        <button type="button" (click)="navigateToEditAdmission()" [disabled]="submitting()">Edit Admission</button>
        <button type="button" (click)="prepereForNew()" [disabled]="submitting()">Edit Admission</button>
        <button type="button" (click)="navigateToRoomChange()" [disabled]="submitting()">Room Change (Deprecated)</button>
        <button type="button" (click)="recreate()" [disabled]="submitting()">Room Change (Deprecated)</button>
        <button type="button" (click)="navigateToGuardianRoomChange()" [disabled]="submitting()">Guardian Room Change (Deprecated)</button>
        <button type="button" (click)="recreate()" [disabled]="submitting()">Guardian Room Change (Deprecated)</button>
        <button type="button" (click)="navigateToListChildAdmissions()" [disabled]="submitting()">List Baby Admission</button>
        <button type="button" (click)="navigateToAddBabyAdmission()" [disabled]="submitting()">Add Baby Admission</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to inpatientClinicalDataController.navigateToClinicalDischargeFromAdmission not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to nursingDischargeController.navigateToNursingDischarge not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to nursingDischargeController.navigateToPhysicalDischarge not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to professionalPaymentHoldController.navigateToProfessionalPaymentHold not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to professionalFeeHoldController.navigateToProfessionalFeeHold not emitted: endpoint_not_available -->
        <button type="button" (click)="navigateToPatientProfileFromAdmissionProfile()" [disabled]="submitting()">Patient History</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToInpatientClinicalAssessmentList()" [disabled]="submitting()">Clinical Notes</button>
      <!-- TODO(widget): call bound to inpatientClinicalDataController.navigateToInwardMedicinesFromAdmission not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to inpatientClinicalDataController.navigateToWardMedicinesTimeline not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to inpatientClinicalDataController.navigateToDischargeMedicinesFromAdmission not emitted: endpoint_not_available -->
        <button type="button" (click)="navigateToInpatientInvestigations()" [disabled]="submitting()">Investigations</button>
        <button type="button" (click)="navigateToInpatientImages()" [disabled]="submitting()">Images</button>
        <button type="button" (click)="navigateToInpatientDiagnosisCard()" [disabled]="submitting()">Diagnosis Card</button>
        <button type="button" (click)="navigateToAddRoom()" [disabled]="submitting()">Add New Room</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToAddGuardianRoom()" [disabled]="submitting()">Add Guardian Room</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to patientTransferController.navigateToInitiateTransferForAdmission not emitted: endpoint_not_available -->
        <button type="button" (click)="navigateToPatientAccept()" [disabled]="submitting()">Accept Patients</button>
        <button type="button" (click)="navigateToPatientRoomDetails()" [disabled]="submitting()">Room Details</button>
        <button type="button" (click)="navigateToAddServicesFromAdmissionProfile()" [disabled]="submitting()">Add Services &amp; Investigations</button>
        <button type="button" (click)="navigateToAddOutsideChargeFromInpatientProfile()" [disabled]="submitting()">Add Outside Charges</button>
      <!-- TODO(widget): call bound to inwardProfessionalBillController.navigateToAddProfessionalFeesFromInpatientProfile not emitted: endpoint_not_available -->
        <button type="button" (click)="navigateToAddEstimatedProfessionalFeeFromInpatientProfile()" [disabled]="submitting()">Add Estimated Professional Fee</button>
      <!-- TODO(widget): call bound to inwardTimedItemController.navigateToAddInwardTimedServicesFromInpatientProfile not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to patientTransferController.navigateToTheatreStatus not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to patientTransferController.acceptReturnToWardForAdmission not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to patientTransferController.navigateToSendToTheatre not emitted: endpoint_not_available -->
        <button type="button" (click)="navigateToTheatreAccept()" [disabled]="submitting()">Accept Theatre Patient</button>
        <button type="button" (click)="navigateToTheatreScheduleCalendar()" [disabled]="submitting()">Theatre Schedule</button>
        <button type="button" (click)="navigateToAddSurgeriesFromAdmissionProfile()" [disabled]="submitting()">Add Surgeries</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToSurgeryListFromAdmissionProfile()" [disabled]="submitting()">Manage Surgeries</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToInwardLaboratoryBills()" [disabled]="submitting()">To Bills</button>
        <button type="button" (click)="navigateToInwardLaboratorySamples()" [disabled]="submitting()">To Samples</button>
        <button type="button" (click)="navigateToInwardLaboratoryReports()" [disabled]="submitting()">To Reports</button>
        <button type="button" (click)="navigateToPharmacyBhtRequest()" [disabled]="submitting()">Pharmacy BHT Request</button>
        <button type="button" (click)="resetAll()" [disabled]="submitting()">Direct Issue to BHTs</button>
        <button type="button" (click)="resetAllForDischargeIssue()" [disabled]="submitting()">Issue Discharge Medicines</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
        <button type="button" (click)="resetAll()" [disabled]="submitting()">Direct Issue to Theatre Cases</button>
        <button type="button" (click)="openPendingList()" [disabled]="submitting()">Receive Medicines from Pharmacy</button>
        <button type="button" (click)="navigateToSettle()" [disabled]="submitting()">Deduct Administered from Ward Stock</button>
        <button type="button" (click)="navigateToReturnAllPatients()" [disabled]="submitting()">Return Medicines to Pharmacy</button>
        <button type="button" (click)="navigateToRequestAllPatients()" [disabled]="submitting()">Request Return of Direct Issue</button>
        <button type="button" (click)="navigateToWardPharmacyRequestsList()" [disabled]="submitting()">Pharmacy Requests</button>
        <button type="button" (click)="navigateToInpatientPharmacyRequestDraftsList()" [disabled]="submitting()">Draft Pharmacy Requests</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToInpatientPharmacyDirectIssuesList()" [disabled]="submitting()">Direct Issues</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToInpatientPharmacyReturnsList()" [disabled]="submitting()">Issue Returns</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToInpatientPharmacyItemList()" [disabled]="submitting()">Pharmacy Issue Summary (Entity)</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToInpatientPharmacyItemListDto()" [disabled]="submitting()">Pharmacy Issue Summary (DTO - Fast)</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToInpatientLabItemList()" [disabled]="submitting()">Lab Bill Summary</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToAppointmentDepositConversion()" [disabled]="submitting()">Convert Appointment Deposit</button>
        <button type="button" (click)="navigateToInwardPaymentBillListForDepartment()" [disabled]="submitting()">Department Payments Report</button>
        <button type="button" (click)="navigateToInpatientPaymentBillListDto()" [disabled]="submitting()">This Admission&#39;s Payments</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToEmailList()" [disabled]="submitting()">Sent Emails Report</button>
      }
      <button type="button" routerLink="/inward-bill-surgery-issue" [queryParams]="conversation.carried()">inward-bill-surgery-issue</button>
      <button type="button" routerLink="/pharmacy-bill-issue-bht" [queryParams]="conversation.carried()">pharmacy-bill-issue-bht</button>
      <button type="button" routerLink="/pharmacy-discharge-medicine-issue" [queryParams]="conversation.carried()">pharmacy-discharge-medicine-issue</button>
      <button type="button" routerLink="/webapp-home" [queryParams]="conversation.carried()">webapp-home</button>
      <!-- TODO(p:commandButton class=ui-button-warning w-100 mt-2 event=action process=&#64;this update=:nurseForm:patientPanel) bound to nursingWorkBenchController.selectAdmission: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-primary w-100 mt-2 event=action process=&#64;this update=:nurseForm:patientPanel) bound to nursingWorkBenchController.selectAdmission: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class WebappNurseIndexComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected nursingWorkBenchController: { roomList: NursingWorkBenchControllerRoomListView[]; bhtList: NursingWorkBenchControllerBhtListView[] } = { roomList: [], bhtList: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly bhtEditControllerApi: BhtEditControllerApi,
    private readonly billBhtControllerApi: BillBhtControllerApi,
    private readonly directIssueReturnRequestControllerApi: DirectIssueReturnRequestControllerApi,
    private readonly emailControllerApi: EmailControllerApi,
    private readonly inwardAdditionalChargeControllerApi: InwardAdditionalChargeControllerApi,
    private readonly inwardLaboratoryControllerApi: InwardLaboratoryControllerApi,
    private readonly inwardPharmacyEncounterReportControllerApi: InwardPharmacyEncounterReportControllerApi,
    private readonly inwardProfessionalBillControllerApi: InwardProfessionalBillControllerApi,
    private readonly inwardReportControllerBhtApi: InwardReportControllerBhtApi,
    private readonly inwardReservationControllerApi: InwardReservationControllerApi,
    private readonly medicationAdministrationStockSettlementControllerApi: MedicationAdministrationStockSettlementControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly patientTransferControllerApi: PatientTransferControllerApi,
    private readonly pharmacySaleBhtControllerApi: PharmacySaleBhtControllerApi,
    private readonly roomChangeControllerApi: RoomChangeControllerApi,
    private readonly surgeryBillControllerApi: SurgeryBillControllerApi,
    private readonly wardPharmacyBhtIssueReceiveControllerApi: WardPharmacyBhtIssueReceiveControllerApi,
    private readonly wardPharmacyReturnToPharmacyControllerApi: WardPharmacyReturnToPharmacyControllerApi,
  ) {}
  // TODO(nav): outcome "/inward/inward_timed_service_consume?faces-redirect=true" -> /inward-timed-service-consume; action method navigateToAddInwardTimedServicesFromInpatientProfile(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
  // TODO(nav): outcome "/inward/inward_bill_professional?faces-redirect=true" -> /inward-bill-professional; action method navigateToAddProfessionalFeesFromInpatientProfile(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
  // TODO(nav): outcome "/inward/inward_clinical_discharge?faces-redirect=true" -> /inward-clinical-discharge; action method navigateToClinicalDischargeFromAdmission(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
  // TODO(nav): outcome "/inward/inward_assessment_discharge_medicines?faces-redirect=true" -> /inward-assessment-discharge-medicines; action method navigateToDischargeMedicinesFromAdmission(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
  // TODO(nav): outcome "/inward/inward_transfer_initiate?faces-redirect=true" -> /inward-transfer-initiate; action method navigateToInitiateTransferForAdmission(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToInwardMedicinesFromAdmission(path): argument binding unproven, no call emitted (source: src/main/webapp/nurse/index.xhtml)
  // TODO(nav): outcome "/inward/inward_nursing_discharge?faces-redirect=true" -> /inward-nursing-discharge; action method navigateToNursingDischarge(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
  // TODO(nav): outcome "/inward/inward_physical_discharge?faces-redirect=true" -> /inward-physical-discharge; action method navigateToPhysicalDischarge(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
  // TODO(nav): outcome "/inward/inward_professional_fee_hold?faces-redirect=true" -> /inward-professional-fee-hold; action method navigateToProfessionalFeeHold(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
  // TODO(nav): outcome "/inward/inward_professional_payment_hold?faces-redirect=true" -> /inward-professional-payment-hold; action method navigateToProfessionalPaymentHold(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
  // TODO(nav): outcome "/inward/inward_send_to_theatre?faces-redirect=true" -> /inward-send-to-theatre; action method navigateToSendToTheatre(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToTheatreStatus(path): argument binding unproven, no call emitted (source: src/main/webapp/nurse/index.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToWardMedicinesTimeline(path): argument binding unproven, no call emitted (source: src/main/webapp/nurse/index.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-nurse-index-xhtml');
    this.nursingWorkBenchControllerApi.getRoomList().subscribe({
      next: (value) => { this.nursingWorkBenchController.roomList = value;  },
      error: (error: unknown) => { console.error('nursingWorkBenchController.roomList', error); },
    });
    this.nursingWorkBenchControllerApi.getBhtList().subscribe({
      next: (value) => { this.nursingWorkBenchController.bhtList = value;  },
      error: (error: unknown) => { console.error('nursingWorkBenchController.bhtList', error); },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/nurse/index.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAdmissionProfilePage', error);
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/nurse/index.xhtml)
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

  protected prepereForNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bhtEditControllerApi.prepereForNew().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('prepereForNew', error);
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

  protected recreate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.roomChangeControllerApi.recreate().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('recreate', error);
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

  protected navigateToListChildAdmissions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.navigateToListChildAdmissions().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/inpatient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToListChildAdmissions', error);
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/nurse/index.xhtml)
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

  protected navigateToPatientProfileFromAdmissionProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/nurse/index.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/nurse/index.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/nurse/index.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/nurse/index.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/nurse/index.xhtml)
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

  protected navigateToPatientAccept(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientTransferControllerApi.navigateToPatientAccept().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/inward-patient-accept');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToPatientAccept', error);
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
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/nurse/index.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/nurse/index.xhtml)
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

  protected navigateToInwardLaboratoryBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/nurse/index.xhtml)
    // TODO(nav): outcome "/inward/inward_lab_dashboard?faces-redirect=true" -> /inward-lab-dashboard; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
    this.inwardLaboratoryControllerApi.navigateToInwardLaboratoryBills().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInwardLaboratoryBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInwardLaboratorySamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/nurse/index.xhtml)
    // TODO(nav): outcome "/inward/inward_lab_dashboard?faces-redirect=true" -> /inward-lab-dashboard; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
    this.inwardLaboratoryControllerApi.navigateToInwardLaboratorySamples().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInwardLaboratorySamples', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInwardLaboratoryReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/nurse/index.xhtml)
    // TODO(nav): outcome "/inward/inward_lab_dashboard?faces-redirect=true" -> /inward-lab-dashboard; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
    this.inwardLaboratoryControllerApi.navigateToInwardLaboratoryReports().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInwardLaboratoryReports', error);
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

  protected openPendingList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/nurse/index.xhtml)
    this.wardPharmacyBhtIssueReceiveControllerApi.openPendingList().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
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
        this.facesMessages.clear();
        void this.router.navigateByUrl('/ward-medication-administration-settle');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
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
        this.facesMessages.clear();
        void this.router.navigateByUrl('/ward-pharmacy-return-to-pharmacy');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToReturnAllPatients', error);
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
        this.facesMessages.clear();
        void this.router.navigateByUrl('/ward-direct-issue-return-request');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToRequestAllPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToWardPharmacyRequestsList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardPharmacyEncounterReportControllerApi.navigateToWardPharmacyRequestsList().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/ward-pharmacy-requests-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToWardPharmacyRequestsList', error);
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
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/nurse/index.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_request_drafts_list?faces-redirect=true" -> /inpatient-pharmacy-request-drafts-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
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
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/nurse/index.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_direct_issues_list?faces-redirect=true" -> /inpatient-pharmacy-direct-issues-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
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
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/nurse/index.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_returns_list?faces-redirect=true" -> /inpatient-pharmacy-returns-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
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

  protected navigateToInpatientPharmacyItemList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/nurse/index.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_item_list?faces-redirect=true" -> /inward-reports-inpatient-pharmacy-item-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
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

  protected navigateToInpatientPharmacyItemListDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/nurse/index.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_item_list_dto?faces-redirect=true" -> /inpatient-pharmacy-item-list-dto; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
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

  protected navigateToInpatientLabItemList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/nurse/index.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_lab_investigation_item_list?faces-redirect=true" -> /inpatient-lab-investigation-item-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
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

  protected navigateToAppointmentDepositConversion(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/nurse/index.xhtml)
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

  protected navigateToInwardPaymentBillListForDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: inwardReportControllerBht.navigateToInwardPaymentBillListForDepartment
    // business logic not yet extracted for navigateToInwardPaymentBillListForDepartment — see eir::uir's module docs
    console.warn("navigateToInwardPaymentBillListForDepartment: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/nurse/index.xhtml)
    // TODO(nav): outcome "/inward/reports/inward_payment_bill_list_department_dto?faces-redirect=true" -> /inward-payment-bill-list-department-dto; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
    this.submitting.set(false);
  }

  protected navigateToInpatientPaymentBillListDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/nurse/index.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_payment_bill_list_dto?faces-redirect=true" -> /inpatient-payment-bill-list-dto; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/nurse/index.xhtml)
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

  protected navigateToEmailList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.emailControllerApi.navigateToEmailList().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/email-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToEmailList', error);
        this.submitting.set(false);
      },
    });
  }

  protected selectAdmission(admissionId: number | null): void {
    if (admissionId === null) {
      console.error('selectAdmission: a required request parameter is null');
      return;
    }
    this.nursingWorkBenchControllerApi.selectAdmission({ admissionId }).subscribe({
      next: () => { this.facesMessages.clear(); this.load(); },
      error: (error: unknown) => { this.facesMessages.clear(); console.error('selectAdmission', error); },
    });
  }
}
