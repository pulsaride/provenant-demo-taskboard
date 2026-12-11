import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { TwoFactorAuthControllerApi } from '../api/two-factor-auth-controller.api';

@Component({
  selector: 'app-two-factor-locked',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="dismissLockedNotice()">
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <div class="tfl">
        <div class="tfl-badge"><i class="fa fa-lock"></i></div>
        <span class="tfl-eyebrow">Security lock</span>
        Account Locked
        <span>{{ displayValues.lockedMessage }}</span>
        <div class="tfl-meta">
          <div class="tfl-user"><span class="tfl-avatar"><i class="fa fa-user"></i></span><!-- TODO(ui_text): text_expression_not_carried --></div>
          <div class="tfl-attempts">
            <div class="tfl-bar"><span></span><span></span><span></span><span></span><span></span></div>
            <span class="tfl-attempts-label">5 / 5 attempts used</span>
          </div>
        </div>
        <div class="tfl-card">
          <div class="tfl-card-head"><i class="fa fa-user-shield"></i>&ngsp;<span>For your security</span></div>
          <ul class="tfl-steps">
            <li class="tfl-step"><span class="tfl-step-num">1</span>&ngsp;<span class="tfl-step-text"><b>Contact your system administrator</b> Only an administrator can unlock this account. </span></li>
            <li class="tfl-step"><span class="tfl-step-num">2</span>&ngsp;<span class="tfl-step-text"><b>Wait for the unlock</b> The administrator unlocks it from Manage Users. </span></li>
            <li class="tfl-step"><span class="tfl-step-num">3</span>&ngsp;<span class="tfl-step-text"><b>Log in again</b> Use your password and a fresh code from your authenticator app. </span></li>
          </ul>
        </div>
        <!-- TODO(ui_text): command_attribute_not_carried:immediate -->
        <button type="submit" [disabled]="submitting()">Back to Login</button>
      </div>
    </form>
  `,
})
export class TwoFactorLockedComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { lockedMessage: string } = { lockedMessage: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected twoFactorAuthController: { lockedMessage: string | null } = { lockedMessage: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly twoFactorAuthControllerApi: TwoFactorAuthControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.twoFactorAuthControllerApi.getLockedMessage().subscribe({
      next: (value) => { this.twoFactorAuthController.lockedMessage = value;  },
      error: (error: unknown) => { console.error('twoFactorAuthController.lockedMessage', error); },
    });
  }

  protected dismissLockedNotice(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/resources/ezcomp/two_factor_locked.xhtml)
    this.twoFactorAuthControllerApi.dismissLockedNotice().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('dismissLockedNotice', error);
        this.submitting.set(false);
      },
    });
  }
}
