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
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { InstitutionControllerApi } from '../api/institution-controller.api';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-channel-reports-index',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      Channelling Reports and Summaries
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
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="button" class="linkButton" (click)="toAddNewInstitution()" [disabled]="submitting()">Add New Institution </button>
            <button type="button" class="linkButton" (click)="toListInstitutions()" [disabled]="submitting()">List Institutions </button>
            <button type="button" class="linkButton" (click)="toAddNewDepartment()" [disabled]="submitting()">Add New Department </button>
            <button type="button" class="linkButton" (click)="toListDepartments()" [disabled]="submitting()">List Departments </button>
            <button type="button" class="linkButton" (click)="navigateToInstitutionBranch()" [disabled]="submitting()">Institution Branch</button>
            <button type="button" class="linkButton" (click)="navigateToManageDepartment()" [disabled]="submitting()">Manage Departments</button>
            <button type="button" class="linkButton" (click)="navigateToCollectingCenter()" [disabled]="submitting()">Collecting Centres</button>
            <button type="button" class="linkButton" (click)="navigateToCreditCompany()" [disabled]="submitting()">Credit Companies</button>
            <button type="button" class="linkButton" (click)="navigateToArea()" [disabled]="submitting()">Area</button>
            <button type="button" class="linkButton" (click)="navigateToStaffSignature()" [disabled]="submitting()">Add Signature for staff</button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="button" class="linkButton" (click)="toManageApplicationPreferences()" [disabled]="submitting()">Program Preferences</button>
            <button type="button" class="linkButton" (click)="toManageIntitutionPreferences()" [disabled]="submitting()">Institution Preferences</button>
            <button type="button" class="linkButton" (click)="toManageDepartmentPreferences()" [disabled]="submitting()">Department Preferences</button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="button" class="linkButton" (click)="navigateToInstitutionBulkDelete()" [disabled]="submitting()">Bulk Delete Institutions</button>
            <button type="button" class="linkButton" (click)="navigateToDepartmentBulkDelete()" [disabled]="submitting()">Bulk Delete Departments</button>
          </div>
          <div class="col-md-9"></div>
        </div>
      }
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:723: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelReportsIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly institutionControllerApi: InstitutionControllerApi,
    private readonly navigationControllerApi: NavigationControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-reports-index-xhtml');
  }

  protected toAddNewInstitution(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.institutionControllerApi.toAddNewInstitution().subscribe({
      next: () => {
        void this.router.navigateByUrl('/institutions-institution');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddNewInstitution', error);
        this.submitting.set(false);
      },
    });
  }

  protected toListInstitutions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.institutionControllerApi.toListInstitutions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/institutions-institutions');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toListInstitutions', error);
        this.submitting.set(false);
      },
    });
  }

  protected toAddNewDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.departmentControllerApi.toAddNewDepartment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/institutions-department');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddNewDepartment', error);
        this.submitting.set(false);
      },
    });
  }

  protected toListDepartments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.departmentControllerApi.toListDepartments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/departments');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toListDepartments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInstitutionBranch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToInstitutionBranch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/institution-branch');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInstitutionBranch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToManageDepartment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/department-management');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageDepartment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCollectingCenter(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToCollectingCenter().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collecting-centre');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectingCenter', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCreditCompany(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToCreditCompany().subscribe({
      next: () => {
        void this.router.navigateByUrl('/credit-company');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCreditCompany', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToArea(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToArea().subscribe({
      next: () => {
        void this.router.navigateByUrl('/area');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToArea', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStaffSignature(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToStaffSignature().subscribe({
      next: () => {
        void this.router.navigateByUrl('/institutions-admin-staff-signature');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStaffSignature', error);
        this.submitting.set(false);
      },
    });
  }

  protected toManageApplicationPreferences(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.sessionControllerApi.toManageApplicationPreferences().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-mange-application-preferences');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toManageApplicationPreferences', error);
        this.submitting.set(false);
      },
    });
  }

  protected toManageIntitutionPreferences(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.sessionControllerApi.toManageIntitutionPreferences().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-mange-institutions-preferences');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toManageIntitutionPreferences', error);
        this.submitting.set(false);
      },
    });
  }

  protected toManageDepartmentPreferences(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.sessionControllerApi.toManageDepartmentPreferences().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-mange-department-preferences');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toManageDepartmentPreferences', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInstitutionBulkDelete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToInstitutionBulkDelete().subscribe({
      next: () => {
        void this.router.navigateByUrl('/institution-bulk-delete');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInstitutionBulkDelete', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDepartmentBulkDelete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToDepartmentBulkDelete().subscribe({
      next: () => {
        void this.router.navigateByUrl('/department-bulk-delete');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDepartmentBulkDelete', error);
        this.submitting.set(false);
      },
    });
  }
}
