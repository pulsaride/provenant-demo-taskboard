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

@Component({
  selector: 'app-convert-inward-admission',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="saveConvertSelected()" [disabled]="submitting()">Admit</button>
        <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
        <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToAdmissionConfig()" [disabled]="submitting()">Config</button>
        <label class="m-1 form-label">Admission Type :</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="admissionType" formControlName="admissionType" (change)="ajax_admissionType_change()">
          <option [ngValue]="null">Select Admission Type</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: class -->
        <label class="m-1 form-label">BHT :</label>
        <!-- TODO(widget): p:inputText bound to bhtText not emitted: widget_attributes_unsupported (readonly) -->
        <label class="m-1 form-label">Room No :</label>
        <!-- TODO(widget): p:autoComplete bound to roomFacilityCharge not emitted: widget_attributes_unsupported (disabled) -->
        <label class="m-1 form-label">Comments :</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comments" type="text" formControlName="comments" class="m-1 w-100 form-control" placeholder="Comment/Reference No" />
        <label>Admitted Time</label>
        <!-- TODO(widget): p:datePicker bound to dateOfAdmission not emitted: widget_type_unproven (inputStyleClass, showButtonBar, showTime, timeInput) -->
        <label>Consultant</label>
        <!-- TODO(widget): p:autoComplete bound to referringConsultant not emitted: entity_converter_not_proven:source_shape -->
        <label>Medical Officer</label>
        <!-- TODO(widget): p:autoComplete bound to opdDoctor not emitted: entity_converter_not_proven:source_shape -->
        <!-- TODO(widget): p:autoComplete bound to referringDoctor not emitted: entity_converter_not_proven:source_shape -->
        <!-- TODO(widget): p:autoComplete bound to referringStaff not emitted: entity_converter_not_proven:source_shape -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="referringPerson" type="text" formControlName="referringPerson" placeholder="Search &amp; select the Person" />
        <!-- TODO(widget-attributes): attributes bound to referringPerson not reproduced: class, inputStyleClass -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="referredByInstitution" type="text" formControlName="referredByInstitution" placeholder="Search &amp; select the Institution" />
        <!-- TODO(widget-attributes): attributes bound to referredByInstitution not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="workplace" type="text" formControlName="workplace" placeholder="Search &amp; Select the Workplaces" />
        <!-- TODO(widget-attributes): attributes bound to workplace not reproduced: class, inputStyleClass -->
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
        <span>{{ displayValues.nameWithTitle }}</span>
        <span>{{ displayValues.sex }}</span>
        <span>{{ displayValues.dob }}</span>
        <span>{{ displayValues.address }}</span>
        <label>Nationality</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="foriegner" type="checkbox" formControlName="foriegner" />
      <label for="foriegner">Mark as Foreigner</label>
        <!-- TODO(widget-attributes): attributes bound to foriegner not reproduced: class -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="claimable" type="checkbox" formControlName="claimable" />
      <label for="claimable">Claimable</label>
        <!-- TODO(widget-attributes): attributes bound to claimable not reproduced: class -->
        <!-- TODO(widget): p:badge bound to name not emitted: widget_not_proven -->
        <label>Payment Method</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod" (change)="ajax_paymentMethod_change()">
          <option [ngValue]="null">Select</option>
          @for (item of paymentMethodForAdmissionOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
        <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      }
      <!-- TODO(p:commandButton class=ui-button-warning mx-2 event=action process=btnCopyAdd :#&#123;p:resolveClientId(&#39;&#64;id(txtAddress)&#39;, view)&#125; update=gadd ) bound to admissionController.copyPatientAddressToGurdian: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning mx-2 event=action process=btnCopyPho :#&#123;p:resolveClientId(&#39;&#64;id(txtMobile)&#39;, view)&#125; update=gmno) bound to admissionController.copyPatientPhoneNumberToGurdian: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=itemSelect process=aBill update=panSearch2) bound to admissionController.appointmentBill: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;admissionController.findLastUsedCreditCompanies()&#125; process=&#64;this update=crd pg1) bound to paymentMethod: ajax_update_target_static:crd -->
    </form>
  `,
})
export class ConvertInwardAdmissionComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly relationshipsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; sex: unknown; dob: string; address: string } = { nameWithTitle: '', sex: null, dob: '', address: '' };
  protected readonly form = this.fb.nonNullable.group({
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
    referringPerson: [''],
    referredByInstitution: [''],
    workplace: [''],
    referralId: [''],
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    nic: [''],
    address: [''],
    mobile: [''],
    phone: [''],
    guardianRelationshipToPatient: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    foriegner: [false],
    claimable: [false],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected admissionController: { bhtText: string | null } = { bhtText: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-convert-inward-admission-xhtml');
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
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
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

  protected saveConvertSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateOfAdmission:widget_type_unproven: admissionController.saveConvertSelected
    // business logic not yet extracted for saveConvertSelected — see eir::uir's module docs
    console.warn("saveConvertSelected: business logic not yet extracted — see eir::uir's module docs");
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/convert_inward_admission.xhtml)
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

  protected navigateToAdmissionConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateOfAdmission:widget_type_unproven: admissionController.navigateToAdmissionConfig
    // business logic not yet extracted for navigateToAdmissionConfig — see eir::uir's module docs
    console.warn("navigateToAdmissionConfig: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/convert_inward_admission.xhtml)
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

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/convert_inward_admission.xhtml)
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

  private reload_pg1(): void {
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
  }
}
