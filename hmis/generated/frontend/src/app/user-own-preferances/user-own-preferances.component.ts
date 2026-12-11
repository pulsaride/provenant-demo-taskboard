import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { WebUserControllerApi } from '../api/web-user-controller.api';
import { SessionControllerCurrentPreferenceView } from '../api/models';

@Component({
  selector: 'app-user-own-preferances',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveUserPreferences()" data-legacy-body>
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <label>Change Prefeances and Save</label>
              <button type="submit" [disabled]="submitting()">Save</button>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_attributes_unsupported:layout -->
            <label>Autodisplay Menu</label>
            <!-- TODO(widget): p:selectBooleanButton bound to autodisplayMenu not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
          </div>
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Change for this Session</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_attributes_unsupported:layout -->
            <label>Developer Privilege</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="skipDevelopersPrivilege" type="checkbox" formControlName="skipDevelopersPrivilege" />
      @if (form.get('skipDevelopersPrivilege')?.value) {<label for="skipDevelopersPrivilege">On</label>} @else {<label for="skipDevelopersPrivilege">Off</label>}
          </div>
        </div>
      }
    </form>
  `,
})
export class UserOwnPreferancesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    skipDevelopersPrivilege: [false],
  });


  protected sessionController: { currentPreference: SessionControllerCurrentPreferenceView | null } = { currentPreference: null };

  protected webUserController: { skipDevelopersPrivilege: boolean | null } = { skipDevelopersPrivilege: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly sessionControllerApi: SessionControllerApi,
    private readonly webUserControllerApi: WebUserControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-user-own-preferances-xhtml');
    this.sessionControllerApi.getCurrentPreference().subscribe({
      next: (value) => { this.sessionController.currentPreference = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } },
      error: (error: unknown) => { console.error('sessionController.currentPreference', error); },
    });
    this.webUserControllerApi.getSkipDevelopersPrivilege().subscribe({
      next: (value) => { this.webUserController.skipDevelopersPrivilege = value; /* TODO(read): scalar_control_not_proven: webUserController.skipDevelopersPrivilege */ },
      error: (error: unknown) => { console.error('webUserController.skipDevelopersPrivilege', error); },
    });
  }

  protected saveUserPreferences(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.sessionControllerApi.saveUserPreferences().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveUserPreferences', error);
        this.submitting.set(false);
      },
    });
  }
}
