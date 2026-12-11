import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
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
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { ClinicalEntityControllerApi } from '../api/clinical-entity-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { AdmissionControllerPendingAppointmentsView } from '../api/models';

@Component({
  selector: 'app-inward-admission',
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
      <button type="button" (click)="navigateToAdmissionConfig()" [disabled]="submitting()">Config</button>
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <button type="button" (click)="checkBeforeAdmit()" [disabled]="submitting()">Admit</button>
      <label class="m-1 form-label">Admission Type* :</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType" (change)="ajax_admissionType_change()">
        <option [ngValue]="null">Select Admission Type</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: class -->
      <label class="m-1 form-label">BHT :</label>
      <!-- TODO(widget): p:inputText bound to bhtText not emitted: widget_attributes_unsupported (readonly) -->
      <label class="m-1 form-label">Room No* :</label>
      <!-- TODO(widget): p:autoComplete bound to roomFacilityCharge not emitted: widget_attributes_unsupported (disabled) -->
      <label class="m-1 form-label">Comments :</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comments" type="text" formControlName="comments" class="m-1 w-100 form-control" placeholder="Comment/Reference No" />
      <label>Admitted Time*</label>
      <!-- TODO(widget): p:datePicker bound to dateOfAdmission not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showButtonBar, showTime, timeInput, yearNavigator) -->
      <label>Consultant*</label>
      <!-- TODO(widget): p:autoComplete bound to referringConsultant not emitted: entity_converter_not_proven:source_shape (maxResults) -->
      <label>Medical Officer*</label>
      <!-- TODO(widget): p:autoComplete bound to opdDoctor not emitted: entity_converter_not_proven:source_shape (maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to referringDoctor not emitted: entity_converter_not_proven:source_shape (maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to referringStaff not emitted: entity_converter_not_proven:source_shape (maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to referringPerson not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to referredByInstitution not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to workplace not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="referralId" type="text" formControlName="referralId" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="title" formControlName="title">
        <option [ngValue]="null">Select Title</option>
        @for (item of titleOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to title not reproduced: autoWidth, class, placeholder -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="mx-2 w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="nic" type="text" formControlName="nic" class="mx-2 w-100" />
      <!-- TODO(widget-attributes): attributes bound to nic not reproduced: autocomplete, maxlength -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="address" type="text" formControlName="address" class="mx-2 w-100" />
      <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete -->
      <button type="button" (click)="copyPatientAddressToGurdian()" [disabled]="submitting()">copyPatientAddressToGurdian</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="mobile" type="text" formControlName="mobile" class="mx-2 w-100" />
      <button type="button" (click)="copyPatientPhoneNumberToGurdian()" [disabled]="submitting()">copyPatientPhoneNumberToGurdian</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phone" type="text" formControlName="phone" class="mx-2 w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="guardianRelationshipToPatient" formControlName="guardianRelationshipToPatient">
        @for (item of relationshipsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to guardianRelationshipToPatient not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:autoComplete bound to appointmentBill not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:dataTable bound to admissionController.pendingAppointments not emitted: table_attributes_unsupported (globalFilter, size) -->
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.sex }}</span>
      <span>{{ displayValues.dob }}</span>
      <span>{{ displayValues.address }}</span>
      <!-- TODO(widget): p:autoComplete bound to primaryReason not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="referringMethod" formControlName="referringMethod">
        <option value="">Search &amp; select a Method</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to referringMethod not reproduced: class, editable, filter, filterMatchMode, placeholder -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="patientForiegner" type="checkbox" formControlName="patientForiegner" />
      <label for="patientForiegner">Mark as Foreigner</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="claimable" type="checkbox" formControlName="claimable" />
      <label for="claimable">Claimable</label>
      <label class="d-block text-muted small mb-1">Last Used Credit Company</label>
      <!-- TODO(widget): p:badge bound to name not emitted: widget_not_proven -->
      <label class="d-block">Payment Method*</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod" (change)="ajax_paymentMethod_change()">
        <option [ngValue]="null">Select</option>
        @for (item of paymentMethodForAdmissionOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <label class="d-block">Discount Scheme</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentScheme" formControlName="paymentScheme">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: class -->
      <label class="form-label">Company Name</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass -->
      <label class="form-label">Credit Limit</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditLimit" type="text" formControlName="creditLimit" class="w-100 form-control" />
      <!-- TODO(widget-attributes): attributes bound to creditLimit not reproduced: autocomplete, onclick -->
      <label class="form-label">Description</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="descreption" type="text" formControlName="descreption" class="w-100 form-control" />
      <!-- TODO(widget-attributes): attributes bound to descreption not reproduced: autocomplete, onclick -->
      <label class="form-label">Policy Number</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="policyNo" type="text" formControlName="policyNo" class="w-100 form-control" />
      <!-- TODO(widget-attributes): attributes bound to policyNo not reproduced: autocomplete -->
      <label class="form-label">Reference Number</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="referanceNo" type="text" formControlName="referanceNo" class="w-100 form-control" />
      <!-- TODO(widget-attributes): attributes bound to referanceNo not reproduced: autocomplete -->
      <button type="button" (click)="addCreditCompnay()" [disabled]="submitting()">Add Credit Company</button>
      <!-- TODO(widget): p:dataTable bound to admissionController.encounterCreditCompanies not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:visible -->
      <dialog id="dlg_dlgOnAdmissionDeath">
        <header>Confirm On Admission Death</header>
        <div style="padding:12px">
          <p style="font-weight:bold; font-size:1.05em;"> Record this admission as an <strong>On Admission Death</strong>? </p>
          <p> Use this only when the patient arrived dead, or died before registration was completed. The admission will be saved with the <strong>On Admission Death</strong> flag. </p>
          <div class="d-flex justify-content-end gap-2 mt-3">
            <!-- TODO(ui_text): command_text_not_carried -->
            <button type="button" (click)="checkBeforeAdmitOnAdmissionDeath()" [disabled]="submitting()">Confirm — Save as On Admission Death</button>
          </div>
        </div>
        <button type="button" (click)="hide_dlgOnAdmissionDeath()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <dialog id="dlg_dlgRapidTempAe">
        <header>Confirm Provisional Emergency Admission</header>
        <div style="padding:12px">
          <p style="font-weight:bold; font-size:1.05em;"> Admit this patient as a <strong>Provisional Emergency</strong> admission? </p>
          <p> Use this for emergency admissions where full demographics are not yet available. Any blank <strong>Name</strong> or <strong>Address</strong> will be filled with placeholders, and the usual demographic checks are skipped so the patient can be admitted immediately. </p>
          <p class="text-muted"> The admission will be flagged <strong>Provisional Emergency</strong>. Please complete the patient details later from the Inpatient Dashboard. </p>
          <div class="d-flex justify-content-end gap-2 mt-3">
            <!-- TODO(ui_text): command_text_not_carried -->
            <button type="button" (click)="checkBeforeAdmitRapidTempAe()" [disabled]="submitting()">Confirm — Provisional Emergency Admit</button>
          </div>
        </div>
        <button type="button" (click)="hide_dlgRapidTempAe()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <dialog id="dlg_admitLoadingDlg">
        <header>Processing - Please Wait</header>
        <div style="padding: 20px;">
          <i class="pi pi-spin pi-spinner" style="font-size: 3rem; color: #4CAF50;"></i>
          <p style="margin-top: 15px; font-size: 1rem;">Admitting the patient, please wait...</p>
          <p style="color: #888; font-size: 0.85rem;">Do not refresh or close this page.</p>
        </div>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlgOnAdmissionDeath&#39;).show();) bound to offset:4556: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlgRapidTempAe&#39;).show();) bound to offset:5164: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning mx-2 event=action process=btnCopyAdd :#&#123;p:resolveClientId(&#39;&#64;id(txtAddress)&#39;, view)&#125; update=gadd ) bound to admissionController.copyPatientAddressToGurdian: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning mx-2 event=action process=btnCopyPho :#&#123;p:resolveClientId(&#39;&#64;id(txtMobile)&#39;, view)&#125; update=gmno) bound to admissionController.copyPatientPhoneNumberToGurdian: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;admissionController.listnerForAppoimentSelect(admissionController.appointmentBill)&#125; process=aBill update=panSearch2 :#&#123;p:resolveFirstComponentWithId(&#39;ptd&#39;,view).clientId&#125; &#64;all) bound to admissionController.appointmentBill: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tblPendingAppointments&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;ptd&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;aBill&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;cmbDoc&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;refCon&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lstSelect&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panSearch2&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pg1&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;messages&#39;,view).clientId&#125;) bound to admissionController.selectPendingAppointment: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;tblPendingAppointments&#39; -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=txtCompanyDesc) bound to institution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=w-100 ui-button-success event=action process=gpCreditDetails update=tblCreditCompanies gpCreditDetails) bound to admissionController.addCreditCompnay: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=tblCreditCompanies) bound to admissionController.removeCreditCompany: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=close listener=#&#123;admissionController.cancelActiveAdmissionWarning&#125;) bound to offset:52034: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgActiveAdmission&#39;).hide(); process=&#64;this update=dlgActiveAdmission) bound to admissionController.cancelActiveAdmissionWarning: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action onclick=PF(&#39;dlgActiveAdmission&#39;).hide(); update=&#64;form) bound to admissionController.saveSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgOnAdmissionDeath&#39;).hide(); return false;) bound to offset:55548: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgOnAdmissionDeath&#39;).hide(); return false;) bound to offset:55548: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgOnAdmissionDeath&#39;).hide(); update=&#64;form) bound to admissionController.checkBeforeAdmitOnAdmissionDeath: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgRapidTempAe&#39;).hide(); return false;) bound to offset:57758: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgRapidTempAe&#39;).hide(); return false;) bound to offset:57758: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action onclick=PF(&#39;dlgRapidTempAe&#39;).hide(); update=&#64;form) bound to admissionController.checkBeforeAdmitRapidTempAe: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InwardAdmissionComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly relationshipsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; sex: unknown; dob: string; address: string } = { nameWithTitle: '', sex: null, dob: '', address: '' };
  protected readonly form = this.fb.nonNullable.group({
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
    referralId: [''],
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    nic: [''],
    address: [''],
    mobile: [''],
    phone: [''],
    guardianRelationshipToPatient: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    referringMethod: [''],
    patientForiegner: [false],
    claimable: [false],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [''],
    creditLimit: [0],
    descreption: [''],
    policyNo: [''],
    referanceNo: [''],
  });


  protected admissionController: { bhtText: string | null; patientForiegner: boolean | null; pendingAppointments: AdmissionControllerPendingAppointmentsView[] } = { bhtText: null, patientForiegner: null, pendingAppointments: [] };

  protected clinicalEntityController: { relationships: Record<string, string>[] } = { relationships: [] };

  protected enumController: { title: Record<string, string>[]; paymentMethodForAdmission: Record<string, string>[] } = { title: [], paymentMethodForAdmission: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly clinicalEntityControllerApi: ClinicalEntityControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-admission-xhtml');
    this.admissionControllerApi.getBhtText().subscribe({
      next: (value) => { this.admissionController.bhtText = value; /* TODO(read): scalar_control_not_proven: admissionController.bhtText */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('admissionController.bhtText', error); },
    });
    this.enumControllerApi.getTitle().subscribe({
      next: (value) => { this.enumController.title = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.title', error); },
    });
    this.clinicalEntityControllerApi.getRelationships().subscribe({
      next: (value) => { this.clinicalEntityController.relationships = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.relationships', error); },
    });
    this.admissionControllerApi.getPatientForiegner().subscribe({
      next: (value) => { this.admissionController.patientForiegner = value; /* TODO(read): scalar_control_not_proven: admissionController.patientForiegner */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('admissionController.patientForiegner', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.admissionControllerApi.getPendingAppointments().subscribe({
      next: (value) => { this.admissionController.pendingAppointments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('admissionController.pendingAppointments', error); },
    });
    this.enumControllerApi.getTitle().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.title items', error); },
    });
    this.clinicalEntityControllerApi.getRelationships().subscribe({
      next: (value) => { this.relationshipsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.relationships items', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('guardianRelationshipToPatient', this.relationshipsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected navigateToAdmissionConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateOfAdmission:widget_type_unproven: admissionController.navigateToAdmissionConfig
    // business logic not yet extracted for navigateToAdmissionConfig — see eir::uir's module docs
    console.warn("navigateToAdmissionConfig: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/inward_admission.xhtml)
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

  protected navigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_admission.xhtml)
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

  protected checkBeforeAdmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateOfAdmission:widget_type_unproven: admissionController.checkBeforeAdmit
    // business logic not yet extracted for checkBeforeAdmit — see eir::uir's module docs
    console.warn("checkBeforeAdmit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected copyPatientAddressToGurdian(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateOfAdmission:widget_type_unproven: admissionController.copyPatientAddressToGurdian
    // business logic not yet extracted for copyPatientAddressToGurdian — see eir::uir's module docs
    console.warn("copyPatientAddressToGurdian: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected copyPatientPhoneNumberToGurdian(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateOfAdmission:widget_type_unproven: admissionController.copyPatientPhoneNumberToGurdian
    // business logic not yet extracted for copyPatientPhoneNumberToGurdian — see eir::uir's module docs
    console.warn("copyPatientPhoneNumberToGurdian: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addCreditCompnay(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateOfAdmission:widget_type_unproven: admissionController.addCreditCompnay
    // business logic not yet extracted for addCreditCompnay — see eir::uir's module docs
    console.warn("addCreditCompnay: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected checkBeforeAdmitOnAdmissionDeath(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateOfAdmission:widget_type_unproven: admissionController.checkBeforeAdmitOnAdmissionDeath
    // business logic not yet extracted for checkBeforeAdmitOnAdmissionDeath — see eir::uir's module docs
    console.warn("checkBeforeAdmitOnAdmissionDeath: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected checkBeforeAdmitRapidTempAe(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateOfAdmission:widget_type_unproven: admissionController.checkBeforeAdmitRapidTempAe
    // business logic not yet extracted for checkBeforeAdmitRapidTempAe — see eir::uir's module docs
    console.warn("checkBeforeAdmitRapidTempAe: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_admission.xhtml)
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

  protected ajax_admissionType_change(): void {
    if (this.form.controls['admissionType'].invalid) {
      this.form.controls['admissionType'].markAsTouched();
      return;
    }
    this.admissionControllerApi.bhtNumberCalculation().subscribe({
      next: () => {
        this.reload_bh();
        this.reload_cmbDoc();
      },
      error: (error: unknown) => {
        console.error('bhtNumberCalculation', error);
      },
    });
  }

  protected ajax_paymentMethod_change(): void {
    if (this.form.controls['paymentMethod'].invalid) {
      this.form.controls['paymentMethod'].markAsTouched();
      return;
    }
    this.admissionControllerApi.findLastUsedCreditCompanies().subscribe({
      next: () => {
        this.reload_crd();
        this.reload_pg1();
      },
      error: (error: unknown) => {
        console.error('findLastUsedCreditCompanies', error);
      },
    });
  }

  private reload_bh(): void {
    this.admissionControllerApi.getBhtText().subscribe({
      next: (value) => { this.admissionController.bhtText = value; /* TODO(read): scalar_control_not_proven: admissionController.bhtText */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('admissionController.bhtText', error); },
    });
  }

  private reload_cmbDoc(): void {
  }

  private reload_crd(): void {
  }

  private reload_pg1(): void {
    this.admissionControllerApi.getPatientForiegner().subscribe({
      next: (value) => { this.admissionController.patientForiegner = value; /* TODO(read): scalar_control_not_proven: admissionController.patientForiegner */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('admissionController.patientForiegner', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
  }

  protected show_dlgOnAdmissionDeath(): void {
    (document.getElementById('dlg_dlgOnAdmissionDeath') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgOnAdmissionDeath(): void {
    (document.getElementById('dlg_dlgOnAdmissionDeath') as HTMLDialogElement | null)?.close();
  }

  protected show_dlgRapidTempAe(): void {
    (document.getElementById('dlg_dlgRapidTempAe') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgRapidTempAe(): void {
    (document.getElementById('dlg_dlgRapidTempAe') as HTMLDialogElement | null)?.close();
  }

  protected show_admitLoadingDlg(): void {
    (document.getElementById('dlg_admitLoadingDlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_admitLoadingDlg(): void {
    (document.getElementById('dlg_admitLoadingDlg') as HTMLDialogElement | null)?.close();
  }
}
