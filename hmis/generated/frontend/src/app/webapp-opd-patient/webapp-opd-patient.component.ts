import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { InwardReservationControllerApi } from '../api/inward-reservation-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientDepositControllerApi } from '../api/patient-deposit-controller.api';
import { PersonRelationshipControllerApi } from '../api/person-relationship-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { PatientControllerNavigateToAddNewPatientForOpdRequest, PatientControllerNavigateToAdmitFromPatientProfileRequest, PatientControllerNavigateToBillingForCashierFromPatientProfileRequest, PatientControllerNavigateToInwardAppointmentFromPatientProfileRequest, PersonRelationshipControllerCurrentView } from '../api/models';

@Component({
  selector: 'app-webapp-opd-patient',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Search Patients</button>
      <button type="button" (click)="navigateToAddNewPatientForOpd()" [disabled]="submitting()">New Patient</button>
      <button type="button" (click)="navigateToOpdPatientEdit()" [disabled]="submitting()">Edit</button>
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <span>{{ displayValues.nameWithTitle }}</span>
      <!-- TODO(widget): output bound to patientController.current.phn not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientController.current.code not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientController.current.person.ageAsString not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientController.current.person.sex not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientController.current.person.dob not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:badge bound to name not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to patientController.current.phoneNumberStringTransient not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientController.current.mobileNumberStringTransient not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientController.current.person.email not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientController.current.person.address not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientController.current.person.nic not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientController.current.person.race.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientController.current.person.religion.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientController.current.person.occupation.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientController.current.person.civilStatus.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientController.current.reasonForBlacklist not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientController.current.blacklistedBy.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientController.current.blacklistedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:badge bound to label not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to personRelationshipController.prepareAdd not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to personRelationshipController.patientRelationships not emitted: table_attributes_unsupported (column:rendered) -->
      <button type="button" (click)="toEmrPatientProfile()" [disabled]="submitting()">Clinical Dashboard</button>
      <button type="button" (click)="navigateToNewOpdVisitFromSearch()" [disabled]="submitting()">OPD Visit</button>
      <button type="button" (click)="navigateToPatientLabReports()" [disabled]="submitting()">Lab Reports</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToAdmitFromPatientProfile()" [disabled]="submitting()">Admit Patient</button>
      <button type="button" (click)="navigateToOpdBillFromOpdPatient()" [disabled]="submitting()">OPD Bill</button>
      <button type="button" (click)="navigateToBillingForCashierFromPatientProfile()" [disabled]="submitting()">OPD Bill for Cashier</button>
      <button type="button" (click)="navigateToOpdPackageBillFromOpdPatient()" [disabled]="submitting()">OPD Packages</button>
      <button type="button" (click)="navigateToPharmacyRetailSaleFromOpdPatient()" [disabled]="submitting()">Pharmacy Retail Sale</button>
      <button type="button" (click)="navigateToCollectingCenterBillingFromPatientProfile()" [disabled]="submitting()">Collecting Centre Billing</button>
      <button type="button" (click)="navigateToPatientAcceptPayment()" [disabled]="submitting()">Accept Payments</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToPatientRefundPayment()" [disabled]="submitting()">Refunds</button>
      <!-- TODO(widget): call bound to patientDepositController.navigateToReciveDepositWithPatient not emitted: endpoint_not_available -->
      <button type="button" (click)="clearDataForPatientDepositHistory()" [disabled]="submitting()">Deposit History</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToInwardAppointmentFromPatientProfile()" [disabled]="submitting()">Inward Appointments</button>
      <button type="button" (click)="navigateToPackageAdmitFromPatientProfile()" [disabled]="submitting()">Package Admissions</button>
      <button type="button" (click)="navigateToReservationCalendarFromMenu()" [disabled]="submitting()">Room Reservation</button>
      <button type="button" (click)="deletePatient()" [disabled]="submitting()">Delete Patient</button>
      <!-- TODO(widget): call bound to patientPortalController.sendPortalLinkToPatinet not emitted: endpoint_not_available -->
      <dialog id="dlg_blacklistModal">
        <header>Patient Blacklist Management</header>
        <span>{{ displayValues.name }}</span>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="blacklistComment" formControlName="blacklistComment" class="w-100" maxlength="500" placeholder="Enter the reason for blacklisting/reverting..." rows="4"></textarea>
        <!-- TODO(widget-attributes): attributes bound to blacklistComment not reproduced: autoResize -->
      <!-- TODO(widget): call bound to patientController.toggleBlacklistPatient not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to patientController.toggleBlacklistPatient not emitted: endpoint_not_available -->
        <button type="button" (click)="hide_blacklistModal()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_addRelationshipDlg">
        <header>Add Patient Relationship</header>
        <!-- TODO(widget): p:autoComplete bound to relatedPatient not emitted: entity_converter_not_proven:source_shape (dropdown) -->
        @if ((personRelationshipController.current != null)) {
          <!-- TODO(ui_text): label_not_extracted -->
          <select id="apToBpRelationship" formControlName="apToBpRelationship">
            <!-- TODO(options): not emitted: item_attributes_unsupported -->
            @for (item of allRelationshipTypesOptions(); track $index) {
              <option [ngValue]="item.value">{{ item.label }}</option>
            }
          </select>
        }
        <button type="button" (click)="saveRelationship()" [disabled]="submitting()">Save</button>
        <button type="button" (click)="hide_addRelationshipDlg()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;addRelationshipDlg&#39;).show() process=&#64;this) bound to personRelationshipController.prepareAdd: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=return confirm(&#39;Remove this relationship?&#39;) update=relPanel) bound to personRelationshipController.deleteRelationship: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;blacklistModal&#39;).show()) bound to offset:41691: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;blacklistModal&#39;).show();) bound to offset:42456: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;blacklistModal&#39;).hide(); process=blacklistDlg update=&#64;form msg) bound to patientController.toggleBlacklistPatient: ajax_process_target_unresolved:blacklistDlg -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;blacklistModal&#39;).hide(); process=blacklistDlg update=&#64;form msg) bound to patientController.toggleBlacklistPatient: ajax_process_target_unresolved:blacklistDlg -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;blacklistModal&#39;).hide()) bound to offset:48662: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect update=addRelationshipDlg) bound to personRelationshipController.relatedPatient: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=if (!args.validationFailed) PF(&#39;addRelationshipDlg&#39;).hide(); process=addRelationshipDlg update=relPanel addRelationshipDlg) bound to personRelationshipController.saveRelationship: ajax_process_target_unresolved:addRelationshipDlg -->
      <!-- TODO(p:commandButton event=action oncomplete=if (!args.validationFailed) PF(&#39;addRelationshipDlg&#39;).hide(); process=addRelationshipDlg update=relPanel addRelationshipDlg) bound to personRelationshipController.saveRelationship: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;addRelationshipDlg&#39;).hide()) bound to offset:53270: ajax_owner_not_emitted -->
    </form>
  `,
})
export class WebappOpdPatientComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Relationship>); not extracted yet
  protected readonly allRelationshipTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; name: string } = { nameWithTitle: '', name: '' };
  protected readonly form = this.fb.nonNullable.group({
    blacklistComment: [''],
    apToBpRelationship: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected patientController: { blacklistComment: string | null } = { blacklistComment: null };

  protected personRelationshipController: { current: PersonRelationshipControllerCurrentView | null } = { current: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly inwardReservationControllerApi: InwardReservationControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly patientDepositControllerApi: PatientDepositControllerApi,
    private readonly personRelationshipControllerApi: PersonRelationshipControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "/patient_deposit/patient_deposit_history?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/opd/patient.xhtml@38168)
  // TODO(nav): outcome "/patient_deposit/receive?faces-redirect=true" -> /patient-deposit-receive; action method navigateToReciveDepositWithPatient(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/patient.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-patient-xhtml');
    this.patientControllerApi.getBlacklistComment().subscribe({
      next: (value) => { this.patientController.blacklistComment = value; if (value != null) { this.form.patchValue({ blacklistComment: value }); } },
      error: (error: unknown) => { console.error('patientController.blacklistComment', error); },
    });
    this.personRelationshipControllerApi.getCurrent().subscribe({
      next: (value) => { this.personRelationshipController.current = value;  },
      error: (error: unknown) => { console.error('personRelationshipController.current', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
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
    // TODO(nav): every outcome of this action leads to /opd-patient-search; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/opd/patient.xhtml)
    this.submitting.set(false);
  }

  protected navigateToAddNewPatientForOpd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: patientController.navigateToAddNewPatientForOpd
    // business logic not yet extracted for navigateToAddNewPatientForOpd — see eir::uir's module docs
    console.warn("navigateToAddNewPatientForOpd: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /opd-patient-edit; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/opd/patient.xhtml)
    this.submitting.set(false);
  }

  protected navigateToOpdPatientEdit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/patient.xhtml)
    this.patientControllerApi.navigateToOpdPatientEdit().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdPatientEdit', error);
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/patient.xhtml)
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

  protected toEmrPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientController.toEmrPatientProfile
    // business logic not yet extracted for toEmrPatientProfile — see eir::uir's module docs
    console.warn("toEmrPatientProfile: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/patient.xhtml)
    this.submitting.set(false);
  }

  protected navigateToNewOpdVisitFromSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/patient.xhtml)
    this.patientControllerApi.navigateToNewOpdVisitFromSearch().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToNewOpdVisitFromSearch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPatientLabReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToPatientLabReports().subscribe({
      next: () => {
        void this.router.navigateByUrl('/patient-lab-reports');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientLabReports', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdmitFromPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: patientController.navigateToAdmitFromPatientProfile
    // business logic not yet extracted for navigateToAdmitFromPatientProfile — see eir::uir's module docs
    console.warn("navigateToAdmitFromPatientProfile: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/patient.xhtml)
    this.submitting.set(false);
  }

  protected navigateToOpdBillFromOpdPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/patient.xhtml)
    const body: string = this.form.getRawValue().blacklistComment;
    this.patientControllerApi.navigateToOpdBillFromOpdPatient(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdBillFromOpdPatient', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBillingForCashierFromPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: patientController.navigateToBillingForCashierFromPatientProfile
    // business logic not yet extracted for navigateToBillingForCashierFromPatientProfile — see eir::uir's module docs
    console.warn("navigateToBillingForCashierFromPatientProfile: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/patient.xhtml)
    this.submitting.set(false);
  }

  protected navigateToOpdPackageBillFromOpdPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/patient.xhtml)
    const body: string = this.form.getRawValue().blacklistComment;
    this.patientControllerApi.navigateToOpdPackageBillFromOpdPatient(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdPackageBillFromOpdPatient', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyRetailSaleFromOpdPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/patient.xhtml)
    const body: string = this.form.getRawValue().blacklistComment;
    this.patientControllerApi.navigateToPharmacyRetailSaleFromOpdPatient(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyRetailSaleFromOpdPatient', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCollectingCenterBillingFromPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/patient.xhtml)
    const body: string = this.form.getRawValue().blacklistComment;
    this.patientControllerApi.navigateToCollectingCenterBillingFromPatientProfile(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectingCenterBillingFromPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPatientAcceptPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToPatientAcceptPayment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/patient-accept-payment');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientAcceptPayment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPatientRefundPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().blacklistComment;
    this.patientControllerApi.navigateToPatientRefundPayment(body).subscribe({
      next: () => {
        void this.router.navigateByUrl('/patient-refund-payment');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientRefundPayment', error);
        this.submitting.set(false);
      },
    });
  }

  protected clearDataForPatientDepositHistory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientDepositControllerApi.clearDataForPatientDepositHistory().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('clearDataForPatientDepositHistory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInwardAppointmentFromPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: patientController.navigateToInwardAppointmentFromPatientProfile
    // business logic not yet extracted for navigateToInwardAppointmentFromPatientProfile — see eir::uir's module docs
    console.warn("navigateToInwardAppointmentFromPatientProfile: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/patient.xhtml)
    this.submitting.set(false);
  }

  protected navigateToPackageAdmitFromPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/patient.xhtml)
    const body: string = this.form.getRawValue().blacklistComment;
    this.patientControllerApi.navigateToPackageAdmitFromPatientProfile(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPackageAdmitFromPatientProfile', error);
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
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReservationCalendarFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected deletePatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/opd/patient.xhtml)
    const body: string = this.form.getRawValue().blacklistComment;
    this.patientControllerApi.deletePatient(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('deletePatient', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveRelationship(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:addRelationshipDlg: personRelationshipController.saveRelationship
    // business logic not yet extracted for saveRelationship — see eir::uir's module docs
    console.warn("saveRelationship: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_blacklistModal(): void {
    (document.getElementById('dlg_blacklistModal') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_blacklistModal(): void {
    (document.getElementById('dlg_blacklistModal') as HTMLDialogElement | null)?.close();
  }

  protected show_addRelationshipDlg(): void {
    (document.getElementById('dlg_addRelationshipDlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_addRelationshipDlg(): void {
    (document.getElementById('dlg_addRelationshipDlg') as HTMLDialogElement | null)?.close();
  }
}
