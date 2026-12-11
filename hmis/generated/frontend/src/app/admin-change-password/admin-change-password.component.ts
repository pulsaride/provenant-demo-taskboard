import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerChangePasswordRequest } from '../api/models';

@Component({
  selector: 'app-admin-change-password',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="changePassword()">
      <div style="display: flex; justify-content: center; align-items: center; height: 60vh;">
        <!-- TODO(ui_text): layout_attributes_unsupported:layout -->
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label>Old Password</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="oldPassword" type="password" formControlName="oldPassword" />
        <!-- TODO(widget-attributes): attributes bound to oldPassword not reproduced: toggleMask -->
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label>New Password</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="password" type="password" formControlName="password" />
        <!-- TODO(widget-attributes): attributes bound to password not reproduced: toggleMask -->
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label>Re-enter New Password</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="newPasswordConfirm" type="password" formControlName="newPasswordConfirm" />
        <!-- TODO(widget-attributes): attributes bound to newPasswordConfirm not reproduced: toggleMask -->
        <!-- TODO(ui_text): static_text_not_carried:inside_component -->
        Password Requirements:
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="submit" [disabled]="submitting()">Change Password</button>
        <span>{{ displayValues.passwordRequirementMessage }}</span>
      </div>
    </form>
  `,
})
export class AdminChangePasswordComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { passwordRequirementMessage: string } = { passwordRequirementMessage: '' };
  protected readonly form = this.fb.nonNullable.group({
    oldPassword: [''],
    password: [''],
    newPasswordConfirm: [''],
  });


  protected sessionController: { password: string | null; passwordRequirementMessage: string | null } = { password: null, passwordRequirementMessage: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.sessionControllerApi.getPassword().subscribe({
      next: (value) => { this.sessionController.password = value; if (value != null) { this.form.patchValue({ password: value }); } },
      error: (error: unknown) => { console.error('sessionController.password', error); },
    });
    this.sessionControllerApi.getPasswordRequirementMessage().subscribe({
      next: (value) => { this.sessionController.passwordRequirementMessage = value;  },
      error: (error: unknown) => { console.error('sessionController.passwordRequirementMessage', error); },
    });
  }

  protected changePassword(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { newPasswordConfirm: this.form.getRawValue().newPasswordConfirm, oldPassword: this.form.getRawValue().oldPassword, password: this.form.getRawValue().password } as unknown as SessionControllerChangePasswordRequest;
    this.sessionControllerApi.changePassword(body).subscribe({
      next: () => {
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('changePassword', error);
        this.submitting.set(false);
      },
    });
  }
}
