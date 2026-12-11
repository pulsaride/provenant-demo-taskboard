import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { ClientPortalEmailRegistrationControllerApi } from '../api/client-portal-email-registration-controller.api';
import { ClientPortalEmailRegistrationControllerRegisterRequest, ClientPortalEmailRegistrationControllerSendOtpRequest } from '../api/models';

@Component({
  selector: 'app-register-email',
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
          <p class="hero-desc"> Verify your email address and set a password to access your Client Portal account — a quick, secure, self-service registration. </p>
          <ul class="hero-features">
            <li><span class="feat-icon"><i class="fas fa-shield-halved"></i></span> Secure OTP Email Verification </li>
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
            <label class="field-label">Email Address</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="emailAddress" type="text" formControlName="emailAddress" placeholder="name&#64;example.com" />
            <!-- TODO(widget-attributes): attributes bound to emailAddress not reproduced: a:autocomplete, a:inputmode, a:type, onfocus -->
            <button type="button" (click)="sendOtp()" [disabled]="submitting()">Send OTP</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to clientPortalEmailRegistrationController.otpExpiryEpochMs not emitted: endpoint_not_available -->
            <span>{{ clientPortalEmailRegistrationController.emailAddress }}</span>
            <span>{{ clientPortalEmailRegistrationController.otpTimeoutMinutes }}</span>
            <label class="field-label">One-Time Password</label>
            <span>{{ clientPortalEmailRegistrationController.otpLength }}</span>
            <input id="enteredOtp" type="hidden" formControlName="enteredOtp" />
            <!-- TODO(widget): p:command bound to verifyOtp not emitted: command_script_not_carried:onclick -->
            <button type="button" (click)="sendOtp()" [disabled]="submitting()">Resend OTP</button>
            <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ clientPortalEmailRegistrationController.emailAddress }}</span>
      <!-- TODO(widget): p:dataTable bound to clientPortalEmailRegistrationController.matchedPatients not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to clientPortalEmailRegistrationController.selectedPatient.person.nameWithTitle not emitted: endpoint_not_available -->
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
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to clientPortalEmailRegistrationController.sendOtp: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action onclick=assembleOtp(#&#123;clientPortalEmailRegistrationController.otpLength&#125;) update=globalMessages portalContentPanel) bound to clientPortalEmailRegistrationController.verifyOtp: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandLink event=action update=globalMessages portalContentPanel) bound to clientPortalEmailRegistrationController.sendOtp: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action update=:form:globalMessages :form:portalContentPanel) bound to clientPortalEmailRegistrationController.selectPatientProfile: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action update=:form:globalMessages :form:portalContentPanel) bound to clientPortalEmailRegistrationController.selectPatientProfile: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to clientPortalEmailRegistrationController.register: ajax_update_target_static:globalMessages -->
    </form>
  `,
})
export class RegisterEmailComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    emailAddress: [''],
    enteredOtp: [''],
  });


  protected clientPortalEmailRegistrationController: { emailAddress: string | null; otpTimeoutMinutes: number | null; otpLength: number | null } = { emailAddress: null, otpTimeoutMinutes: null, otpLength: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly clientPortalEmailRegistrationControllerApi: ClientPortalEmailRegistrationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.clientPortalEmailRegistrationControllerApi.getEmailAddress().subscribe({
      next: (value) => { this.clientPortalEmailRegistrationController.emailAddress = value; if (value != null) { this.form.patchValue({ emailAddress: value }); } },
      error: (error: unknown) => { console.error('clientPortalEmailRegistrationController.emailAddress', error); },
    });
    this.clientPortalEmailRegistrationControllerApi.getOtpTimeoutMinutes().subscribe({
      next: (value) => { this.clientPortalEmailRegistrationController.otpTimeoutMinutes = value;  },
      error: (error: unknown) => { console.error('clientPortalEmailRegistrationController.otpTimeoutMinutes', error); },
    });
    this.clientPortalEmailRegistrationControllerApi.getOtpLength().subscribe({
      next: (value) => { this.clientPortalEmailRegistrationController.otpLength = value;  },
      error: (error: unknown) => { console.error('clientPortalEmailRegistrationController.otpLength', error); },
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
    // TODO(call): record_control_not_proven: clientPortalEmailRegistrationController.sendOtp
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
    // TODO(call): record_control_not_proven: clientPortalEmailRegistrationController.register
    // business logic not yet extracted for register — see eir::uir's module docs
    console.warn("register: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
