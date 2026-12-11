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
import { ConversationContext } from '../api/conversation';
import { BankAccountControllerApi } from '../api/bank-account-controller.api';
import { ConfigOptionControllerApi } from '../api/config-option-controller.api';
import { DataUploadControllerApi } from '../api/data-upload-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { InstitutionControllerApi } from '../api/institution-controller.api';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { RouteControllerApi } from '../api/route-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-admin-institutions-index',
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
          <div class="col-md-3">
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="button" class="linkButton ui-button-warning" (click)="toManageApplicationPreferences()" [disabled]="submitting()">Application Preferences</button>
            <button type="button" class="linkButton ui-button-warning" (click)="toManageDepartmentPreferences()" [disabled]="submitting()">Department Preferences</button>
            <!-- TODO(ui_text): command_text_not_carried -->
            <button type="button" class="linkButton ui-button-success" (click)="navigateToApplicationOptions()" [disabled]="submitting()">Application Options</button>
            <!-- TODO(ui_text): command_text_not_carried -->
            <button type="button" class="linkButton ui-button-info" (click)="navigateToInstitutionOptions()" [disabled]="submitting()">Institution Options</button>
            <button type="button" class="linkButton ui-button-info" (click)="navigateToDepartmentOptions()" [disabled]="submitting()">Department Options</button>
            <button type="button" class="linkButton ui-button-info" (click)="navigateToUserOptions()" [disabled]="submitting()">User Options</button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="button" class="linkButton" (click)="navigateToManageInstitution()" [disabled]="submitting()">Manage Institutions </button>
            <button type="button" class="linkButton" (click)="navigateToManageDepartment()" [disabled]="submitting()">Manage Departments (Own) </button>
            <button type="button" (click)="fillSearchItems()" [disabled]="submitting()">Manage Departments (Own)</button>
            <button type="button" class="linkButton" (click)="navigateToManageDepartmentAll()" [disabled]="submitting()">Manage Departments (All) </button>
            <button type="button" (click)="fillSearchItems()" [disabled]="submitting()">Manage Departments (All)</button>
            <button type="button" class="linkButton" (click)="navigateToManageSite()" [disabled]="submitting()">Manage Sites </button>
            <button type="button" (click)="fillSearchItems()" [disabled]="submitting()">Manage Sites</button>
            <button type="button" class="linkButton" (click)="navigateToInstitutionBranch()" [disabled]="submitting()">Institution Branch </button>
            <button type="button" class="linkButton" (click)="navigateToCollectingCenter()" [disabled]="submitting()">Collecting Centres </button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToCreditCompany()" [disabled]="submitting()">Credit Companies</button>
            <button type="button" class="linkButton" (click)="navigateToArea()" [disabled]="submitting()">Manage Areas </button>
            <button type="button" (click)="toAddNewRoute()" [disabled]="submitting()">Add New Route</button>
            <button type="button" (click)="toListRoutes()" [disabled]="submitting()">List Routes</button>
            <button type="button" class="linkButton" (click)="manageRoutes()" [disabled]="submitting()">Manage Routes </button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigatetoActivateInstitutions()" [disabled]="submitting()">Activate Institutions</button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="button" class="linkButton" (click)="navigateToManageBanks()" [disabled]="submitting()">Banks </button>
            <button type="button" class="linkButton" (click)="navigateToBankingBranch()" [disabled]="submitting()">Banking Branches </button>
            <button type="button" class="linkButton" (click)="manageBankAccounts()" [disabled]="submitting()">Bank Accounts </button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="button" class="linkButton" (click)="toListInstitutions()" [disabled]="submitting()">List Institutions </button>
            <button type="button" class="linkButton" (click)="toListDepartments()" [disabled]="submitting()">List Departments </button>
            <button type="button" class="linkButton" (click)="navigateToListBanks()" [disabled]="submitting()">List Banks </button>
            <button type="button" class="linkButton" (click)="navigateToListBankAccounts()" [disabled]="submitting()">List Bank Accounts </button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="button" class="linkButton" (click)="navigateToCreditCompanyUpload()" [disabled]="submitting()">Credit Company Upload</button>
            <button type="button" class="linkButton" (click)="navigateToCollectingCenterUpload()" [disabled]="submitting()">Upload Collecting Centres</button>
            <button type="button" class="linkButton" (click)="navigateToAgencyUpload()" [disabled]="submitting()">Upload Agencies</button>
            <button type="button" class="linkButton" (click)="navigateToDepartmentUpload()" [disabled]="submitting()">Upload Departments</button>
            <button type="button" class="linkButton" (click)="navigateToSupplierUpload()" [disabled]="submitting()">Upload Supplier</button>
            <button type="button" class="linkButton" (click)="navigateToSupplierUploadExtended()" [disabled]="submitting()">Upload Supplier Extended</button>
            <button type="button" class="linkButton" (click)="navigateToRouteUpload()" [disabled]="submitting()">Upload Routes</button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="button" class="linkButton" (click)="navigateToInstitutionBulkDelete()" [disabled]="submitting()">Bulk Delete Institutions</button>
            <button type="button" class="linkButton" (click)="navigateToDepartmentBulkDelete()" [disabled]="submitting()">Bulk Delete Departments</button>
            <button type="button" class="linkButton" (click)="navigateToDuplicateOptions()" [disabled]="submitting()">Duplicate Config Options</button>
            <button type="button" class="linkButton" (click)="navigateToDuplicateDepartments()" [disabled]="submitting()">Duplicate Departments</button>
            <button type="button" class="linkButton" (click)="navigateToDuplicateInstitutions()" [disabled]="submitting()">Duplicate Institutions</button>
          </div>
          <div class="col-md-9"></div>
        </div>
      }
      <button type="button" routerLink="/department-preferences" [queryParams]="conversation.carried()">department-preferences</button>
      <button type="button" routerLink="/pvc-card-layout" [queryParams]="conversation.carried()">pvc-card-layout</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:611: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AdminInstitutionsIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly bankAccountControllerApi: BankAccountControllerApi,
    private readonly configOptionControllerApi: ConfigOptionControllerApi,
    private readonly dataUploadControllerApi: DataUploadControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly institutionControllerApi: InstitutionControllerApi,
    private readonly navigationControllerApi: NavigationControllerApi,
    private readonly routeControllerApi: RouteControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-institutions-admin-institutions-index-xhtml');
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

  protected navigateToApplicationOptions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.configOptionControllerApi.navigateToApplicationOptions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-mange-application-options');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToApplicationOptions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInstitutionOptions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.configOptionControllerApi.navigateToInstitutionOptions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-mange-institution-options');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInstitutionOptions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDepartmentOptions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.configOptionControllerApi.navigateToDepartmentOptions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-mange-department-options');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDepartmentOptions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUserOptions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.configOptionControllerApi.navigateToUserOptions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-mange-user-options');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUserOptions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageInstitution(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToManageInstitution().subscribe({
      next: () => {
        void this.router.navigateByUrl('/institution-management');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageInstitution', error);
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

  protected fillSearchItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.departmentControllerApi.fillSearchItems().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillSearchItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageDepartmentAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToManageDepartmentAll().subscribe({
      next: () => {
        void this.router.navigateByUrl('/department-management-all');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageDepartmentAll', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageSite(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToManageSite().subscribe({
      next: () => {
        void this.router.navigateByUrl('/site-management');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageSite', error);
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

  protected toAddNewRoute(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.routeControllerApi.toAddNewRoute().subscribe({
      next: () => {
        void this.router.navigateByUrl('/route');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddNewRoute', error);
        this.submitting.set(false);
      },
    });
  }

  protected toListRoutes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.routeControllerApi.toListRoutes().subscribe({
      next: () => {
        void this.router.navigateByUrl('/routes');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toListRoutes', error);
        this.submitting.set(false);
      },
    });
  }

  protected manageRoutes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.routeControllerApi.manageRoutes().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-routes');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('manageRoutes', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigatetoActivateInstitutions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.institutionControllerApi.navigatetoActivateInstitutions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/activate-institutions');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigatetoActivateInstitutions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageBanks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToManageBanks().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-banks');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageBanks', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBankingBranch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToBankingBranch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/banking-branch');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBankingBranch', error);
        this.submitting.set(false);
      },
    });
  }

  protected manageBankAccounts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bankAccountControllerApi.manageBankAccounts().subscribe({
      next: () => {
        void this.router.navigateByUrl('/bank-account');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('manageBankAccounts', error);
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

  protected navigateToListBanks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToListBanks().subscribe({
      next: () => {
        void this.router.navigateByUrl('/list-banks');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListBanks', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListBankAccounts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToListBankAccounts().subscribe({
      next: () => {
        void this.router.navigateByUrl('/list-bank-accounts');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListBankAccounts', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCreditCompanyUpload(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToCreditCompanyUpload().subscribe({
      next: () => {
        void this.router.navigateByUrl('/credit-company-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCreditCompanyUpload', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCollectingCenterUpload(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToCollectingCenterUpload().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collecting-centre-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectingCenterUpload', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAgencyUpload(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToAgencyUpload().subscribe({
      next: () => {
        void this.router.navigateByUrl('/agency-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAgencyUpload', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDepartmentUpload(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToDepartmentUpload().subscribe({
      next: () => {
        void this.router.navigateByUrl('/department-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDepartmentUpload', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSupplierUpload(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToSupplierUpload().subscribe({
      next: () => {
        void this.router.navigateByUrl('/supplier-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSupplierUpload', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSupplierUploadExtended(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToSupplierUploadExtended().subscribe({
      next: () => {
        void this.router.navigateByUrl('/supplier-upload-extended');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSupplierUploadExtended', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRouteUpload(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToRouteUpload().subscribe({
      next: () => {
        void this.router.navigateByUrl('/route-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRouteUpload', error);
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

  protected navigateToDuplicateOptions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.configOptionControllerApi.navigateToDuplicateOptions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/config-option-duplicates');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDuplicateOptions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDuplicateDepartments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.departmentControllerApi.navigateToDuplicateDepartments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/department-duplicates');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDuplicateDepartments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDuplicateInstitutions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.institutionControllerApi.navigateToDuplicateInstitutions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/institution-duplicates');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDuplicateInstitutions', error);
        this.submitting.set(false);
      },
    });
  }
}
