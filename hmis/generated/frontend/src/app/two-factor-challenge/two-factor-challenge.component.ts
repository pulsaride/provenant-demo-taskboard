import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DialogHost } from '../ui/dialog-host';
import { TwoFactorAuthControllerApi } from '../api/two-factor-auth-controller.api';
import { TwoFactorSmsControllerApi } from '../api/two-factor-sms-controller.api';

@Component({
  selector: 'app-two-factor-challenge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <div class="tfa">
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <span>{{ displayValues.pendingUserName }}</span>
        <!-- TODO(widget): ez:otp_input bound to code not emitted: widget_not_proven -->
        <button type="button" (click)="verifyLoginCode()" [disabled]="submitting()">Verify</button>
        <button type="button" (click)="chooseSms()" [disabled]="submitting()">chooseSms</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <span>{{ displayValues.maskedMobile }}</span>
        <span>{{ displayValues.maskedMobile }}</span>
        <span>{{ displayValues.pendingUserName }}</span>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="loginMobileInput" type="text" formControlName="loginMobileInput" placeholder="Enter your mobile number" />
        <!-- TODO(widget-attributes): attributes bound to loginMobileInput not reproduced: autocomplete, maxlength -->
        <button type="button" (click)="sendLoginCode()" [disabled]="submitting()">Send code</button>
        <!-- TODO(widget): ez:otp_input bound to code not emitted: widget_not_proven -->
        <button type="button" (click)="verifyLoginCode()" [disabled]="submitting()">Verify</button>
        <button type="button" (click)="sendLoginCode()" [disabled]="submitting()">sendLoginCode</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="useAuthenticator()" [disabled]="submitting()">Use authenticator app instead</button>
        <!-- TODO(ui_text): command_attribute_not_carried:immediate -->
        <button type="button" (click)="cancelLogin()" [disabled]="submitting()">Back to Login </button>
      </div>
      <!-- TODO(ui_text): html_element_not_carried:script -->
    </form>
  `,
})
export class TwoFactorChallengeComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { pendingUserName: string; maskedMobile: string } = { pendingUserName: '', maskedMobile: '' };
  protected readonly form = this.fb.nonNullable.group({
    loginMobileInput: [''],
  });


  protected twoFactorAuthController: { pendingUserName: string | null; code: string | null } = { pendingUserName: null, code: null };

  protected twoFactorSmsController: { maskedMobile: string | null; loginMobileInput: string | null; code: string | null } = { maskedMobile: null, loginMobileInput: null, code: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly dialogHost: DialogHost,
    private readonly twoFactorAuthControllerApi: TwoFactorAuthControllerApi,
    private readonly twoFactorSmsControllerApi: TwoFactorSmsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.twoFactorAuthControllerApi.getPendingUserName().subscribe({
      next: (value) => { this.twoFactorAuthController.pendingUserName = value;  },
      error: (error: unknown) => { console.error('twoFactorAuthController.pendingUserName', error); },
    });
    this.twoFactorAuthControllerApi.getCode().subscribe({
      next: (value) => { this.twoFactorAuthController.code = value;  },
      error: (error: unknown) => { console.error('twoFactorAuthController.code', error); },
    });
    this.twoFactorSmsControllerApi.getMaskedMobile().subscribe({
      next: (value) => { this.twoFactorSmsController.maskedMobile = value;  },
      error: (error: unknown) => { console.error('twoFactorSmsController.maskedMobile', error); },
    });
    this.twoFactorSmsControllerApi.getLoginMobileInput().subscribe({
      next: (value) => { this.twoFactorSmsController.loginMobileInput = value; if (value != null) { this.form.patchValue({ loginMobileInput: value }); } },
      error: (error: unknown) => { console.error('twoFactorSmsController.loginMobileInput', error); },
    });
    this.twoFactorSmsControllerApi.getCode().subscribe({
      next: (value) => { this.twoFactorSmsController.code = value;  },
      error: (error: unknown) => { console.error('twoFactorSmsController.code', error); },
    });
  }

  protected verifyLoginCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // business logic not yet extracted for verifyLoginCode — see eir::uir's module docs
    console.warn("verifyLoginCode: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/resources/ezcomp/two_factor_challenge.xhtml)
    this.submitting.set(false);
  }

  protected chooseSms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().loginMobileInput;
    this.twoFactorSmsControllerApi.chooseSms(body).subscribe({
      next: (answer) => {
        this.dialogHost.run(answer, { onReturn: () => {  }, update: (id) => { this.reloadTarget(id); } });
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('chooseSms', error);
        this.submitting.set(false);
      },
    });
  }

  protected sendLoginCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().loginMobileInput;
    this.twoFactorSmsControllerApi.sendLoginCode(body).subscribe({
      next: (answer) => {
        this.dialogHost.run(answer, { onReturn: () => {  }, update: (id) => { this.reloadTarget(id); } });
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('sendLoginCode', error);
        this.submitting.set(false);
      },
    });
  }

  protected useAuthenticator(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().loginMobileInput;
    this.twoFactorSmsControllerApi.useAuthenticator(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('useAuthenticator', error);
        this.submitting.set(false);
      },
    });
  }

  protected cancelLogin(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/resources/ezcomp/two_factor_challenge.xhtml)
    this.twoFactorAuthControllerApi.cancelLogin().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelLogin', error);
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
