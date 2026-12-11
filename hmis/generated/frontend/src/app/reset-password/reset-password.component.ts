import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { ClientPortalPasswordResetControllerApi } from '../api/client-portal-password-reset-controller.api';
import { ClientPortalPasswordResetControllerFindAccountRequest, ClientPortalPasswordResetControllerResetPasswordRequest, ClientPortalPasswordResetControllerSendOtpRequest } from '../api/models';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
            Reset Your
            <br>
            <span class="accent">Password.</span>
          </div>
          <p class="hero-desc"> Verify your identity and set a new password to regain access to your Client Portal account. </p>
          <ul class="hero-features">
            <li><span class="feat-icon"><i class="fas fa-magnifying-glass"></i></span> Find Your Account </li>
            <li><span class="feat-icon"><i class="fas fa-shield-halved"></i></span> Secure OTP Mobile Verification </li>
            <li><span class="feat-icon"><i class="fas fa-lock"></i></span> Set a New Password </li>
          </ul>
        </div>
        <div class="portal-form-panel">
          <div class="form-container">
            <div class="mobile-brand-header"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><span class="mobile-portal-label">Client Portal Password Reset</span></div>
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <label class="field-label">Phone Number or Email</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="identifier" type="text" formControlName="identifier" placeholder="Phone number or email" />
            <!-- TODO(widget-attributes): attributes bound to identifier not reproduced: a:autocomplete, onfocus -->
            <button type="button" (click)="findAccount()" [disabled]="submitting()">Find My Account</button>
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <span>{{ clientPortalPasswordResetController.identifier }}</span>
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <span>{{ clientPortalPasswordResetController.identifier }}</span>
      <!-- TODO(widget): p:dataTable bound to clientPortalPasswordResetController.matchedAccounts not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to clientPortalPasswordResetController.otpExpiryEpochMs not emitted: endpoint_not_available -->
            <span>{{ clientPortalPasswordResetController.identifier }}</span>
            <span>{{ clientPortalPasswordResetController.otpTimeoutMinutes }}</span>
            <label class="field-label">One-Time Password</label>
            <span>{{ clientPortalPasswordResetController.otpLength }}</span>
            <input id="enteredOtp" type="hidden" formControlName="enteredOtp" />
            <!-- TODO(widget): p:command bound to verifyOtp not emitted: command_script_not_carried:onclick -->
            <button type="button" (click)="sendOtp()" [disabled]="submitting()">Resend OTP</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to clientPortalPasswordResetController.selectedAccount.person.nameWithTitle not emitted: endpoint_not_available -->
            <label class="field-label">New Password</label>
            <!-- TODO(widget): p:password bound to newPassword not emitted: widget_attributes_unsupported (a:autocomplete, feedback) -->
            <label class="field-label">Confirm New Password</label>
            <!-- TODO(widget): p:password bound to newPasswordConfirm not emitted: widget_attributes_unsupported (a:autocomplete, feedback) -->
            <button type="button" (click)="resetPassword()" [disabled]="submitting()">Reset Password</button>
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <div class="portal-footer-note"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --> Powered by CareCode (Pvt) Ltd. </div>
          </div>
        </div>
      </div>
      <a routerLink="/client-portal-login">client-portal-login</a>
      <a routerLink="/register-phone">register-phone</a>
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to clientPortalPasswordResetController.findAccount: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action update=:form:globalMessages :form:portalContentPanel) bound to clientPortalPasswordResetController.selectAccount: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action update=:form:globalMessages :form:portalContentPanel) bound to clientPortalPasswordResetController.selectAccount: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=assembleOtp(#&#123;clientPortalPasswordResetController.otpLength&#125;) update=globalMessages portalContentPanel) bound to clientPortalPasswordResetController.verifyOtp: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandLink event=action update=globalMessages portalContentPanel) bound to clientPortalPasswordResetController.sendOtp: ajax_update_target_static:globalMessages -->
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to clientPortalPasswordResetController.resetPassword: ajax_update_target_static:globalMessages -->
    </form>
  `,
})
export class ResetPasswordComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    identifier: [''],
    enteredOtp: [''],
  });


  protected clientPortalPasswordResetController: { identifier: string | null; otpTimeoutMinutes: number | null; otpLength: number | null } = { identifier: null, otpTimeoutMinutes: null, otpLength: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly clientPortalPasswordResetControllerApi: ClientPortalPasswordResetControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.clientPortalPasswordResetControllerApi.getIdentifier().subscribe({
      next: (value) => { this.clientPortalPasswordResetController.identifier = value; if (value != null) { this.form.patchValue({ identifier: value }); } },
      error: (error: unknown) => { console.error('clientPortalPasswordResetController.identifier', error); },
    });
    this.clientPortalPasswordResetControllerApi.getOtpTimeoutMinutes().subscribe({
      next: (value) => { this.clientPortalPasswordResetController.otpTimeoutMinutes = value;  },
      error: (error: unknown) => { console.error('clientPortalPasswordResetController.otpTimeoutMinutes', error); },
    });
    this.clientPortalPasswordResetControllerApi.getOtpLength().subscribe({
      next: (value) => { this.clientPortalPasswordResetController.otpLength = value;  },
      error: (error: unknown) => { console.error('clientPortalPasswordResetController.otpLength', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected findAccount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: clientPortalPasswordResetController.findAccount
    // business logic not yet extracted for findAccount — see eir::uir's module docs
    console.warn("findAccount: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected sendOtp(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: clientPortalPasswordResetController.sendOtp
    // business logic not yet extracted for sendOtp — see eir::uir's module docs
    console.warn("sendOtp: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected resetPassword(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: clientPortalPasswordResetController.resetPassword
    // business logic not yet extracted for resetPassword — see eir::uir's module docs
    console.warn("resetPassword: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
