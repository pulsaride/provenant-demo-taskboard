import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { DialogHost } from '../ui/dialog-host';
import { SessionControllerApi } from '../api/session-controller.api';
import { TwoFactorAuthControllerApi } from '../api/two-factor-auth-controller.api';
import { TwoFactorSmsControllerApi } from '../api/two-factor-sms-controller.api';

@Component({
  selector: 'app-my-authenticator',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <div class="auth-wrap">
        <div class="auth-card">
          <div class="auth-hero">
            <div class="auth-hero-icon"><i class="fa fa-shield-alt"></i></div>
            <div>
              <div class="auth-hero-title"> My Authenticator App </div>
              <div class="auth-hero-sub"> Two-step verification keeps your account safe even if your password is stolen. </div>
            </div>
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
          </div>
          <div class="auth-body">
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="logout()" [disabled]="submitting()">Log Out</button>
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <button type="button" (click)="logout()" [disabled]="submitting()">Sign In Again</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.twoFactorEnrolledAt not emitted: endpoint_not_available -->
            <span>{{ displayValues.setupBlockedMessage }}</span>
            <span>{{ displayValues.loggedUserSetupWindowEnd }}</span>
            <button type="button" (click)="startSelfSetup()" [disabled]="submitting()">Set Up Authenticator App</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ displayValues.loggedUserStaffMobileMasked }}</span>
            <span>{{ displayValues.setupProofSentToMasked }}</span>
            <!-- TODO(widget): ez:otp_input bound to setupProofCode not emitted: widget_not_proven -->
            <button type="button" (click)="confirmSetupProofCode()" [disabled]="submitting()">Verify</button>
            <button type="button" (click)="sendSetupProofCode()" [disabled]="submitting()">sendSetupProofCode</button>
            <!-- TODO(ui_text): command_text_not_extracted -->
            <button type="button" (click)="cancelSetupProof()" [disabled]="submitting()">Cancel</button>
      <!-- TODO(widget): output bound to twoFactorSmsController.setupProofResendSecondsLeft not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ displayValues.selfSetupQrSvg }}</span>
            <span>{{ displayValues.selfSetupSecretForDisplay }}</span>
            <!-- TODO(widget): ez:otp_input bound to selfSetupCode not emitted: widget_not_proven -->
            <button type="button" (click)="confirmSelfSetup()" [disabled]="submitting()">Confirm &amp; Link</button>
            <button type="button" (click)="cancelSelfSetup()" [disabled]="submitting()">Cancel</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ displayValues.loggedUserMaskedMobile }}</span>
            <span>{{ displayValues.loggedUserMobileVerifiedAt }}</span>
            <button type="button" (click)="startMobileVerification()" [disabled]="submitting()">Verify Mobile Number</button>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="mobileInput" type="text" formControlName="mobileInput" class="auth-sms-mobile" placeholder="e.g. 0771234567" />
            <!-- TODO(widget-attributes): attributes bound to mobileInput not reproduced: autocomplete -->
            <button type="button" (click)="sendMobileVerificationCode()" [disabled]="submitting()">sendMobileVerificationCode</button>
            <!-- TODO(ui_text): command_text_not_extracted -->
            <span>{{ displayValues.mobileSentToMasked }}</span>
            <!-- TODO(widget): ez:otp_input bound to mobileCode not emitted: widget_not_proven -->
            <button type="button" (click)="confirmMobileVerification()" [disabled]="submitting()">Verify</button>
            <button type="button" (click)="cancelMobileVerification()" [disabled]="submitting()">Cancel</button>
          </div>
        </div>
      </div>
      <!-- TODO(p:commandButton class=ui-button-success event=action process=&#64;this update=&#64;form) bound to twoFactorAuthController.startSelfSetup: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=&#64;this txtSetupProofCode update=&#64;form) bound to twoFactorSmsController.confirmSetupProofCode: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=#&#123;twoFactorSmsController.setupProofCodeSent ? &#39;ui-button-secondary ui-button-outlined&#39; : &#39;ui-button-info&#39;&#125; event=action process=&#64;this update=&#64;form widgetVar=wvSendSetupProof) bound to twoFactorSmsController.sendSetupProofCode: ajax_attribute_el:class -->
      <!-- TODO(p:commandButton class=ui-button-danger ui-button-outlined event=action process=&#64;this update=&#64;form) bound to twoFactorSmsController.cancelSetupProof: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary ui-button-flat rounded-button event=action onclick=navigator.clipboard &amp;&amp; navigator.clipboard.writeText(document.getElementById(&#39;authSecretText&#39;).innerText.replace(/&#92;s/g, &#39;&#39;));) bound to offset:43782: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary ui-button-flat rounded-button event=action onclick=navigator.clipboard &amp;&amp; navigator.clipboard.writeText(document.getElementById(&#39;authSecretText&#39;).innerText.replace(/&#92;s/g, &#39;&#39;));) bound to offset:43782: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=&#64;this txtSelfCode update=&#64;form) bound to twoFactorAuthController.confirmSelfSetup: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger ui-button-outlined event=action process=&#64;this update=&#64;form) bound to twoFactorAuthController.cancelSelfSetup: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success auth-sms-cta event=action process=&#64;this update=&#64;form) bound to twoFactorSmsController.startMobileVerification: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info event=action process=&#64;this txtSmsMobile update=&#64;form) bound to twoFactorSmsController.sendMobileVerificationCode: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=&#64;this txtSmsMobileCode update=&#64;form) bound to twoFactorSmsController.confirmMobileVerification: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger ui-button-outlined event=action process=&#64;this update=&#64;form) bound to twoFactorSmsController.cancelMobileVerification: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class MyAuthenticatorComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { setupBlockedMessage: string; loggedUserSetupWindowEnd: string; loggedUserStaffMobileMasked: string; setupProofSentToMasked: string; selfSetupQrSvg: string; selfSetupSecretForDisplay: string; loggedUserMaskedMobile: string; loggedUserMobileVerifiedAt: string; mobileSentToMasked: string } = { setupBlockedMessage: '', loggedUserSetupWindowEnd: '', loggedUserStaffMobileMasked: '', setupProofSentToMasked: '', selfSetupQrSvg: '', selfSetupSecretForDisplay: '', loggedUserMaskedMobile: '', loggedUserMobileVerifiedAt: '', mobileSentToMasked: '' };
  protected readonly form = this.fb.nonNullable.group({
    mobileInput: [''],
  });


  protected twoFactorAuthController: { setupBlockedMessage: string | null; loggedUserSetupWindowEnd: string | null; selfSetupCode: string | null } = { setupBlockedMessage: null, loggedUserSetupWindowEnd: null, selfSetupCode: null };

  protected twoFactorSmsController: { loggedUserStaffMobileMasked: string | null; setupProofSentToMasked: string | null; setupProofCode: string | null; loggedUserMaskedMobile: string | null; loggedUserMobileVerifiedAt: string | null; mobileInput: string | null; mobileSentToMasked: string | null; mobileCode: string | null } = { loggedUserStaffMobileMasked: null, setupProofSentToMasked: null, setupProofCode: null, loggedUserMaskedMobile: null, loggedUserMobileVerifiedAt: null, mobileInput: null, mobileSentToMasked: null, mobileCode: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly dialogHost: DialogHost,
    private readonly sessionControllerApi: SessionControllerApi,
    private readonly twoFactorAuthControllerApi: TwoFactorAuthControllerApi,
    private readonly twoFactorSmsControllerApi: TwoFactorSmsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.twoFactorAuthControllerApi.getSetupBlockedMessage().subscribe({
      next: (value) => { this.twoFactorAuthController.setupBlockedMessage = value;  },
      error: (error: unknown) => { console.error('twoFactorAuthController.setupBlockedMessage', error); },
    });
    this.twoFactorAuthControllerApi.getLoggedUserSetupWindowEnd().subscribe({
      next: (value) => { this.twoFactorAuthController.loggedUserSetupWindowEnd = value;  },
      error: (error: unknown) => { console.error('twoFactorAuthController.loggedUserSetupWindowEnd', error); },
    });
    this.twoFactorSmsControllerApi.getLoggedUserStaffMobileMasked().subscribe({
      next: (value) => { this.twoFactorSmsController.loggedUserStaffMobileMasked = value;  },
      error: (error: unknown) => { console.error('twoFactorSmsController.loggedUserStaffMobileMasked', error); },
    });
    this.twoFactorSmsControllerApi.getSetupProofSentToMasked().subscribe({
      next: (value) => { this.twoFactorSmsController.setupProofSentToMasked = value;  },
      error: (error: unknown) => { console.error('twoFactorSmsController.setupProofSentToMasked', error); },
    });
    this.twoFactorSmsControllerApi.getSetupProofCode().subscribe({
      next: (value) => { this.twoFactorSmsController.setupProofCode = value;  },
      error: (error: unknown) => { console.error('twoFactorSmsController.setupProofCode', error); },
    });
    this.twoFactorAuthControllerApi.getSelfSetupCode().subscribe({
      next: (value) => { this.twoFactorAuthController.selfSetupCode = value;  },
      error: (error: unknown) => { console.error('twoFactorAuthController.selfSetupCode', error); },
    });
    this.twoFactorSmsControllerApi.getLoggedUserMaskedMobile().subscribe({
      next: (value) => { this.twoFactorSmsController.loggedUserMaskedMobile = value;  },
      error: (error: unknown) => { console.error('twoFactorSmsController.loggedUserMaskedMobile', error); },
    });
    this.twoFactorSmsControllerApi.getLoggedUserMobileVerifiedAt().subscribe({
      next: (value) => { this.twoFactorSmsController.loggedUserMobileVerifiedAt = value;  },
      error: (error: unknown) => { console.error('twoFactorSmsController.loggedUserMobileVerifiedAt', error); },
    });
    this.twoFactorSmsControllerApi.getMobileInput().subscribe({
      next: (value) => { this.twoFactorSmsController.mobileInput = value; if (value != null) { this.form.patchValue({ mobileInput: value }); } },
      error: (error: unknown) => { console.error('twoFactorSmsController.mobileInput', error); },
    });
    this.twoFactorSmsControllerApi.getMobileSentToMasked().subscribe({
      next: (value) => { this.twoFactorSmsController.mobileSentToMasked = value;  },
      error: (error: unknown) => { console.error('twoFactorSmsController.mobileSentToMasked', error); },
    });
    this.twoFactorSmsControllerApi.getMobileCode().subscribe({
      next: (value) => { this.twoFactorSmsController.mobileCode = value;  },
      error: (error: unknown) => { console.error('twoFactorSmsController.mobileCode', error); },
    });
  }

  protected logout(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.sessionControllerApi.logout().subscribe({
      next: (answer) => {
        this.dialogHost.run(answer, { onReturn: () => {  }, update: (id) => { this.reloadTarget(id); } });
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('logout', error);
        this.submitting.set(false);
      },
    });
  }

  protected startSelfSetup(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.twoFactorAuthControllerApi.startSelfSetup().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('startSelfSetup', error);
        this.submitting.set(false);
      },
    });
  }

  protected confirmSetupProofCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().mobileInput;
    this.twoFactorSmsControllerApi.confirmSetupProofCode(body).subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('confirmSetupProofCode', error);
        this.submitting.set(false);
      },
    });
  }

  protected sendSetupProofCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().mobileInput;
    this.twoFactorSmsControllerApi.sendSetupProofCode(body).subscribe({
      next: (answer) => {
        this.dialogHost.run(answer, { onReturn: () => {  }, update: (id) => { this.reloadTarget(id); } });
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('sendSetupProofCode', error);
        this.submitting.set(false);
      },
    });
  }

  protected cancelSetupProof(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().mobileInput;
    this.twoFactorSmsControllerApi.cancelSetupProof(body).subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelSetupProof', error);
        this.submitting.set(false);
      },
    });
  }

  protected confirmSelfSetup(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/resources/ezcomp/pages/admin/my_authenticator.xhtml)
    this.twoFactorAuthControllerApi.confirmSelfSetup().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('confirmSelfSetup', error);
        this.submitting.set(false);
      },
    });
  }

  protected cancelSelfSetup(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.twoFactorAuthControllerApi.cancelSelfSetup().subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelSelfSetup', error);
        this.submitting.set(false);
      },
    });
  }

  protected startMobileVerification(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().mobileInput;
    this.twoFactorSmsControllerApi.startMobileVerification(body).subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('startMobileVerification', error);
        this.submitting.set(false);
      },
    });
  }

  protected sendMobileVerificationCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().mobileInput;
    this.twoFactorSmsControllerApi.sendMobileVerificationCode(body).subscribe({
      next: (answer) => {
        this.dialogHost.run(answer, { onReturn: () => {  }, update: (id) => { this.reloadTarget(id); } });
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('sendMobileVerificationCode', error);
        this.submitting.set(false);
      },
    });
  }

  protected confirmMobileVerification(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().mobileInput;
    this.twoFactorSmsControllerApi.confirmMobileVerification(body).subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('confirmMobileVerification', error);
        this.submitting.set(false);
      },
    });
  }

  protected cancelMobileVerification(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().mobileInput;
    this.twoFactorSmsControllerApi.cancelMobileVerification(body).subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelMobileVerification', error);
        this.submitting.set(false);
      },
    });
  }

  /** The ids a server answer asks to re-render; an id this screen does not hold is ignored. */
  private reloadTarget(id: string): void {
    switch (id.split(':').pop()) {
      default:
        break;
    }
  }
}
