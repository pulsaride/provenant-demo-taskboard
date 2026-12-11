import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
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
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { InwardAdditionalChargeControllerApi } from '../api/inward-additional-charge-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PharmacySaleBhtControllerApi } from '../api/pharmacy-sale-bht-controller.api';
import { SurgeryChargeSummaryControllerApi } from '../api/surgery-charge-summary-controller.api';

@Component({
  selector: 'app-patient-surgery',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <label class="mx-2">Type Patient Name or BHT : </label>
      <!-- TODO(widget): admcc:admission_search bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="resetSurgeryBillValues()" [disabled]="submitting()">Clear All</button>
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">navigateToSearchPatients</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">navigateToOpdPatientProfile</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to inwardProfessionalBillController.navigateToSurgeryProfessionalFeesList not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <button type="button" (click)="navigateToEditSurgery()" [disabled]="submitting()">Edit Surgery</button>
      <!-- TODO(widget): call bound to patientTransferController.navigateToSendToTheatre not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to patientTransferController.acceptInTheatre not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to patientTransferController.markInTheatre not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to patientTransferController.markProcedureCompleted not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to patientTransferController.returnToWard not emitted: endpoint_not_available -->
      <label>Select a surgery to begin</label>
      <!-- TODO(widget): p:autoComplete bound to item not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="checkBeforeSave()" [disabled]="submitting()">Add New Surgery</button>
      <!-- TODO(widget): call bound to billBhtController.navigateToSurgeryServices not emitted: endpoint_not_available -->
      <button type="button" (click)="resetAll()" [disabled]="submitting()">Direct Issue Medicines</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to surgeryBill not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to inwardTimedItemController.navigateToSurgeryTimedServices not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to inwardProfessionalBillController.navigateToSurgeryProfessionalFees not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToAddOutsideChargeFromInpatientProfile()" [disabled]="submitting()">Add Outside Charges</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to inwardProfessionalBillController.navigateToSurgeryProfessionalFeesList not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to surgeryBillController.navigateToSurgicalDetails not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to surgeryBillController.navigateToSurgeryBillSummary not emitted: endpoint_not_available -->
      <span>{{ displayValues.serviceCharges }}</span>
      <span>{{ displayValues.timedServiceCharges }}</span>
      <span>{{ displayValues.professionalFees }}</span>
      <span>{{ displayValues.medicineCharges }}</span>
      <span>{{ displayValues.theatreCharges }}</span>
      <span>{{ displayValues.total }}</span>
      <!-- TODO(widget): p:dataTable bound to surgeryBillController.proEncounterComponents not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to surgeryBillController.timedEncounterComponents not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to surgeryChargeSummaryController.theatreStays not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to surgeryBillController.departmentBillItems not emitted: table_attributes_unsupported (columnGroup, subTable) -->
      <!-- TODO(widget): p:dataTable bound to surgeryBillController.pharmacyIssues not emitted: endpoint_not_available -->
      <dialog id="dlg_dlgDupConfirm">
        <header>⚠ Duplicate Surgery Warning</header>
        <button type="button" (click)="saveConfirmed()" [disabled]="submitting()">Yes, Add Duplicate Surgery</button>
        <button type="button" (click)="hide_dlgDupConfirm()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <button type="button" routerLink="/inward-bill-surgery-issue">inward-bill-surgery-issue</button>
      <!-- TODO(p:commandButton class=ui-button-success event=action update=&#64;form) bound to surgeryBillController.checkBeforeSave: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgDupConfirm&#39;).hide(); return false;) bound to offset:58216: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgDupConfirm&#39;).hide(); return false;) bound to offset:58216: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PatientSurgeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { serviceCharges: number; timedServiceCharges: number; professionalFees: number; medicineCharges: number; theatreCharges: number; total: number } = { serviceCharges: 0, timedServiceCharges: 0, professionalFees: 0, medicineCharges: 0, theatreCharges: 0, total: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected surgeryChargeSummaryController: { serviceCharges: number | null; timedServiceCharges: number | null; professionalFees: number | null; medicineCharges: number | null; theatreCharges: number | null; total: number | null } = { serviceCharges: null, timedServiceCharges: null, professionalFees: null, medicineCharges: null, theatreCharges: null, total: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly inwardAdditionalChargeControllerApi: InwardAdditionalChargeControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly pharmacySaleBhtControllerApi: PharmacySaleBhtControllerApi,
    private readonly surgeryChargeSummaryControllerApi: SurgeryChargeSummaryControllerApi,
  ) {}
  // TODO(nav): outcome "/inward/inward_send_to_theatre?faces-redirect=true" -> /inward-send-to-theatre; action method navigateToSendToTheatre(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/theater/patient_surgery.xhtml)
  // TODO(nav): outcome "/theater/surgery_bill_summary?faces-redirect=true" -> /surgery-bill-summary; action method navigateToSurgeryBillSummary(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/theater/patient_surgery.xhtml)
  // TODO(nav): outcome "/theater/surgery_professional_fees?faces-redirect=true" -> /surgery-professional-fees; action method navigateToSurgeryProfessionalFees(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/theater/patient_surgery.xhtml)
  // TODO(nav): outcome "/theater/surgery_professional_fees_list?faces-redirect=true" -> /surgery-professional-fees-list; action method navigateToSurgeryProfessionalFeesList(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/theater/patient_surgery.xhtml)
  // TODO(nav): outcome "/theater/inward_bill_surgery_service?faces-redirect=true" -> /inward-bill-surgery-service; action method navigateToSurgeryServices(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/theater/patient_surgery.xhtml)
  // TODO(nav): outcome "/theater/inward_timed_service_consume_surgery?faces-redirect=true" -> /theater-inward-timed-service-consume-surgery; action method navigateToSurgeryTimedServices(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/theater/patient_surgery.xhtml)
  // TODO(nav): outcome "/theater/surgery_clinical_details?faces-redirect=true" -> /surgery-clinical-details; action method navigateToSurgicalDetails(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/theater/patient_surgery.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-theater-patient-surgery-xhtml');
    this.surgeryChargeSummaryControllerApi.getServiceCharges().subscribe({
      next: (value) => { this.surgeryChargeSummaryController.serviceCharges = value;  },
      error: (error: unknown) => { console.error('surgeryChargeSummaryController.serviceCharges', error); },
    });
    this.surgeryChargeSummaryControllerApi.getTimedServiceCharges().subscribe({
      next: (value) => { this.surgeryChargeSummaryController.timedServiceCharges = value;  },
      error: (error: unknown) => { console.error('surgeryChargeSummaryController.timedServiceCharges', error); },
    });
    this.surgeryChargeSummaryControllerApi.getProfessionalFees().subscribe({
      next: (value) => { this.surgeryChargeSummaryController.professionalFees = value;  },
      error: (error: unknown) => { console.error('surgeryChargeSummaryController.professionalFees', error); },
    });
    this.surgeryChargeSummaryControllerApi.getMedicineCharges().subscribe({
      next: (value) => { this.surgeryChargeSummaryController.medicineCharges = value;  },
      error: (error: unknown) => { console.error('surgeryChargeSummaryController.medicineCharges', error); },
    });
    this.surgeryChargeSummaryControllerApi.getTheatreCharges().subscribe({
      next: (value) => { this.surgeryChargeSummaryController.theatreCharges = value;  },
      error: (error: unknown) => { console.error('surgeryChargeSummaryController.theatreCharges', error); },
    });
    this.surgeryChargeSummaryControllerApi.getTotal().subscribe({
      next: (value) => { this.surgeryChargeSummaryController.total = value;  },
      error: (error: unknown) => { console.error('surgeryChargeSummaryController.total', error); },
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
        void this.router.navigateByUrl('/webapp-nurse-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBackNursingWorkBench', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetSurgeryBillValues(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: surgeryBillController.resetSurgeryBillValues
    // business logic not yet extracted for resetSurgeryBillValues — see eir::uir's module docs
    console.warn("resetSurgeryBillValues: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchPatients().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-patient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSearchPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/patient_surgery.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/patient_surgery.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEditSurgery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: surgeryBillController.navigateToEditSurgery
    // business logic not yet extracted for navigateToEditSurgery — see eir::uir's module docs
    console.warn("navigateToEditSurgery: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /surgery-edit; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/theater/patient_surgery.xhtml)
    this.submitting.set(false);
  }

  protected checkBeforeSave(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: surgeryBillController.checkBeforeSave
    // business logic not yet extracted for checkBeforeSave — see eir::uir's module docs
    console.warn("checkBeforeSave: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected resetAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleBhtControllerApi.resetAll().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('resetAll', error);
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
        void this.router.navigateByUrl('/inward-bill-outside-charge');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddOutsideChargeFromInpatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveConfirmed(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: surgeryBillController.saveConfirmed
    // business logic not yet extracted for saveConfirmed — see eir::uir's module docs
    console.warn("saveConfirmed: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/theater/patient_surgery.xhtml)
    this.submitting.set(false);
  }

  protected show_dlgDupConfirm(): void {
    (document.getElementById('dlg_dlgDupConfirm') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgDupConfirm(): void {
    (document.getElementById('dlg_dlgDupConfirm') as HTMLDialogElement | null)?.close();
  }

  protected confirmHeader = '';
  protected confirmMessage = '';
  private confirmed = '';

  /** Opens the confirmation of a command; Yes runs the command, No closes. */
  protected ask(dialog: HTMLDialogElement, header: string, message: string, command: string): void {
    this.confirmHeader = header;
    this.confirmMessage = message;
    this.confirmed = command;
    dialog.showModal();
  }

  protected answerConfirm(dialog: HTMLDialogElement, yes: boolean): void {
    dialog.close();
    const command = this.confirmed;
    this.confirmed = '';
    if (!yes) {
      return;
    }
    switch (command) {
      default:
        break;
    }
  }
}
