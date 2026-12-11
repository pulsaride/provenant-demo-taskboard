import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { AreaControllerApi } from '../api/area-controller.api';
import { BillControllerApi } from '../api/bill-controller.api';
import { PatientPortalControllerApi } from '../api/patient-portal-controller.api';

@Component({
  selector: 'app-portal-login',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:link -->
      <!-- TODO(ui_text): head_not_carried:link -->
      <!-- TODO(ui_text): head_not_carried:stylesheet -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <div class="portal-wrapper">
        <!-- TODO(ui_text): static_attribute_not_carried:style -->
        <div class="hero-dots"></div>
        <div class="hero-ring hero-ring-1"></div>
        <div class="hero-ring hero-ring-2"></div>
        <div class="hero-ring hero-ring-3"></div>
        <div class="hero-ring hero-ring-4"></div>
        <div class="hero-cross-lg"></div>
        <div class="hero-cross" style="top:16%; right:22%; opacity:0.22;"></div>
        <div class="hero-cross" style="bottom:28%; right:14%; opacity:0.14;"></div>
        <div class="hero-cross" style="top:52%; left:8%;  opacity:0.12;"></div>
        <div class="hero-content">
          <div class="hero-logo-wrap"><!-- TODO(ui_text): image_not_carried:src_not_proven --></div>
          <div class="hero-badge">
            <div class="hero-badge-dot"></div>
            Patient Portal
          </div>
          <div class="hero-title">
            Your Health,
            <br>
            <span class="accent">At Your</span>
            <br>
            Fingertips.
          </div>
          <p class="hero-desc"> Securely access your appointments, reports, and medical history — from any device, anywhere, anytime. </p>
          <ul class="hero-features">
            <li><span class="feat-icon"><i class="fas fa-calendar-check"></i></span> View &amp; Manage Appointments </li>
            <li><span class="feat-icon"><i class="fas fa-file-medical"></i></span> Access Lab Reports &amp; Records </li>
            <li><span class="feat-icon"><i class="fas fa-shield-halved"></i></span> Secure OTP Authentication </li>
          </ul>
        </div>
        <div class="portal-form-panel">
          <div class="form-container">
            <div class="mobile-brand-header"><!-- TODO(ui_text): image_not_carried:src_not_proven --></div>
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <label class="field-label">Mobile Number</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="patientphoneNumber" type="text" formControlName="patientphoneNumber" placeholder="Enter your mobile number" />
            <!-- TODO(widget-attributes): attributes bound to patientphoneNumber not reproduced: onfocus -->
            <button type="button" (click)="sendOtp()" [disabled]="submitting()">Send OTP</button>
      <!-- TODO(widget): output bound to patientPortalController.otpExpiryEpochMs not emitted: endpoint_not_available -->
            <span>{{ patientPortalController.patientphoneNumber }}</span>
            <span>{{ patientPortalController.otpTimeoutMinutes }}</span>
            <label class="field-label">One-Time Password</label>
            <span>{{ patientPortalController.otpLength }}</span>
            <input id="patientEnteredOtp" type="hidden" formControlName="patientEnteredOtp" />
            <!-- TODO(widget): p:command bound to otpVerification not emitted: command_script_not_carried:onclick -->
            <button type="button" (click)="sendOtp()" [disabled]="submitting()">Resend OTP</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ patientPortalController.patientphoneNumber }}</span>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="title" formControlName="title" (change)="ajax_title_change()">
              <!-- TODO(options): not emitted: literal_value_type_unproven -->
              @for (item of titleOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="name" type="text" formControlName="name" placeholder="Enter full name" />
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="sex" formControlName="sex">
              <!-- TODO(options): not emitted: literal_value_type_unproven -->
              @for (item of sexOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="ageYearsComponent" type="text" formControlName="ageYearsComponent" class="age-input" placeholder="YY" />
            <!-- TODO(widget-attributes): attributes bound to ageYearsComponent not reproduced: maxlength, onfocus, oninput -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="ageMonthsComponent" type="text" formControlName="ageMonthsComponent" class="age-input" placeholder="MM" />
            <!-- TODO(widget-attributes): attributes bound to ageMonthsComponent not reproduced: maxlength, onfocus, oninput -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="ageDaysComponent" type="text" formControlName="ageDaysComponent" class="age-input" placeholder="DD" />
            <!-- TODO(widget-attributes): attributes bound to ageDaysComponent not reproduced: maxlength, onfocus -->
            <!-- TODO(widget): p:datePicker bound to dob not emitted: widget_type_unproven (monthNavigator, placeholder, yearNavigator) -->
            <label class="field-label">Mobile Number</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="patientphoneNumber" type="text" formControlName="patientphoneNumber" />
            <label class="field-label">NIC / Passport No</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="nic" type="text" formControlName="nic" placeholder="Enter NIC or Passport number" />
            <!-- TODO(widget-attributes): attributes bound to nic not reproduced: autocomplete -->
            <label class="field-label">Email</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="email" type="text" formControlName="email" placeholder="Enter email address" />
            <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
            <label class="field-label">Address</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="address" type="text" formControlName="address" placeholder="Enter address" />
            <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete -->
            <label class="field-label">Area</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="area" type="text" autocomplete="off" placeholder="Search and select area" [value]="label_area()" (input)="suggest_area($any($event.target).value)" (blur)="blur_area()" />
      <ul role="listbox" [hidden]="suggestions_area().length === 0">@for (suggestion of suggestions_area(); track suggestion['value']) {<li role="option" (mousedown)="pick_area(suggestion)">{{ suggestion['label'] }}</li>}</ul>
            <!-- TODO(widget-attributes): attributes bound to area not reproduced: inputStyleClass -->
            <button type="button" (click)="saveNewPatient()" [disabled]="submitting()">Save Patient</button>
            <button type="button" (click)="GoBackfromPatientAddAction()" [disabled]="submitting()">Cancel</button>
            <span>{{ patientPortalController.patientphoneNumber }}</span>
      <!-- TODO(widget): ui:repeat bound to patientPortalController.searchedPatients not emitted: endpoint_not_available -->
            <button type="button" (click)="addNewPatientAction()" [disabled]="submitting()">Add New Patient</button>
            <button type="button" (click)="addNewPatientAction()" [disabled]="submitting()">Add New Patient</button>
            <button type="button" (click)="reset()" [disabled]="submitting()">Logout</button>
      <!-- TODO(widget): output bound to patientPortalController.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientPortalController.patient.person.ageYearsComponent not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientPortalController.patient.person.ageMonthsComponent not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientPortalController.patient.person.sex.label not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientPortalController.patient.person.mobile not emitted: endpoint_not_available -->
            <button type="button" (click)="navigateToLabaratory()" [disabled]="submitting()">Go to Laboratory</button>
            <button type="button" (click)="navigateToChannellinig()" [disabled]="submitting()">Go to Channelling</button>
            <button type="button" (click)="findPatients()" [disabled]="submitting()">Switch Profile</button>
            <button type="button" (click)="addNewPatientAction()" [disabled]="submitting()">Add New Patient</button>
            <button type="button" (click)="reset()" [disabled]="submitting()">Logout</button>
            <button type="button" (click)="navigateToBackProfile()" [disabled]="submitting()">Back to Profile</button>
            <button type="button" (click)="navigateToBackProfile()" [disabled]="submitting()">Back to Profile</button>
            <div class="portal-footer-note"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --> Powered by CareCode (Pvt) Ltd. </div>
          </div>
        </div>
      </div>
      <!-- TODO(p:commandButton event=action update=globalMessages otpFormPanel) bound to patientPortalController.sendOtp: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action update=globalMessages otpFormPanel) bound to patientPortalController.sendOtp: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=assembleOtp(#&#123;patientPortalController.otpLength&#125;) update=globalMessages portalContentPanel) bound to patientPortalController.otpVerification: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action onclick=assembleOtp(#&#123;patientPortalController.otpLength&#125;) update=globalMessages portalContentPanel) bound to patientPortalController.otpVerification: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action update=globalMessages otpFormPanel) bound to patientPortalController.sendOtp: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandLink event=action update=globalMessages otpFormPanel) bound to patientPortalController.sendOtp: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur process=ageYears update=newPatientDob) bound to ageYearsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=blur process=ageMonths update=newPatientDob) bound to ageMonthsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=blur process=ageDays update=newPatientDob) bound to ageDaysComponent: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=dateSelect process=newPatientDob update=ageYears ageMonths ageDays) bound to patientPortalController.patient.person.dob: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel newPatientEmail) bound to patientPortalController.saveNewPatient: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel newPatientEmail) bound to patientPortalController.saveNewPatient: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to patientPortalController.GoBackfromPatientAddAction: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to patientPortalController.GoBackfromPatientAddAction: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=:form:globalMessages :form:portalContentPanel :form:portalContentPanel) bound to patientPortalController.selectPatientProfile: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action update=:form:globalMessages :form:portalContentPanel :form:portalContentPanel) bound to patientPortalController.selectPatientProfile: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to patientPortalController.findPatients: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to patientPortalController.findPatients: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PortalLoginComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly sexOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(duplicate_control): patientphoneNumber is bound by widgets of different kind or type (text(readonly=false):string:-:disabled=false / text(readonly=false):string:-:disabled=true); the first defines the form control
  protected readonly form = this.fb.nonNullable.group({
    patientphoneNumber: [''],
    patientEnteredOtp: [''],
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    ageYearsComponent: [0],
    ageMonthsComponent: [0],
    ageDaysComponent: [0],
    nic: [''],
    email: [''],
    address: [''],
    area: [''],
  });


  protected billController: { sex: Record<string, string>[] } = { sex: [] };

  protected patientPortalController: { patientphoneNumber: string | null; otpTimeoutMinutes: number | null; otpLength: number | null } = { patientphoneNumber: null, otpTimeoutMinutes: null, otpLength: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly areaControllerApi: AreaControllerApi,
    private readonly billControllerApi: BillControllerApi,
    private readonly patientPortalControllerApi: PatientPortalControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientPortalControllerApi.getPatientphoneNumber().subscribe({
      next: (value) => { this.patientPortalController.patientphoneNumber = value; if (value != null) { this.form.patchValue({ patientphoneNumber: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientPortalController.patientphoneNumber', error); },
    });
    this.patientPortalControllerApi.getOtpTimeoutMinutes().subscribe({
      next: (value) => { this.patientPortalController.otpTimeoutMinutes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientPortalController.otpTimeoutMinutes', error); },
    });
    this.patientPortalControllerApi.getOtpLength().subscribe({
      next: (value) => { this.patientPortalController.otpLength = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientPortalController.otpLength', error); },
    });
    this.billControllerApi.getSex().subscribe({
      next: (value) => { this.billController.sex = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.sex', error); },
    });
    this.billControllerApi.getTitle$1().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.title~1 items', error); },
    });
    this.billControllerApi.getSex().subscribe({
      next: (value) => { this.sexOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.sex items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('title', this.titleOptions(), (item) => item.value);
    this.defaultFirstOption('sex', this.sexOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected sendOtp(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:patient.person.dob:widget_type_unproven: patientPortalController.sendOtp
    // business logic not yet extracted for sendOtp — see eir::uir's module docs
    console.warn("sendOtp: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveNewPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:patient.person.dob:widget_type_unproven: patientPortalController.saveNewPatient
    // business logic not yet extracted for saveNewPatient — see eir::uir's module docs
    console.warn("saveNewPatient: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected GoBackfromPatientAddAction(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:patient.person.dob:widget_type_unproven: patientPortalController.GoBackfromPatientAddAction
    // business logic not yet extracted for GoBackfromPatientAddAction — see eir::uir's module docs
    console.warn("GoBackfromPatientAddAction: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addNewPatientAction(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:patient.person.dob:widget_type_unproven: patientPortalController.addNewPatientAction
    // business logic not yet extracted for addNewPatientAction — see eir::uir's module docs
    console.warn("addNewPatientAction: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected reset(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:patient.person.dob:widget_type_unproven: patientPortalController.reset
    // business logic not yet extracted for reset — see eir::uir's module docs
    console.warn("reset: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToLabaratory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:patient.person.dob:widget_type_unproven: patientPortalController.navigateToLabaratory
    // business logic not yet extracted for navigateToLabaratory — see eir::uir's module docs
    console.warn("navigateToLabaratory: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToChannellinig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:patient.person.dob:widget_type_unproven: patientPortalController.navigateToChannellinig
    // business logic not yet extracted for navigateToChannellinig — see eir::uir's module docs
    console.warn("navigateToChannellinig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected findPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:patient.person.dob:widget_type_unproven: patientPortalController.findPatients
    // business logic not yet extracted for findPatients — see eir::uir's module docs
    console.warn("findPatients: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToBackProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:patient.person.dob:widget_type_unproven: patientPortalController.navigateToBackProfile
    // business logic not yet extracted for navigateToBackProfile — see eir::uir's module docs
    console.warn("navigateToBackProfile: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_title_change(): void {
    if (this.form.controls['title'].invalid) {
      this.form.controls['title'].markAsTouched();
      return;
    }
    this.patientPortalControllerApi.updateSexByTitle().subscribe({
      next: () => {
        this.reload_newPatientSex();
      },
      error: (error: unknown) => {
        console.error('updateSexByTitle', error);
      },
    });
  }

  private reload_newPatientSex(): void {
    this.billControllerApi.getSex().subscribe({
      next: (value) => { this.billController.sex = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.sex', error); },
    });
  }

  protected readonly suggestions_area = signal<readonly Record<string, string>[]>([]);
  protected readonly label_area = signal<string>('');

  protected suggest_area(text: string): void {
    this.label_area.set(text);
    this.form.get('area')?.setValue('');
    if (text.length < 1) {
      this.suggestions_area.set([]);
      return;
    }
    this.areaControllerApi.getCompleteArea({ query: text }).subscribe({
      next: (list) => this.suggestions_area.set(list ?? []),
      error: (error: unknown) => console.error('completeArea', error),
    });
  }

  protected pick_area(suggestion: Record<string, string>): void {
    this.label_area.set(suggestion['label']);
    this.form.get('area')?.setValue(suggestion['value']);
    this.suggestions_area.set([]);
  }

  protected blur_area(): void {
    this.suggestions_area.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('area')?.value === '') {
      this.label_area.set('');
    }
  }
}
