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
import { MembershipControllerApi } from '../api/membership-controller.api';
import { MembershipSchemeControllerApi } from '../api/membership-scheme-controller.api';
import { OpdMemberShipDiscountControllerApi } from '../api/opd-member-ship-discount-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PharmacyUpdateBulkControllerApi } from '../api/pharmacy-update-bulk-controller.api';

@Component({
  selector: 'app-membership-admin-index',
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="navigateToManageMembershipScheme()" [disabled]="submitting()">Memberships</button>
        <button type="button" (click)="navigateToManageRelationships()" [disabled]="submitting()">Relationship</button>
        <button type="button" (click)="toChangeMembershipOfSelectedPersons()" [disabled]="submitting()">Change Membership</button>
        <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Membership Schemes</button>
        <button type="button" (click)="fillItems()" [disabled]="submitting()">Allowed Payment Methods</button>
        <button type="button" (click)="toManageDiscountMatrixForChannellingByDepartment()" [disabled]="submitting()">Channelling Discounts</button>
        <button type="button" (click)="toManageDiscountMatrixForOpdByDepartment()" [disabled]="submitting()">OPD Discounts for Members by Department</button>
        <button type="button" (click)="recreateModel()" [disabled]="submitting()">OPD Discounts for Members by Department</button>
        <button type="button" (click)="recreateModel()" [disabled]="submitting()">OPD Discounts for Members by Opd Category</button>
        <button type="button" (click)="toManageDiscountMatrixForPharmacyByDepartmentAndCategory()" [disabled]="submitting()">OPD Discounts for Members by Pharmaceutical Category </button>
        <button type="button" (click)="recreateModel()" [disabled]="submitting()">OPD Discounts for Members by Pharmaceutical Category </button>
        <button type="button" (click)="calerAll()" [disabled]="submitting()">Make All Pharmacy Items Discountable</button>
      }
      <button type="button" routerLink="/membership-membership-scheme">membership-membership-scheme</button>
      <button type="button" routerLink="/membership-membership-scheme-discount-inward">membership-membership-scheme-discount-inward</button>
      <button type="button" routerLink="/membership-membership-scheme-discount-opd-by-category">membership-membership-scheme-discount-opd-by-category</button>
      <button type="button" routerLink="/membership-membership-scheme-payment-method-allowed">membership-membership-scheme-payment-method-allowed</button>
      <button type="button" routerLink="/membership-pharmacy-items-discountable-bulk">membership-pharmacy-items-discountable-bulk</button>
    </form>
  `,
})
export class MembershipAdminIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly membershipControllerApi: MembershipControllerApi,
    private readonly membershipSchemeControllerApi: MembershipSchemeControllerApi,
    private readonly opdMemberShipDiscountControllerApi: OpdMemberShipDiscountControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly pharmacyUpdateBulkControllerApi: PharmacyUpdateBulkControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-membership-admin-index-xhtml');
  }

  protected navigateToManageMembershipScheme(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.membershipControllerApi.navigateToManageMembershipScheme().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-membership-scheme');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageMembershipScheme', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageRelationships(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.membershipControllerApi.navigateToManageRelationships().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-relationships');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageRelationships', error);
        this.submitting.set(false);
      },
    });
  }

  protected toChangeMembershipOfSelectedPersons(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.toChangeMembershipOfSelectedPersons().subscribe({
      next: () => {
        void this.router.navigateByUrl('/change-membership');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toChangeMembershipOfSelectedPersons', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.membershipSchemeControllerApi.prepareAdd().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('prepareAdd', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.membershipSchemeControllerApi.fillItems().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected toManageDiscountMatrixForChannellingByDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdMemberShipDiscountControllerApi.toManageDiscountMatrixForChannellingByDepartment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/membership-membership-scheme-discount-channelling-by-department');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toManageDiscountMatrixForChannellingByDepartment', error);
        this.submitting.set(false);
      },
    });
  }

  protected toManageDiscountMatrixForOpdByDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdMemberShipDiscountControllerApi.toManageDiscountMatrixForOpdByDepartment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/membership-membership-scheme-discount-opd-by-department');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toManageDiscountMatrixForOpdByDepartment', error);
        this.submitting.set(false);
      },
    });
  }

  protected recreateModel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdMemberShipDiscountControllerApi.recreateModel().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('recreateModel', error);
        this.submitting.set(false);
      },
    });
  }

  protected toManageDiscountMatrixForPharmacyByDepartmentAndCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdMemberShipDiscountControllerApi.toManageDiscountMatrixForPharmacyByDepartmentAndCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/membership-scheme-discount-pharmacy-by-department-and-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toManageDiscountMatrixForPharmacyByDepartmentAndCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected calerAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyUpdateBulkControllerApi.calerAll().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('calerAll', error);
        this.submitting.set(false);
      },
    });
  }
}
