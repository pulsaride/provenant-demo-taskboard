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
import { MembershipSchemeControllerApi } from '../api/membership-scheme-controller.api';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { OpdMemberShipDiscountControllerApi } from '../api/opd-member-ship-discount-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';

@Component({
  selector: 'app-admin-discounts',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Discounts</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <div class="row">
              <div class="col-md-3">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Membership Schemes</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToMembershipPaymentMethodAllowed()" [disabled]="submitting()">Allowed Payment Methods</button>
                <button type="button" (click)="fillItems()" [disabled]="submitting()">Allowed Payment Methods</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToMembershipSchemeDiscountInward()" [disabled]="submitting()">Inward Discounts for Memberships</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToMembershipSchemeDiscountOpdByDepartment()" [disabled]="submitting()">OPD Discounts for Members by Department</button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">OPD Discounts for Members by Department</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToMembershipSchemeDiscountOpdByCategory()" [disabled]="submitting()">OPD Discounts for Members by Opd Category</button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">OPD Discounts for Members by Opd Category</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToMembershipSchemeDiscountPharmacyByCategory()" [disabled]="submitting()">OPD Discounts for Members by Pharmaceutical Category </button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">OPD Discounts for Members by Pharmaceutical Category </button>
                <button type="button" (click)="navigateToMembershipSchemeDiscountChannelingByDepartment()" [disabled]="submitting()">Channelling Discounts</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="createPaymentSchemes()" [disabled]="submitting()">Discount Schemes</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPaymentMethodAllowed()" [disabled]="submitting()">Allowed Payment Methods</button>
                <button type="button" (click)="navigateToPaymentSchemeDiscountOpdByDepartment()" [disabled]="submitting()">Discount Scheme Discount by Department</button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">Discount Scheme Discount by Department</button>
                <button type="button" (click)="navigateToPaymentSchemeDiscountOpdBtCategory()" [disabled]="submitting()">Discount Scheme Discount by Opd Category</button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">Discount Scheme Discount by Opd Category</button>
                <button type="button" (click)="navigateToPaymentSchemeDiscountPharmacyByCategory()" [disabled]="submitting()">Discount Scheme Discount by Pharmacy Category </button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">Discount Scheme Discount by Pharmacy Category </button>
                <button type="button" (click)="navigateToPaymentSchemeDiscountOpdByItem()" [disabled]="submitting()">Discount Scheme Discount by Item </button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">Discount Scheme Discount by Item </button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPaymentSchemeDiscountChannel()" [disabled]="submitting()">Discount Scheme Discount for Channelling</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPaymentMethodDiscountOpdByDepartment()" [disabled]="submitting()">Payment Method Discoun by Department</button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">Payment Method Discoun by Department</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPaymentMethodDiscountOpdByCategory()" [disabled]="submitting()">Payment Method Discoun by Opd Category</button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">Payment Method Discoun by Opd Category</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPaymentMethodDiscountOpdByItem()" [disabled]="submitting()">Payment Method Discoun by Item </button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">Payment Method Discoun by Item </button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportInward()" [disabled]="submitting()">Inward MemberShip Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportOpd()" [disabled]="submitting()">Opd MemberShip Report</button>
              </div>
              <div class="col-md-9"></div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:1087: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AdminDiscountsComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly membershipSchemeControllerApi: MembershipSchemeControllerApi,
    private readonly navigationControllerApi: NavigationControllerApi,
    private readonly opdMemberShipDiscountControllerApi: OpdMemberShipDiscountControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-pricing-admin-discounts-xhtml');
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

  protected navigateToMembershipPaymentMethodAllowed(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToMembershipPaymentMethodAllowed().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pricing-membership-scheme-payment-method-allowed');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMembershipPaymentMethodAllowed', error);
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

  protected navigateToMembershipSchemeDiscountInward(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToMembershipSchemeDiscountInward().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pricing-membership-scheme-discount-inward');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMembershipSchemeDiscountInward', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMembershipSchemeDiscountOpdByDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToMembershipSchemeDiscountOpdByDepartment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pricing-membership-scheme-discount-opd-by-department');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMembershipSchemeDiscountOpdByDepartment', error);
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

  protected navigateToMembershipSchemeDiscountOpdByCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToMembershipSchemeDiscountOpdByCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pricing-membership-scheme-discount-opd-by-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMembershipSchemeDiscountOpdByCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMembershipSchemeDiscountPharmacyByCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToMembershipSchemeDiscountPharmacyByCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/payment-method-discount-pharmacy-by-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMembershipSchemeDiscountPharmacyByCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMembershipSchemeDiscountChannelingByDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToMembershipSchemeDiscountChannelingByDepartment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pricing-membership-scheme-discount-channelling-by-department');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMembershipSchemeDiscountChannelingByDepartment', error);
        this.submitting.set(false);
      },
    });
  }

  protected createPaymentSchemes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.paymentSchemeControllerApi.createPaymentSchemes().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createPaymentSchemes', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPaymentMethodAllowed(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToPaymentMethodAllowed().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pricing-payment-scheme-payment-method-allowed');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPaymentMethodAllowed', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPaymentSchemeDiscountOpdByDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToPaymentSchemeDiscountOpdByDepartment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/payment-scheme-discount-opd-by-department');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPaymentSchemeDiscountOpdByDepartment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPaymentSchemeDiscountOpdBtCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToPaymentSchemeDiscountOpdBtCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/payment-scheme-discount-opd-by-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPaymentSchemeDiscountOpdBtCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPaymentSchemeDiscountPharmacyByCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToPaymentSchemeDiscountPharmacyByCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pricing-payment-scheme-discount-pharmacy-by-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPaymentSchemeDiscountPharmacyByCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPaymentSchemeDiscountOpdByItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToPaymentSchemeDiscountOpdByItem().subscribe({
      next: () => {
        void this.router.navigateByUrl('/payment-scheme-discount-opd-by-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPaymentSchemeDiscountOpdByItem', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPaymentSchemeDiscountChannel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToPaymentSchemeDiscountChannel().subscribe({
      next: () => {
        void this.router.navigateByUrl('/payment-scheme-discount-channel');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPaymentSchemeDiscountChannel', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPaymentMethodDiscountOpdByDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/admin/pricing/payment_method_discount_opd_by_department?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/admin/pricing/admin_discounts.xhtml)
    this.navigationControllerApi.navigateToPaymentMethodDiscountOpdByDepartment().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPaymentMethodDiscountOpdByDepartment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPaymentMethodDiscountOpdByCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToPaymentMethodDiscountOpdByCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pricing-payment-scheme-payment-method-allowed');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPaymentMethodDiscountOpdByCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPaymentMethodDiscountOpdByItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToPaymentMethodDiscountOpdByItem().subscribe({
      next: () => {
        void this.router.navigateByUrl('/payment-method-discount-opd-by-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPaymentMethodDiscountOpdByItem', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportInward(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToReportInward().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pricing-report-inward');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportInward', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportOpd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToReportOpd().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pricing-report-opd');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportOpd', error);
        this.submitting.set(false);
      },
    });
  }
}
