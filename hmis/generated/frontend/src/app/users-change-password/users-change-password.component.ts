import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';

@Component({
  selector: 'app-users-change-password',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
      <br>
      <br>
      <br>
      <br>
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1526')) {
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="changeCurrentUserPassword()" [disabled]="submitting()">Change Password</button>
        <button type="button" (click)="forceChangePasswordOnNextLogin()" [disabled]="submitting()">Force Password Reset on Next Login</button>
        <button type="button" (click)="reverseChangePasswordOnNextLogin()" [disabled]="submitting()">Reverse Request to Reset Password on Next Login</button>
        <label>Name</label>
        <label>:</label>
        <span>{{ displayValues.name }}</span>
        <label class="mt-1">User Name</label>
        <label class="mt-1">:</label>
        <span>{{ displayValues.name }}</span>
        <label class="mt-1">:</label>
        <!-- TODO(widget): p:password bound to newPassword not emitted: widget_attributes_unsupported (feedback, match, validatorMessage) -->
        <label class="m-1 w-100">:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="newPasswordConfirm" type="password" formControlName="newPasswordConfirm" class="m-1 w-100" maxlength="15" />
        <!-- TODO(widget-attributes): attributes bound to newPasswordConfirm not reproduced: toggleMask -->
      }
    </form>
  `,
})
export class UsersChangePasswordComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    newPasswordConfirm: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-users-change-password-xhtml');
  }

  protected changeCurrentUserPassword(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:newPassword:widget_attributes_unsupported: webUserController.changeCurrentUserPassword
    // business logic not yet extracted for changeCurrentUserPassword — see eir::uir's module docs
    console.warn("changeCurrentUserPassword: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/change_password.xhtml)
    this.submitting.set(false);
  }

  protected forceChangePasswordOnNextLogin(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:newPassword:widget_attributes_unsupported: webUserController.forceChangePasswordOnNextLogin
    // business logic not yet extracted for forceChangePasswordOnNextLogin — see eir::uir's module docs
    console.warn("forceChangePasswordOnNextLogin: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/change_password.xhtml)
    this.submitting.set(false);
  }

  protected reverseChangePasswordOnNextLogin(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:newPassword:widget_attributes_unsupported: webUserController.reverseChangePasswordOnNextLogin
    // business logic not yet extracted for reverseChangePasswordOnNextLogin — see eir::uir's module docs
    console.warn("reverseChangePasswordOnNextLogin: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/change_password.xhtml)
    this.submitting.set(false);
  }
}
