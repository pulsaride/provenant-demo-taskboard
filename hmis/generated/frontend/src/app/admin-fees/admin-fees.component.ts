import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MembershipSchemeControllerApi } from '../api/membership-scheme-controller.api';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { OpdMemberShipDiscountControllerApi } from '../api/opd-member-ship-discount-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';

@Component({
  selector: 'app-admin-fees',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Membership Schemes</button>
      <button type="button" (click)="navigateToMembershipPaymentMethodAllowed()" [disabled]="submitting()">Allowed Payment Methods</button>
      <button type="button" (click)="fillItems()" [disabled]="submitting()">Allowed Payment Methods</button>
      <button type="button" (click)="navigateToMembershipSchemeDiscountInward()" [disabled]="submitting()">Inward Discounts for Memberships</button>
      <button type="button" (click)="navigateToMembershipSchemeDiscountOpdByDepartment()" [disabled]="submitting()">OPD Discounts for Members by Department</button>
      <button type="button" (click)="recreateModel()" [disabled]="submitting()">OPD Discounts for Members by Department</button>
      <button type="button" (click)="navigateToMembershipSchemeDiscountOpdByCategory()" [disabled]="submitting()">OPD Discounts for Members by Opd Category</button>
      <button type="button" (click)="recreateModel()" [disabled]="submitting()">OPD Discounts for Members by Opd Category</button>
      <button type="button" (click)="navigateToMembershipSchemeDiscountPharmacyByCategory()" [disabled]="submitting()">OPD Discounts for Members by Pharmaceutical Category </button>
      <button type="button" (click)="recreateModel()" [disabled]="submitting()">OPD Discounts for Members by Pharmaceutical Category </button>
      <button type="button" (click)="navigateToMembershipSchemeDiscountChannelingByDepartment()" [disabled]="submitting()">Channelling Discounts</button>
      <button type="button" (click)="createPaymentSchemes()" [disabled]="submitting()">Discount Schemes</button>
      <button type="button" (click)="navigateToPaymentMethodAllowed()" [disabled]="submitting()">Allowed Payment Methods</button>
      <button type="button" (click)="navigateToPaymentSchemeDiscountOpdByDepartment()" [disabled]="submitting()">Discount Scheme Discount by Department</button>
      <button type="button" (click)="recreateModel()" [disabled]="submitting()">Discount Scheme Discount by Department</button>
      <button type="button" (click)="navigateToPaymentSchemeDiscountOpdBtCategory()" [disabled]="submitting()">Discount Scheme Discount by Opd Category</button>
      <button type="button" (click)="recreateModel()" [disabled]="submitting()">Discount Scheme Discount by Opd Category</button>
      <button type="button" (click)="navigateToPaymentSchemeDiscountPharmacyByCategory()" [disabled]="submitting()">Discount Scheme Discount by Pharmacy Category </button>
      <button type="button" (click)="recreateModel()" [disabled]="submitting()">Discount Scheme Discount by Pharmacy Category </button>
      <button type="button" (click)="navigateToPaymentSchemeDiscountOpdByItem()" [disabled]="submitting()">Discount Scheme Discount by Item </button>
      <button type="button" (click)="recreateModel()" [disabled]="submitting()">Discount Scheme Discount by Item </button>
      <button type="button" (click)="navigateToPaymentSchemeDiscountChannel()" [disabled]="submitting()">Discount Scheme Discount for Channelling</button>
      <button type="button" (click)="navigateToPaymentMethodDiscountOpdByDepartment()" [disabled]="submitting()">Payment Method Discoun by Department</button>
      <button type="button" (click)="recreateModel()" [disabled]="submitting()">Payment Method Discoun by Department</button>
      <button type="button" (click)="navigateToPaymentMethodDiscountOpdByCategory()" [disabled]="submitting()">Payment Method Discoun by Opd Category</button>
      <button type="button" (click)="recreateModel()" [disabled]="submitting()">Payment Method Discoun by Opd Category</button>
      <button type="button" (click)="navigateToPaymentMethodDiscountOpdByItem()" [disabled]="submitting()">Payment Method Discoun by Item </button>
      <button type="button" (click)="recreateModel()" [disabled]="submitting()">Payment Method Discoun by Item </button>
      <button type="button" (click)="navigateToReportInward()" [disabled]="submitting()">Inward MemberShip Report</button>
      <button type="button" (click)="navigateToReportOpd()" [disabled]="submitting()">Opd MemberShip Report</button>
      <button type="button" routerLink="/bulk-update-items-fees">bulk-update-items-fees</button>
      <button type="button" routerLink="/membership-membership-scheme">membership-membership-scheme</button>
      <button type="button" routerLink="/membership-membership-scheme-discount-inward">membership-membership-scheme-discount-inward</button>
      <button type="button" routerLink="/membership-payment-scheme-discount-pharmacy-by-category">membership-payment-scheme-discount-pharmacy-by-category</button>
      <button type="button" routerLink="/pricing-payment-scheme">pricing-payment-scheme</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:680: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AdminFeesComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly membershipSchemeControllerApi: MembershipSchemeControllerApi,
    private readonly navigationControllerApi: NavigationControllerApi,
    private readonly opdMemberShipDiscountControllerApi: OpdMemberShipDiscountControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
  ) {}
  // TODO(nav): outcome "/common/manage_item_fees" unresolved: target_view_not_captured (source: src/main/webapp/admin_fees.xhtml@984)
  // TODO(nav): outcome "/dataAdmin/manage_item_fees_bulk" unresolved: target_view_not_captured (source: src/main/webapp/admin_fees.xhtml@1374)
  // TODO(nav): outcome "/lab/package_name" unresolved: target_view_not_captured (source: src/main/webapp/admin_fees.xhtml@3619)
  // TODO(nav): outcome "/lab/package_item" unresolved: target_view_not_captured (source: src/main/webapp/admin_fees.xhtml@3880)
  // TODO(nav): outcome "/lab/package_item_prices" unresolved: target_view_not_captured (source: src/main/webapp/admin_fees.xhtml@4147)
  // TODO(nav): outcome "opd_medical_package_name" unresolved: target_view_not_captured (source: src/main/webapp/admin_fees.xhtml@4659)
  // TODO(nav): outcome "opd_medical_package_item" unresolved: target_view_not_captured (source: src/main/webapp/admin_fees.xhtml@4935)
  // TODO(nav): outcome "opd_medical_package_item_prices" unresolved: target_view_not_captured (source: src/main/webapp/admin_fees.xhtml@5209)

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
    // TODO(nav): outcome "/admin/pricing/payment_method_discount_opd_by_department?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/admin_fees.xhtml)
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
