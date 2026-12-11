import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ClientPortalLoginControllerApi } from '../api/client-portal-login-controller.api';
import { ClientPortalLoginControllerLoginRequest, ClientPortalLoginControllerLogoutRequest } from '../api/models';

@Component({
  selector: 'app-client-portal-login',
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
            Welcome
            <br>
            <span class="accent">Back.</span>
          </div>
          <p class="hero-desc"> Access your Client Portal account to manage your details and stay connected with our services. </p>
          <ul class="hero-features">
            <li><span class="feat-icon"><i class="fas fa-lock"></i></span> Secure Password Login </li>
            <li><span class="feat-icon"><i class="fas fa-user-gear"></i></span> Manage Your Account </li>
            <li><span class="feat-icon"><i class="fas fa-hourglass-half"></i></span> Coming Soon: Bills &amp; Appointments </li>
          </ul>
        </div>
        <div class="portal-form-panel">
          <div class="form-container">
            <div class="mobile-brand-header"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><span class="mobile-portal-label">Client Portal Login</span></div>
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <label class="field-label">Phone Number or Email</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="identifier" type="text" formControlName="identifier" placeholder="Phone number or email" />
            <!-- TODO(widget-attributes): attributes bound to identifier not reproduced: a:autocomplete, onfocus -->
            <label class="field-label">Password</label>
            <!-- TODO(widget): p:password bound to password not emitted: widget_attributes_unsupported (a:autocomplete, feedback) -->
            <button type="button" (click)="login()" [disabled]="submitting()">Log In</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to clientPortalLoginController.loggedInAccount.person.nameWithTitle not emitted: endpoint_not_available -->
            <button type="button" (click)="logout()" [disabled]="submitting()">Log Out</button>
            <div class="portal-footer-note"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --> Powered by CareCode (Pvt) Ltd. </div>
          </div>
        </div>
      </div>
      <a routerLink="/reset-password">reset-password</a>
      <!-- TODO(p:commandButton event=action update=globalMessages portalContentPanel) bound to clientPortalLoginController.logout: ajax_update_target_static:globalMessages -->
    </form>
  `,
})
export class ClientPortalLoginComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    identifier: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly clientPortalLoginControllerApi: ClientPortalLoginControllerApi,
  ) {}

  protected login(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: clientPortalLoginController.login
    // business logic not yet extracted for login — see eir::uir's module docs
    console.warn("login: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/client_portal/login.xhtml)
    // TODO(nav): outcome "/client_portal/home?faces-redirect=true" -> /client-portal-home; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/client_portal/login.xhtml)
    this.submitting.set(false);
  }

  protected logout(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: clientPortalLoginController.logout
    // business logic not yet extracted for logout — see eir::uir's module docs
    console.warn("logout: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
