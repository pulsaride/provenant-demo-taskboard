import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { LoginControllerApi } from '../api/login-controller.api';
import { PasswordResetReportControllerApi } from '../api/password-reset-report-controller.api';
import { SmsControllerApi } from '../api/sms-controller.api';
import { UserRoleManagementControllerApi } from '../api/user-role-management-controller.api';
import { WebUserControllerApi } from '../api/web-user-controller.api';
import { WebUserRoleControllerApi } from '../api/web-user-role-controller.api';

@Component({
  selector: 'app-admin-users-index',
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
        <div class="row">
          <div class="col-md-3">
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToAddNewUser()" [disabled]="submitting()">Add New User</button>
            <button type="button" (click)="navigateToListUsers()" [disabled]="submitting()">View Staff Users</button>
            <button type="button" (click)="navigateToViewLogins()" [disabled]="submitting()">View User Logins</button>
            <button type="button" (click)="navigateToRemoveMultipleUsers()" [disabled]="submitting()">To Remove Multiple Users</button>
            <button type="button" (click)="navigateToPasswordResetReport()" [disabled]="submitting()">Password Reset Report</button>
            <button type="button" (click)="navigateToManageWebUserRoles()" [disabled]="submitting()">User Roles</button>
            <button type="button" (click)="navigateToBulkRoleOperations()" [disabled]="submitting()">Bulk Role Operations</button>
            <button type="button" (click)="navigateToManageUsersWithoutStaff()" [disabled]="submitting()">View Non Staff Users</button>
            <button type="button" (click)="navigateToListRetiredUsers()" [disabled]="submitting()">View Retired Users</button>
            <button type="button" (click)="navigateToSendBulkSmsToPatients()" [disabled]="submitting()">Send Bulk SMS to Patients</button>
            <button type="button" (click)="navigateToSendBulkSmsToNumbers()" [disabled]="submitting()">Send SMS for Phone Numbers</button>
            <button type="button" (click)="navigateToBillContactNumbers()" [disabled]="submitting()">Bulk Messaging</button>
          </div>
          <div class="col-md-9"></div>
        </div>
      }
    </form>
  `,
})
export class AdminUsersIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly loginControllerApi: LoginControllerApi,
    private readonly passwordResetReportControllerApi: PasswordResetReportControllerApi,
    private readonly smsControllerApi: SmsControllerApi,
    private readonly userRoleManagementControllerApi: UserRoleManagementControllerApi,
    private readonly webUserControllerApi: WebUserControllerApi,
    private readonly webUserRoleControllerApi: WebUserRoleControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-users-index-xhtml');
  }

  protected navigateToAddNewUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webUserControllerApi.navigateToAddNewUser().subscribe({
      next: () => {
        void this.router.navigateByUrl('/user-add-new');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewUser', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListUsers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webUserControllerApi.navigateToListUsers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/user-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListUsers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToViewLogins(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.loginControllerApi.navigateToViewLogins().subscribe({
      next: () => {
        void this.router.navigateByUrl('/user-logins');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToViewLogins', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRemoveMultipleUsers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webUserControllerApi.navigateToRemoveMultipleUsers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/user-remove-multiple');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRemoveMultipleUsers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPasswordResetReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.passwordResetReportControllerApi.navigateToPasswordResetReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/user-password-reset-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPasswordResetReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageWebUserRoles(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webUserRoleControllerApi.navigateToManageWebUserRoles().subscribe({
      next: () => {
        void this.router.navigateByUrl('/user-roles');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageWebUserRoles', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBulkRoleOperations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.userRoleManagementControllerApi.navigateToBulkRoleOperations().subscribe({
      next: () => {
        void this.router.navigateByUrl('/user-role-bulk-operations');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBulkRoleOperations', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageUsersWithoutStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webUserControllerApi.navigateToManageUsersWithoutStaff().subscribe({
      next: () => {
        void this.router.navigateByUrl('/user-list-without-staff');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageUsersWithoutStaff', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListRetiredUsers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webUserControllerApi.navigateToListRetiredUsers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/user-list-retired');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListRetiredUsers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSendBulkSmsToPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.smsControllerApi.navigateToSendBulkSmsToPatients().subscribe({
      next: () => {
        void this.router.navigateByUrl('/send-bulk-sms-patients');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSendBulkSmsToPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSendBulkSmsToNumbers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.smsControllerApi.navigateToSendBulkSmsToNumbers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/send-bulk-sms-numbers');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSendBulkSmsToNumbers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBillContactNumbers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.smsControllerApi.navigateToBillContactNumbers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/sent-bulk-sms-to-bills');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBillContactNumbers', error);
        this.submitting.set(false);
      },
    });
  }
}
