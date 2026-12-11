import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { ClientPortalPhoneRegistrationControllerApi } from '../api/client-portal-phone-registration-controller.api';
import { ClientPortalPhoneRegistrationControllerRegisterRequest, ClientPortalPhoneRegistrationControllerSendOtpRequest } from '../api/models';

@Component({
  selector: 'app-register-phone',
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
            Client Self-Service
          </div>
          <div class="hero-title">
            Create Your
            <br>
            <span class="accent">Client Portal</span>
            <br>
            Account.
          </div>
          <p class="hero-desc"> Verify your mobile number and set a password to access your Client Portal account — a quick, secure, self-service registration. </p>
          <ul class="hero-features">
            <li><span class="feat-icon"><i class="fas fa-shield-halved"></i></span> Secure OTP Mobile Verification </li>
            <li><span class="feat-icon"><i class="fas fa-id-card"></i></span> Matched to Your Patient Record </li>
            <li><span class="feat-icon"><i class="fas fa-lock"></i></span> Set Your Own Password </li>
          </ul>
        </div>
        <div class="portal-form-panel">
          <div class="form-container">
            <div class="mobile-brand-header"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><span class="mobile-portal-label">Client Portal Registration</span></div>
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <label class="field-label">Mobile Number</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="phoneNumber" type="text" formControlName="phoneNumber" placeholder="0712345678" />
            <!-- TODO(widget-attributes): attributes bound to phoneNumber not reproduced: a:autocomplete, a:inputmode, onfocus -->
            <button type="button" (click)="sendOtp()" [disabled]="submitting()">Send OTP</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to clientPortalPhoneRegistrationController.otpExpiryEpochMs not emitted: endpoint_not_available -->
            <span>{{ clientPortalPhoneRegistrationController.phoneNumber }}</span>
            <span>{{ clientPortalPhoneRegistrationController.otpTimeoutMinutes }}</span>
            <label class="field-label">One-Time Password</label>
            <span>{{ clientPortalPhoneRegistrationController.otpLength }}</span>
            <input id="enteredOtp" type="hidden" formControlName="enteredOtp" />
            <!-- TODO(widget): p:command bound to verifyOtp not emitted: command_script_not_carried:onclick -->
            <button type="button" (click)="sendOtp()" [disabled]="submitting()">Resend OTP</button>
            <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ clientPortalPhoneRegistrationController.phoneNumber }}</span>
      <!-- TODO(widget): p:dataTable bound to clientPortalPhoneRegistrationController.matchedPatients not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to clientPortalPhoneRegistrationController.selectedPatient.person.nameWithTitle not emitted: endpoint_not_available -->
            <label class="field-label">Password</label>
            <!-- TODO(widget): p:password bound to password not emitted: widget_attributes_unsupported (a:autocomplete, feedback) -->
            <label class="field-label">Confirm Password</label>
            <!-- TODO(widget): p:password bound to passwordConfirm not emitted: widget_attributes_unsupported (a:autocomplete, feedback) -->
            <button type="button" (click)="register()" [disabled]="submitting()">Create Account</button>
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <div class="portal-footer-note"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --> Powered by CareCode (Pvt) Ltd. </div>
          </div>
        </div>
      </div>
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to clientPortalPhoneRegistrationController.sendOtp: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action onclick=assembleOtp(#&#123;clientPortalPhoneRegistrationController.otpLength&#125;) update=globalMessages portalContentPanel) bound to clientPortalPhoneRegistrationController.verifyOtp: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandLink event=action update=globalMessages portalContentPanel) bound to clientPortalPhoneRegistrationController.sendOtp: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action update=:form:globalMessages :form:portalContentPanel) bound to clientPortalPhoneRegistrationController.selectPatientProfile: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action update=:form:globalMessages :form:portalContentPanel) bound to clientPortalPhoneRegistrationController.selectPatientProfile: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to clientPortalPhoneRegistrationController.register: ajax_update_target_static:globalMessages -->
    </form>
  `,
})
export class RegisterPhoneComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    phoneNumber: [''],
    enteredOtp: [''],
  });


  protected clientPortalPhoneRegistrationController: { phoneNumber: string | null; otpTimeoutMinutes: number | null; otpLength: number | null } = { phoneNumber: null, otpTimeoutMinutes: null, otpLength: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly clientPortalPhoneRegistrationControllerApi: ClientPortalPhoneRegistrationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.clientPortalPhoneRegistrationControllerApi.getPhoneNumber().subscribe({
      next: (value) => { this.clientPortalPhoneRegistrationController.phoneNumber = value; if (value != null) { this.form.patchValue({ phoneNumber: value }); } },
      error: (error: unknown) => { console.error('clientPortalPhoneRegistrationController.phoneNumber', error); },
    });
    this.clientPortalPhoneRegistrationControllerApi.getOtpTimeoutMinutes().subscribe({
      next: (value) => { this.clientPortalPhoneRegistrationController.otpTimeoutMinutes = value;  },
      error: (error: unknown) => { console.error('clientPortalPhoneRegistrationController.otpTimeoutMinutes', error); },
    });
    this.clientPortalPhoneRegistrationControllerApi.getOtpLength().subscribe({
      next: (value) => { this.clientPortalPhoneRegistrationController.otpLength = value;  },
      error: (error: unknown) => { console.error('clientPortalPhoneRegistrationController.otpLength', error); },
    });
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
    // TODO(call): record_control_not_proven: clientPortalPhoneRegistrationController.sendOtp
    // business logic not yet extracted for sendOtp — see eir::uir's module docs
    console.warn("sendOtp: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected register(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: clientPortalPhoneRegistrationController.register
    // business logic not yet extracted for register — see eir::uir's module docs
    console.warn("register: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
