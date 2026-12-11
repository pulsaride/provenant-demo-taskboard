import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { WebUserRoleControllerApi } from '../api/web-user-role-controller.api';

@Component({
  selector: 'app-register-user',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="registeUser()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="ui-growl ui-widget">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <label>Name</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="newPersonName" type="text" formControlName="newPersonName" />
        <!-- TODO(widget-attributes): attributes bound to newPersonName not reproduced: autocomplete -->
        <label>Telephone</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="telNo" type="text" formControlName="telNo" />
        <!-- TODO(widget-attributes): attributes bound to telNo not reproduced: autocomplete -->
        <label>Email</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="email" type="text" formControlName="email" />
        <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
        <label>Role</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="role" formControlName="role">
          @for (item of itemsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <label>User name (Case Insensitive)</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="newUserName" type="text" formControlName="newUserName" />
        <!-- TODO(widget-attributes): attributes bound to newUserName not reproduced: autocomplete -->
        <label>Password (Case sensitive)</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="newPassword" type="password" formControlName="newPassword" />
        <label>Re-enter password</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="newPasswordConfirm" type="password" formControlName="newPasswordConfirm" />
        <button type="submit" [disabled]="submitting()">Register</button>
      }
    </form>
  `,
})
export class RegisterUserComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    newPersonName: [''],
    telNo: [''],
    email: [''],
    role: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    newUserName: [''],
    newPassword: [''],
    newPasswordConfirm: [''],
  });


  protected sessionController: { newPersonName: string | null; telNo: string | null; email: string | null; newUserName: string | null } = { newPersonName: null, telNo: null, email: null, newUserName: null };

  protected webUserRoleController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly sessionControllerApi: SessionControllerApi,
    private readonly webUserRoleControllerApi: WebUserRoleControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-register-user-xhtml');
    this.sessionControllerApi.getNewPersonName().subscribe({
      next: (value) => { this.sessionController.newPersonName = value; if (value != null) { this.form.patchValue({ newPersonName: value }); } },
      error: (error: unknown) => { console.error('sessionController.newPersonName', error); },
    });
    this.sessionControllerApi.getTelNo().subscribe({
      next: (value) => { this.sessionController.telNo = value; if (value != null) { this.form.patchValue({ telNo: value }); } },
      error: (error: unknown) => { console.error('sessionController.telNo', error); },
    });
    this.sessionControllerApi.getEmail().subscribe({
      next: (value) => { this.sessionController.email = value; if (value != null) { this.form.patchValue({ email: value }); } },
      error: (error: unknown) => { console.error('sessionController.email', error); },
    });
    this.webUserRoleControllerApi.getItems().subscribe({
      next: (value) => { this.webUserRoleController.items = value;  },
      error: (error: unknown) => { console.error('webUserRoleController.items', error); },
    });
    this.sessionControllerApi.getNewUserName().subscribe({
      next: (value) => { this.sessionController.newUserName = value; if (value != null) { this.form.patchValue({ newUserName: value }); } },
      error: (error: unknown) => { console.error('sessionController.newUserName', error); },
    });
    this.webUserRoleControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('webUserRoleController.items items', error); },
    });
  }

  protected registeUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: accessor_not_proven: sessionController.registeUser
    // business logic not yet extracted for registeUser — see eir::uir's module docs
    console.warn("registeUser: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/register_user.xhtml)
    this.submitting.set(false);
  }
}
