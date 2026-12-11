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
import { HrReportControllerApi } from '../api/hr-report-controller.api';
import { StaffBasicControllerApi } from '../api/staff-basic-controller.api';
import { StaffControllerApi } from '../api/staff-controller.api';

@Component({
  selector: 'app-hr-admin',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">HR Administration</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-3">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton" (click)="navigateToHrRoster()" [disabled]="submitting()">Rosters</button>
                <button type="button" class="linkButton" (click)="navigateToHrShift()" [disabled]="submitting()">Shifts</button>
                <button type="button" class="linkButton" (click)="navigateToHrPaysheetComponent()" [disabled]="submitting()">Manage Custom Paysheet Component</button>
                <button type="button" class="linkButton" (click)="navigateToHrPaysheetComponentSystem()" [disabled]="submitting()">Manage System Paysheet Component</button>
                <button type="button" class="linkButton" (click)="navigateToHrHrmVariables()" [disabled]="submitting()">Manage HRM Variable</button>
                <button type="button" class="linkButton" (click)="navigateToHrPhDate()" [disabled]="submitting()">Holiday Date</button>
                <button type="button" class="linkButton" (click)="navigateToHrSalaryCycle()" [disabled]="submitting()"> Manage Salary Cycle</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton" (click)="navigateToHrStaffAdmin()" [disabled]="submitting()">Staff Master</button>
                <button type="button" (click)="listnerCheckStaffRetierd()" [disabled]="submitting()">Staff Master</button>
                <button type="button" class="linkButton" (click)="navigateToHrChangeStaff()" [disabled]="submitting()"> Change Staff</button>
                <button type="button" class="linkButton" (click)="navigateToHrStaffCategory()" [disabled]="submitting()">Manage Staff Category</button>
                <button type="button" class="linkButton" (click)="navigateToHrStaffGrade()" [disabled]="submitting()"> Manage Staff Grade</button>
                <button type="button" class="linkButton" (click)="navigateToHrStaffDesignation()" [disabled]="submitting()"> Manage Staff Designation</button>
                <button type="button" class="linkButton" (click)="navigateToHrStaffRoster()" [disabled]="submitting()">Staff Roster</button>
                <button type="button" class="linkButton" (click)="navigateToHrStaffTransfer()" [disabled]="submitting()">Roster Transfer</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton" (click)="navigateToHrStaffBasicIndividual()" [disabled]="submitting()"> Staff Basic </button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()"> Staff Basic </button>
                <button type="button" class="linkButton" (click)="navigateToHrStaffPaysheetComponentIndividual()" [disabled]="submitting()"> Staff Paysheet Component Individual </button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()"> Staff Paysheet Component Individual </button>
                <button type="button" class="linkButton" (click)="navigateToHrStaffPaysheetComponentAll()" [disabled]="submitting()"> Staff Paysheet Component All </button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()"> Staff Paysheet Component All </button>
                <button type="button" class="linkButton" (click)="navigateToHrStaffLoanInstallment()" [disabled]="submitting()"> Staff Loan and Advance Payment </button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()"> Staff Loan and Advance Payment </button>
                <button type="button" class="linkButton" (click)="navigateToHrStaffLeaveEntitle()" [disabled]="submitting()">Staff Leave Entitle</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton" (click)="navigateToHrStaffPaysheetComponentAllPerformanceAllovance()" [disabled]="submitting()"> Staff Paysheet Perfomance Allowance Value </button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()"> Staff Paysheet Perfomance Allowance Value </button>
                <button type="button" class="linkButton" (click)="navigateToHrStaffPaysheetComponentAllPerformanceAllovancePercentage()" [disabled]="submitting()"> Staff Paysheet Perfomance Allowance Percentage</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()"> Staff Paysheet Perfomance Allowance Percentage</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton" (click)="admin_edit_staff_balance()" [disabled]="submitting()">Reset Staff Balance</button>
              </div>
              <div class="col-md-9"></div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:723: ajax_owner_not_emitted -->
    </form>
  `,
})
export class HrAdminComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly hrReportControllerApi: HrReportControllerApi,
    private readonly staffBasicControllerApi: StaffBasicControllerApi,
    private readonly staffControllerApi: StaffControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-admin-xhtml');
  }

  protected navigateToHrRoster(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrRoster().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-roster');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrRoster', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrShift(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrShift().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-shift');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrShift', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrPaysheetComponent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrPaysheetComponent().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-paysheet-component');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrPaysheetComponent', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrPaysheetComponentSystem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrPaysheetComponentSystem().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-paysheet-component-system');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrPaysheetComponentSystem', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrHrmVariables(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrHrmVariables().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-hrm-variables');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrHrmVariables', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrPhDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrPhDate().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-ph-date');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrPhDate', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrSalaryCycle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrSalaryCycle().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-salary-cycle');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrSalaryCycle', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrStaffAdmin(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrStaffAdmin().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-hr-staff-admin');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrStaffAdmin', error);
        this.submitting.set(false);
      },
    });
  }

  protected listnerCheckStaffRetierd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.hrReportControllerApi.listnerCheckStaffRetierd().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('listnerCheckStaffRetierd', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrChangeStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrChangeStaff().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-change-staff');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrChangeStaff', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrStaffCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrStaffCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-staff-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrStaffCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrStaffGrade(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrStaffGrade().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-staff-grade');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrStaffGrade', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrStaffDesignation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrStaffDesignation().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-staff-designation');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrStaffDesignation', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrStaffRoster(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrStaffRoster().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-staff-roster');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrStaffRoster', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrStaffTransfer(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrStaffTransfer().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-form-staff-transfer');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrStaffTransfer', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrStaffBasicIndividual(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrStaffBasicIndividual().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-staff-basic-individual');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrStaffBasicIndividual', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToHrStaffPaysheetComponentIndividual(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrStaffPaysheetComponentIndividual().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-staff-paysheet-component-individual');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrStaffPaysheetComponentIndividual', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrStaffPaysheetComponentAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrStaffPaysheetComponentAll().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-staff-paysheet-component-all');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrStaffPaysheetComponentAll', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrStaffLoanInstallment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrStaffLoanInstallment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-staff-loan-installment');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrStaffLoanInstallment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrStaffLeaveEntitle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrStaffLeaveEntitle().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-staff-leave-entitle');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrStaffLeaveEntitle', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrStaffPaysheetComponentAllPerformanceAllovance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrStaffPaysheetComponentAllPerformanceAllovance().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-staff-paysheet-component-all-performance-allovance');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrStaffPaysheetComponentAllPerformanceAllovance', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHrStaffPaysheetComponentAllPerformanceAllovancePercentage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffBasicControllerApi.navigateToHrStaffPaysheetComponentAllPerformanceAllovancePercentage().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-staff-paysheet-component-all-performace-allovance-percentatge');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHrStaffPaysheetComponentAllPerformanceAllovancePercentage', error);
        this.submitting.set(false);
      },
    });
  }

  protected admin_edit_staff_balance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffControllerApi.admin_edit_staff_balance().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-edit-staff-balance');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('admin_edit_staff_balance', error);
        this.submitting.set(false);
      },
    });
  }
}
