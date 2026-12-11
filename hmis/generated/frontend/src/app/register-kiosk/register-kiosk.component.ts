import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { ClientPortalKioskRegistrationControllerApi } from '../api/client-portal-kiosk-registration-controller.api';

@Component({
  selector: 'app-register-kiosk',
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
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <div class="hero-badge">
            <div class="hero-badge-dot"></div>
            Kiosk Terminal
          </div>
          <div class="hero-title">
            Walk-In
            <br>
            <span class="accent">Kiosk</span>
            <br>
            Registration.
          </div>
          <p class="hero-desc"> Verify your phone or email and set a password to access your Client Portal account — right here at this on-site registration terminal. </p>
          <ul class="hero-features">
            <li><span class="feat-icon"><i class="fas fa-shield-halved"></i></span> Secure OTP Verification </li>
            <li><span class="feat-icon"><i class="fas fa-id-card"></i></span> Matched to Your Patient Record </li>
            <li><span class="feat-icon"><i class="fas fa-user-plus"></i></span> New Here? We&#39;ll Register You On the Spot </li>
          </ul>
        </div>
        <div class="portal-form-panel">
          <div class="form-container">
            <div class="mobile-brand-header"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><span class="mobile-portal-label">Kiosk Registration</span></div>
            <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <label class="field-label">Mobile Number</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="phoneNumber" type="text" formControlName="phoneNumber" placeholder="0712345678" />
            <!-- TODO(widget-attributes): attributes bound to phoneNumber not reproduced: a:autocomplete, a:inputmode, onfocus -->
            <label class="field-label">Email Address</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="emailAddress" type="text" formControlName="emailAddress" placeholder="name&#64;example.com" />
            <!-- TODO(widget-attributes): attributes bound to emailAddress not reproduced: a:autocomplete, a:inputmode, a:type, onfocus -->
            <button type="button" (click)="sendOtp()" [disabled]="submitting()">Send OTP</button>
      <!-- TODO(widget): output bound to clientPortalKioskRegistrationController.otpExpiryEpochMs not emitted: endpoint_not_available -->
            <span>{{ clientPortalKioskRegistrationController.phoneNumber }}</span>
            <span>{{ clientPortalKioskRegistrationController.emailAddress }}</span>
            <span>{{ clientPortalKioskRegistrationController.otpTimeoutMinutes }}</span>
            <label class="field-label">One-Time Password</label>
            <span>{{ clientPortalKioskRegistrationController.otpLength }}</span>
            <input id="enteredOtp" type="hidden" formControlName="enteredOtp" />
            <!-- TODO(widget): p:command bound to verifyOtp not emitted: command_script_not_carried:onclick -->
            <button type="button" (click)="sendOtp()" [disabled]="submitting()">Resend OTP</button>
            <label class="field-label">Title</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="title" formControlName="title" (change)="ajax_title_change()">
              <!-- TODO(options): not emitted: literal_value_type_unproven -->
              @for (item of titlesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <label class="field-label">Full Name</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="name" type="text" formControlName="name" placeholder="Enter full name" />
            <!-- TODO(widget-attributes): attributes bound to name not reproduced: a:autocomplete -->
            <label class="field-label">Gender</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="sex" formControlName="sex">
              <!-- TODO(options): not emitted: literal_value_type_unproven -->
              @for (item of sexValuesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <label class="field-label">Date of Birth</label>
            <!-- TODO(widget): p:datePicker bound to dob not emitted: widget_type_unproven (monthNavigator, placeholder, yearNavigator, yearRange) -->
            <button type="button" (click)="saveNewPatient()" [disabled]="submitting()">Create Patient Record</button>
      <!-- TODO(widget): p:dataTable bound to clientPortalKioskRegistrationController.matchedPatients not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to clientPortalKioskRegistrationController.selectedPatient.person.nameWithTitle not emitted: endpoint_not_available -->
            <label class="field-label">Password</label>
            <!-- TODO(widget): p:password bound to password not emitted: widget_attributes_unsupported (a:autocomplete, feedback) -->
            <label class="field-label">Confirm Password</label>
            <!-- TODO(widget): p:password bound to passwordConfirm not emitted: widget_attributes_unsupported (a:autocomplete, feedback) -->
            <button type="button" (click)="register()" [disabled]="submitting()">Create Account</button>
            <div class="portal-footer-note"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --> Powered by CareCode (Pvt) Ltd. </div>
          </div>
        </div>
      </div>
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to offset:48174: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to offset:48852: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to clientPortalKioskRegistrationController.sendOtp: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to clientPortalKioskRegistrationController.sendOtp: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=assembleOtp(#&#123;clientPortalKioskRegistrationController.otpLength&#125;) update=globalMessages portalContentPanel) bound to clientPortalKioskRegistrationController.verifyOtp: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action onclick=assembleOtp(#&#123;clientPortalKioskRegistrationController.otpLength&#125;) update=globalMessages portalContentPanel) bound to clientPortalKioskRegistrationController.verifyOtp: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action update=globalMessages portalContentPanel) bound to clientPortalKioskRegistrationController.sendOtp: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandLink event=action update=globalMessages portalContentPanel) bound to clientPortalKioskRegistrationController.sendOtp: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to clientPortalKioskRegistrationController.saveNewPatient: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to clientPortalKioskRegistrationController.saveNewPatient: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=:form:globalMessages :form:portalContentPanel) bound to clientPortalKioskRegistrationController.selectPatientProfile: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action update=:form:globalMessages :form:portalContentPanel) bound to clientPortalKioskRegistrationController.selectPatientProfile: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to clientPortalKioskRegistrationController.register: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to clientPortalKioskRegistrationController.register: ajax_owner_not_emitted -->
    </form>
  `,
})
export class RegisterKioskComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly titlesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly sexValuesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    phoneNumber: [''],
    emailAddress: [''],
    enteredOtp: [''],
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected clientPortalKioskRegistrationController: { phoneNumber: string | null; emailAddress: string | null; otpTimeoutMinutes: number | null; otpLength: number | null; titles: Record<string, string>[]; sexValues: Record<string, string>[] } = { phoneNumber: null, emailAddress: null, otpTimeoutMinutes: null, otpLength: null, titles: [], sexValues: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly clientPortalKioskRegistrationControllerApi: ClientPortalKioskRegistrationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.clientPortalKioskRegistrationControllerApi.getPhoneNumber().subscribe({
      next: (value) => { this.clientPortalKioskRegistrationController.phoneNumber = value; if (value != null) { this.form.patchValue({ phoneNumber: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clientPortalKioskRegistrationController.phoneNumber', error); },
    });
    this.clientPortalKioskRegistrationControllerApi.getEmailAddress().subscribe({
      next: (value) => { this.clientPortalKioskRegistrationController.emailAddress = value; if (value != null) { this.form.patchValue({ emailAddress: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clientPortalKioskRegistrationController.emailAddress', error); },
    });
    this.clientPortalKioskRegistrationControllerApi.getOtpTimeoutMinutes().subscribe({
      next: (value) => { this.clientPortalKioskRegistrationController.otpTimeoutMinutes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clientPortalKioskRegistrationController.otpTimeoutMinutes', error); },
    });
    this.clientPortalKioskRegistrationControllerApi.getOtpLength().subscribe({
      next: (value) => { this.clientPortalKioskRegistrationController.otpLength = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clientPortalKioskRegistrationController.otpLength', error); },
    });
    this.clientPortalKioskRegistrationControllerApi.getTitles().subscribe({
      next: (value) => { this.clientPortalKioskRegistrationController.titles = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clientPortalKioskRegistrationController.titles', error); },
    });
    this.clientPortalKioskRegistrationControllerApi.getSexValues().subscribe({
      next: (value) => { this.clientPortalKioskRegistrationController.sexValues = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clientPortalKioskRegistrationController.sexValues', error); },
    });
    this.clientPortalKioskRegistrationControllerApi.getTitles().subscribe({
      next: (value) => { this.titlesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clientPortalKioskRegistrationController.titles items', error); },
    });
    this.clientPortalKioskRegistrationControllerApi.getSexValues().subscribe({
      next: (value) => { this.sexValuesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clientPortalKioskRegistrationController.sexValues items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('title', this.titlesOptions(), (item) => item.value);
    this.defaultFirstOption('sex', this.sexValuesOptions(), (item) => item.value);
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
    // TODO(call): dto_not_derivable: control_unproven:newPatient.person.dob:widget_type_unproven: clientPortalKioskRegistrationController.sendOtp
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
    // TODO(call): dto_not_derivable: control_unproven:newPatient.person.dob:widget_type_unproven: clientPortalKioskRegistrationController.saveNewPatient
    // business logic not yet extracted for saveNewPatient — see eir::uir's module docs
    console.warn("saveNewPatient: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected register(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:newPatient.person.dob:widget_type_unproven: clientPortalKioskRegistrationController.register
    // business logic not yet extracted for register — see eir::uir's module docs
    console.warn("register: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_title_change(): void {
    if (this.form.controls['title'].invalid) {
      this.form.controls['title'].markAsTouched();
      return;
    }
    this.clientPortalKioskRegistrationControllerApi.updateSexByTitle().subscribe({
      next: () => {
        this.reload_newPatientSexGroup();
      },
      error: (error: unknown) => {
        console.error('updateSexByTitle', error);
      },
    });
  }

  private reload_newPatientSexGroup(): void {
    this.clientPortalKioskRegistrationControllerApi.getSexValues().subscribe({
      next: (value) => { this.clientPortalKioskRegistrationController.sexValues = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clientPortalKioskRegistrationController.sexValues', error); },
    });
  }
}
