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
import { DataUploadControllerApi } from '../api/data-upload-controller.api';
import { DoctorControllerApi } from '../api/doctor-controller.api';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { StaffControllerApi } from '../api/staff-controller.api';
import { StaffMappingControllerApi } from '../api/staff-mapping-controller.api';

@Component({
  selector: 'app-admin-manage-staff-index',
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
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Staff</span></div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToAdminDoctorSpeciality()" [disabled]="submitting()">Doctor Specialities</button>
                <button type="button" (click)="navigateToDoctorSpecilaity()" [disabled]="submitting()">All Specialities</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToAddNewStaff()" [disabled]="submitting()">Add New Staff</button>
                <button type="button" (click)="navigateToListStaff()" [disabled]="submitting()">Staff List</button>
                <button type="button" (click)="navigateToDoctorsExcludingConsultants()" [disabled]="submitting()">Doctors (Excluding Consultants)</button>
                <button type="button" (click)="navigateToDoctorsIncludingConsultants()" [disabled]="submitting()">Doctors (Including Consultants)</button>
                <button type="button" (click)="navigateToAdminDoctorConsultant()" [disabled]="submitting()">Consultant</button>
                <button type="button" (click)="navigateToManageStaffWithoutDoctors()" [disabled]="submitting()">Other Staff</button>
                <button type="button" (click)="navigateToManageStaff()" [disabled]="submitting()">Doctors &amp; Staff</button>
                <button type="button" (click)="navigateToAdminStaffViewSignature()" [disabled]="submitting()">View Staff Signatures</button>
                <button type="button" (click)="navigateToAdminStaffSignature()" [disabled]="submitting()">Add Signature for staff</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToStaffWelfareEligibilityAdjustmentList()" [disabled]="submitting()">Adjust Staff Welfare Eligibility</button>
                <button type="button" (click)="navigateToManageStaffMappings()" [disabled]="submitting()">Staff Mappings (e.g. Sample Transporters)</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToUploadConsultants()" [disabled]="submitting()">Upload Consultants</button>
                <button type="button" (click)="navigateToUploadDoctors()" [disabled]="submitting()">Upload Doctors</button>
                <button type="button" (click)="navigateToUploadStaff()" [disabled]="submitting()">Upload Staff</button>
                <button type="button" (click)="navigateToAdminUserStaff()" [disabled]="submitting()">Connect staff to user</button>
                <button type="button" (click)="navigateToStaffList()" [disabled]="submitting()">Staff List </button>
                <button type="button" (click)="navigateToPersonInstitution()" [disabled]="submitting()">Add Channelling Consultants to Institutions</button>
                <button type="button" (click)="navigateToStaffBulkDelete()" [disabled]="submitting()">Bulk Delete Staff</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
              </div>
            </div>
          </div>
          <div class="col-md-9"></div>
        </div>
      }
      <button type="button" routerLink="/consultant-list" [queryParams]="conversation.carried()">consultant-list</button>
      <button type="button" routerLink="/doctor-list" [queryParams]="conversation.carried()">doctor-list</button>
      <button type="button" routerLink="/doctor-speciality-list" [queryParams]="conversation.carried()">doctor-speciality-list</button>
      <button type="button" routerLink="/speciality-list" [queryParams]="conversation.carried()">speciality-list</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:689: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AdminManageStaffIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly dataUploadControllerApi: DataUploadControllerApi,
    private readonly doctorControllerApi: DoctorControllerApi,
    private readonly navigationControllerApi: NavigationControllerApi,
    private readonly staffControllerApi: StaffControllerApi,
    private readonly staffMappingControllerApi: StaffMappingControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-staff-admin-manage-staff-index-xhtml');
  }

  protected navigateToAdminDoctorSpeciality(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToAdminDoctorSpeciality().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-doctor-speciality');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdminDoctorSpeciality', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDoctorSpecilaity(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToDoctorSpecilaity().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-speciality');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDoctorSpecilaity', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddNewStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffControllerApi.navigateToAddNewStaff().subscribe({
      next: () => {
        void this.router.navigateByUrl('/staff-staff');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewStaff', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffControllerApi.navigateToListStaff().subscribe({
      next: () => {
        void this.router.navigateByUrl('/staff-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListStaff', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDoctorsExcludingConsultants(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.doctorControllerApi.navigateToDoctorsExcludingConsultants().subscribe({
      next: () => {
        void this.router.navigateByUrl('/doctors-excluding-consultants');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDoctorsExcludingConsultants', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDoctorsIncludingConsultants(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.doctorControllerApi.navigateToDoctorsIncludingConsultants().subscribe({
      next: () => {
        void this.router.navigateByUrl('/doctors-including-consultants');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDoctorsIncludingConsultants', error);
        this.submitting.set(false);
      },
    });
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

  protected navigateToManageStaffWithoutDoctors(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffControllerApi.navigateToManageStaffWithoutDoctors().subscribe({
      next: () => {
        void this.router.navigateByUrl('/hr-staff-without-doctors-admin');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageStaffWithoutDoctors', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffControllerApi.navigateToManageStaff().subscribe({
      next: () => {
        void this.router.navigateByUrl('/staff-hr-staff-admin');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageStaff', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdminStaffViewSignature(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffControllerApi.navigateToAdminStaffViewSignature().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-staff-view-signature');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdminStaffViewSignature', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdminStaffSignature(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToAdminStaffSignature().subscribe({
      next: () => {
        void this.router.navigateByUrl('/staff-admin-staff-signature');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdminStaffSignature', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStaffWelfareEligibilityAdjustmentList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffControllerApi.navigateToStaffWelfareEligibilityAdjustmentList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/staff-welfare-eligibility-adjustment-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStaffWelfareEligibilityAdjustmentList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageStaffMappings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffMappingControllerApi.navigateToManageStaffMappings().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-staff-mappings');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageStaffMappings', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadConsultants(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToUploadConsultants().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-consultants');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadConsultants', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadDoctors(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToUploadDoctors().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-doctors');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadDoctors', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToUploadStaff().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-staff');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadStaff', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdminUserStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToAdminUserStaff().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-user-staff');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdminUserStaff', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStaffList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToStaffList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-staff-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStaffList', error);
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

  protected navigateToStaffBulkDelete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToStaffBulkDelete().subscribe({
      next: () => {
        void this.router.navigateByUrl('/staff-bulk-delete');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStaffBulkDelete', error);
        this.submitting.set(false);
      },
    });
  }
}
