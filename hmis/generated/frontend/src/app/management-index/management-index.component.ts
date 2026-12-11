import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { NavigationControllerApi } from '../api/navigation-controller.api';

@Component({
  selector: 'app-management-index',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <div class="row">
          <div class="col-3">
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Channel Management</span></div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <button type="button" (click)="navigateToAdminDoctorConsultant()" [disabled]="submitting()">Manage Consultants</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToPersonInstitution()" [disabled]="submitting()">Add Channelling Consultants to Institutions</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="prepareAddFeeChange()" [disabled]="submitting()">Channel Fee Update</button>
              </div>
            </div>
          </div>
          <div class="col-9"></div>
        </div>
      }
      <button type="button" routerLink="/channel-agent-credit-bulk-update">channel-agent-credit-bulk-update</button>
      <button type="button" routerLink="/channel-agent-referece-book">channel-agent-referece-book</button>
      <button type="button" routerLink="/channel-booking-editing-appoinment-count">channel-booking-editing-appoinment-count</button>
      <button type="button" routerLink="/channel-fee-change">channel-fee-change</button>
      <button type="button" routerLink="/channel-institutions">channel-institutions</button>
      <button type="button" routerLink="/channel-institutions-udate-credit-limit">channel-institutions-udate-credit-limit</button>
      <button type="button" routerLink="/doctor-speciality-list">doctor-speciality-list</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:699: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ManagementIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly navigationControllerApi: NavigationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-management-index-xhtml');
  }

  protected navigateToAdminDoctorConsultant(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToAdminDoctorConsultant().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-doctor-consultant');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdminDoctorConsultant', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPersonInstitution(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToPersonInstitution().subscribe({
      next: () => {
        void this.router.navigateByUrl('/person-institution');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPersonInstitution', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareAddFeeChange(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelScheduleController.prepareAddFeeChange
    // business logic not yet extracted for prepareAddFeeChange — see eir::uir's module docs
    console.warn("prepareAddFeeChange: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
