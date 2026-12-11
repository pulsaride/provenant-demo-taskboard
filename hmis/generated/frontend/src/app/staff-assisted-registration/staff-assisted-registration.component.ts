import { ChangeDetectionStrategy, Component } from '@angular/core';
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
import { ClientPortalStaffRegistrationControllerApi } from '../api/client-portal-staff-registration-controller.api';
import { ClientPortalStaffRegistrationControllerRegisterRequest, ClientPortalStaffRegistrationControllerSearchRequest } from '../api/models';

@Component({
  selector: 'app-staff-assisted-registration',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="searchPhone" type="text" formControlName="searchPhone" class="form-control" placeholder="Phone Number" />
        <!-- TODO(widget-attributes): attributes bound to searchPhone not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="searchPhn" type="text" formControlName="searchPhn" class="form-control" placeholder="PHN" />
        <!-- TODO(widget-attributes): attributes bound to searchPhn not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="searchName" type="text" formControlName="searchName" class="form-control" placeholder="Name" />
        <!-- TODO(widget-attributes): attributes bound to searchName not reproduced: autocomplete -->
        <button type="button" (click)="search()" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to clientPortalStaffRegistrationController.searchResults not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to clientPortalStaffRegistrationController.selectedPatient.person.nameWithTitle not emitted: endpoint_not_available -->
        <label>Patient</label>
      <!-- TODO(widget): output bound to clientPortalStaffRegistrationController.selectedPatient.person.nameWithTitle not emitted: endpoint_not_available -->
        <label>PHN</label>
      <!-- TODO(widget): output bound to clientPortalStaffRegistrationController.selectedPatient.phn not emitted: endpoint_not_available -->
        <label>Phone</label>
      <!-- TODO(widget): output bound to clientPortalStaffRegistrationController.selectedPatient.patientPhoneNumber not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="password" type="password" formControlName="password" class="form-control" />
        <!-- TODO(widget-attributes): attributes bound to password not reproduced: toggleMask -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="passwordConfirm" type="password" formControlName="passwordConfirm" class="form-control" />
        <!-- TODO(widget-attributes): attributes bound to passwordConfirm not reproduced: toggleMask -->
        <button type="button" (click)="register()" [disabled]="submitting()">Create Portal Account</button>
      <!-- TODO(widget): output bound to clientPortalStaffRegistrationController.selectedPatient.person.nameWithTitle not emitted: endpoint_not_available -->
      }
      <!-- TODO(p:commandButton event=action update=staffRegForm:actionPanel) bound to clientPortalStaffRegistrationController.selectPatient: ajax_owner_not_emitted -->
    </form>
  `,
})
export class StaffAssistedRegistrationComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    searchPhone: [''],
    searchPhn: [''],
    searchName: [''],
    password: [''],
    passwordConfirm: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly clientPortalStaffRegistrationControllerApi: ClientPortalStaffRegistrationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-client-portal-staff-assisted-registration-xhtml');
  }

  protected search(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { password: this.form.getRawValue().password, passwordConfirm: this.form.getRawValue().passwordConfirm, searchName: this.form.getRawValue().searchName, searchPhn: this.form.getRawValue().searchPhn, searchPhone: this.form.getRawValue().searchPhone } as unknown as ClientPortalStaffRegistrationControllerSearchRequest;
    this.clientPortalStaffRegistrationControllerApi.search(body).subscribe({
      next: () => {
        this.reload_resultsPanel();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('search', error);
        this.submitting.set(false);
      },
    });
  }

  protected register(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { password: this.form.getRawValue().password, passwordConfirm: this.form.getRawValue().passwordConfirm, searchName: this.form.getRawValue().searchName, searchPhn: this.form.getRawValue().searchPhn, searchPhone: this.form.getRawValue().searchPhone } as unknown as ClientPortalStaffRegistrationControllerRegisterRequest;
    this.clientPortalStaffRegistrationControllerApi.register(body).subscribe({
      next: () => {
        this.reload_actionPanel();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('register', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_actionPanel(): void {
  }

  private reload_resultsPanel(): void {
  }
}
