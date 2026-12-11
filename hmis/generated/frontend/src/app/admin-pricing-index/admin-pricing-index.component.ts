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
import { CategoryControllerApi } from '../api/category-controller.api';
import { ItemFeeManagerApi } from '../api/item-fee-manager.api';
import { MembershipSchemeControllerApi } from '../api/membership-scheme-controller.api';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { OpdMemberShipDiscountControllerApi } from '../api/opd-member-ship-discount-controller.api';
import { PackageItemControllerApi } from '../api/package-item-controller.api';
import { PackageItemFeeControllerApi } from '../api/package-item-fee-controller.api';
import { PackageNameControllerApi } from '../api/package-name-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { ViewScopeDataTransferControllerApi } from '../api/view-scope-data-transfer-controller.api';

@Component({
  selector: 'app-admin-pricing-index',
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
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Financial Activities</span></div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="makeAdminFeesAsPreviousPage()" [disabled]="submitting()">Base Fees </button>
                <button type="button" (click)="navigateToItemFees()" [disabled]="submitting()">Base Fees</button>
                <button type="button" (click)="navigateToForDepartmentItemFees()" [disabled]="submitting()">Departments Fees </button>
                <button type="button" (click)="navigateToForSiteItemFees()" [disabled]="submitting()">Sites Fees </button>
                <button type="button" (click)="navigateToCollectingCentreItemFees()" [disabled]="submitting()">Collection Centre Fees </button>
                <button type="button" (click)="navigateToFeeListFees()" [disabled]="submitting()">List Fees </button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToManageFeeListTypes()" [disabled]="submitting()">Lists Fees </button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToDownloadBaseItemFees()" [disabled]="submitting()">Base Fees </button>
                <button type="button" (click)="navigateToDownloadItemFeesForSites()" [disabled]="submitting()">Sites Fees </button>
                <button type="button" (click)="navigateToDownloadItemFeesForCollectingCentres()" [disabled]="submitting()">Collecting Centres Fees </button>
                <button type="button" (click)="navigateToDownloadItemFeesForLists()" [disabled]="submitting()">Item Fees for Lists </button>
                <button type="button" (click)="navigateToUploadChangedItemFees()" [disabled]="submitting()">Upload Changed Item Fees </button>
                <button type="button" (click)="navigateItemViseFeeList()" [disabled]="submitting()">Item Vise Fees List </button>
                <button type="button" (click)="navigateItemFeeList()" [disabled]="submitting()">Item Fees List </button>
                <button type="button" (click)="navigateToCollectingCentreItemFeeList()" [disabled]="submitting()">Collecting Centre Item Fees List </button>
                <button type="button" (click)="navigateToRetireAllCollectingCentreItemFees()" [disabled]="submitting()">Retire ALL Collecting Centre Item Fees </button>
                <button type="button" (click)="navigateToAssignFeeListsToCollectingCentres()" [disabled]="submitting()">Assign Fee Lists to Collecting Centres </button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToUploadToAddSiteFeesByItemCode()" [disabled]="submitting()">Add Site Fees </button>
                <button type="button" (click)="navigateToUploadToAddDepartmentFeesByItemCode()" [disabled]="submitting()">Add Department Fees </button>
                <button type="button" (click)="navigateToUploadToAddCcFeesByItemCode()" [disabled]="submitting()">Add Collection Centre Fees </button>
                <button type="button" (click)="navigateToUploadCollectingCentreFeeList()" [disabled]="submitting()">Add Collection Centre Item Fees </button>
                <button type="button" (click)="navigateToUploadFeeListItemFees()" [disabled]="submitting()">Upload fee list Item Fees </button>
                <button type="button" (click)="navigateToUploadAndReplaceItemFees()" [disabled]="submitting()">Replace Item Fees </button>
                <button type="button" (click)="navigateToUploadToReplaceSiteFeesByItemCode()" [disabled]="submitting()">Replace Site Fees </button>
                <button type="button" (click)="navigateToUploadAndReplaceListFees()" [disabled]="submitting()">Replace List Fees </button>
                <button type="button" (click)="navigateToUploadCollectingCentreFeeList()" [disabled]="submitting()">Upload Collection Centre Price List </button>
                <button type="button" (click)="navigateToInstitutionItemFeeUpload()" [disabled]="submitting()">Upload Institution (Site) Item Fees </button>
                <button type="button" (click)="navigateToUploadAndReplaceItemFees()" [disabled]="submitting()">Upload Collecting Centre Item Fees </button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <button type="button" (click)="navigateItemFeeValueList()" [disabled]="submitting()">Item Fees Values </button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToPackageNames()" [disabled]="submitting()">Package Names </button>
                <button type="button" (click)="navigateToPackageItemList()" [disabled]="submitting()">Add Item to Package </button>
                <button type="button" (click)="navigateToPackageItemFees()" [disabled]="submitting()">Manage Package Prices </button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPaymentScheme()" [disabled]="submitting()">Discount Schemes</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToMembershipScheme()" [disabled]="submitting()">Membership Schemes</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPaymentMethodAllowed()" [disabled]="submitting()">Allowed Payment Methods</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToManageRestrictedPaymentMethod()" [disabled]="submitting()">Restricted Payment Methods</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <button type="button" (click)="navigateToPaymentSchemeDiscountPharmacyByCategory()" [disabled]="submitting()">Discount by Pharmceutical Category  </button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">Discount by Pharmceutical Category </button>
                <button type="button" (click)="navigateToPaymentSchemeDiscountOpdByDepartment()" [disabled]="submitting()">OPD Discount by Department </button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">OPD Discount by Department</button>
                <button type="button" (click)="navigateToPaymentSchemeDiscountforCreditCompany()" [disabled]="submitting()">Discount for Credit Company (Category) </button>
                <button type="button" (click)="navigateToPaymentSchemeDiscountforCreditCompanyItems()" [disabled]="submitting()">Discount for Credit Company (Item) </button>
                <button type="button" (click)="navigateToPaymentSchemeDiscountOpdBySite()" [disabled]="submitting()">OPD Discount by Site </button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">OPD Discount by Site</button>
                <button type="button" (click)="navigateToPaymentSchemeDiscountOpdBtCategory()" [disabled]="submitting()">OPD Discount by Category </button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">OPD Discount by Category</button>
                <button type="button" (click)="navigateToPaymentSchemeDiscountOpdByItem()" [disabled]="submitting()">OPD Discount by Item  </button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">OPD Discount by Item </button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPaymentSchemeDiscountChannel()" [disabled]="submitting()">Discount for Channelling</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPaymentMethodDiscountOpdByDepartment()" [disabled]="submitting()">Payment Method Discount by Department</button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">Payment Method Discount by Department</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPaymentMethodDiscountOpdByCategory()" [disabled]="submitting()">Payment Method Discount by OPD Category</button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">Payment Method Discount by OPD Category</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPaymentMethodDiscountOpdByItem()" [disabled]="submitting()">Payment Method Discounts by item</button>
                <button type="button" (click)="recreateModel()" [disabled]="submitting()">Payment Method Discounts by item</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportInward()" [disabled]="submitting()">Inward Membership Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReportOpd()" [disabled]="submitting()">Opd Membership Report</button>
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
              </div>
            </div>
          </div>
          <div class="col-md-9"></div>
        </div>
      }
      <button type="button" routerLink="/bulk-update-items-fees">bulk-update-items-fees</button>
      <button type="button" routerLink="/membership-payment-scheme-discount-pharmacy-by-category">membership-payment-scheme-discount-pharmacy-by-category</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:684: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AdminPricingIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly categoryControllerApi: CategoryControllerApi,
    private readonly itemFeeManagerApi: ItemFeeManagerApi,
    private readonly membershipSchemeControllerApi: MembershipSchemeControllerApi,
    private readonly navigationControllerApi: NavigationControllerApi,
    private readonly opdMemberShipDiscountControllerApi: OpdMemberShipDiscountControllerApi,
    private readonly packageItemControllerApi: PackageItemControllerApi,
    private readonly packageItemFeeControllerApi: PackageItemFeeControllerApi,
    private readonly packageNameControllerApi: PackageNameControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
    private readonly viewScopeDataTransferControllerApi: ViewScopeDataTransferControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-pricing-index-xhtml');
  }

  protected makeAdminFeesAsPreviousPage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.viewScopeDataTransferControllerApi.makeAdminFeesAsPreviousPage().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeAdminFeesAsPreviousPage', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToItemFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-item-fees');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToForDepartmentItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToForDepartmentItemFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-for-department-item-fees');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToForDepartmentItemFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToForSiteItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToForSiteItemFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-for-site-item-fees');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToForSiteItemFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCollectingCentreItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToCollectingCentreItemFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-collecting-centre-item-fees');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectingCentreItemFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFeeListFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToFeeListFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-fee-list-item-fees');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFeeListFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageFeeListTypes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.categoryControllerApi.navigateToManageFeeListTypes().subscribe({
      next: () => {
        void this.router.navigateByUrl('/fee-list-types');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageFeeListTypes', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDownloadBaseItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToDownloadBaseItemFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/download-base-item-fees');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDownloadBaseItemFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDownloadItemFeesForSites(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToDownloadItemFeesForSites().subscribe({
      next: () => {
        void this.router.navigateByUrl('/download-item-fees-for-sites');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDownloadItemFeesForSites', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDownloadItemFeesForCollectingCentres(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToDownloadItemFeesForCollectingCentres().subscribe({
      next: () => {
        void this.router.navigateByUrl('/download-item-fees-for-collecting-centres');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDownloadItemFeesForCollectingCentres', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDownloadItemFeesForLists(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToDownloadItemFeesForLists().subscribe({
      next: () => {
        void this.router.navigateByUrl('/download-item-fees-for-lists');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDownloadItemFeesForLists', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadChangedItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToUploadChangedItemFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-changed-item-fees');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadChangedItemFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateItemViseFeeList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateItemViseFeeList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-item-fees-bulk');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateItemViseFeeList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateItemFeeList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateItemFeeList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/item-fee-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateItemFeeList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCollectingCentreItemFeeList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToCollectingCentreItemFeeList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/item-fee-list-collecting-centre');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectingCentreItemFeeList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRetireAllCollectingCentreItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToRetireAllCollectingCentreItemFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/retire-all-collecting-centre-item-fees');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRetireAllCollectingCentreItemFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAssignFeeListsToCollectingCentres(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToAssignFeeListsToCollectingCentres().subscribe({
      next: () => {
        void this.router.navigateByUrl('/assign-fee-lists-to-collecting-centres');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAssignFeeListsToCollectingCentres', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadToAddSiteFeesByItemCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToUploadToAddSiteFeesByItemCode().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-to-add-site-fees-by-item-code');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadToAddSiteFeesByItemCode', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadToAddDepartmentFeesByItemCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToUploadToAddDepartmentFeesByItemCode().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-to-add-department-fees-by-item-code');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadToAddDepartmentFeesByItemCode', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadToAddCcFeesByItemCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToUploadToAddCcFeesByItemCode().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-to-add-cc-fees-by-item-code');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadToAddCcFeesByItemCode', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadCollectingCentreFeeList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToUploadCollectingCentreFeeList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collecting-centre-price-list-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadCollectingCentreFeeList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadFeeListItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToUploadFeeListItemFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/feelist-item-fees-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadFeeListItemFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadAndReplaceItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToUploadAndReplaceItemFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/item-fee-upload-to-replace');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadAndReplaceItemFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadToReplaceSiteFeesByItemCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToUploadToReplaceSiteFeesByItemCode().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-to-replace-site-fees-by-item-code');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadToReplaceSiteFeesByItemCode', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadAndReplaceListFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToUploadAndReplaceListFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/feelist-type-upload-to-replace');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadAndReplaceListFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInstitutionItemFeeUpload(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToInstitutionItemFeeUpload().subscribe({
      next: () => {
        void this.router.navigateByUrl('/institution-item-fee-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInstitutionItemFeeUpload', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateItemFeeValueList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateItemFeeValueList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/item-fee-value-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateItemFeeValueList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPackageNames(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.packageNameControllerApi.navigateToPackageNames().subscribe({
      next: () => {
        void this.router.navigateByUrl('/package-name');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPackageNames', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPackageItemList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.packageItemControllerApi.navigateToPackageItemList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/package-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPackageItemList', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPackageItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.packageItemFeeControllerApi.navigateToPackageItemFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/package-item-prices');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPackageItemFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPaymentScheme(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.paymentSchemeControllerApi.navigateToPaymentScheme().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pricing-payment-scheme');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPaymentScheme', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMembershipScheme(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.membershipSchemeControllerApi.navigateToMembershipScheme().subscribe({
      next: () => {
        void this.router.navigateByUrl('/membership-membership-scheme');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMembershipScheme', error);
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

  protected navigateToManageRestrictedPaymentMethod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.paymentSchemeControllerApi.navigateToManageRestrictedPaymentMethod().subscribe({
      next: () => {
        void this.router.navigateByUrl('/payment-scheme-payment-method-restricted');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageRestrictedPaymentMethod', error);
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

  protected navigateToPaymentSchemeDiscountforCreditCompany(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToPaymentSchemeDiscountforCreditCompany().subscribe({
      next: () => {
        void this.router.navigateByUrl('/payment-scheme-discount-credit-company');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPaymentSchemeDiscountforCreditCompany', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPaymentSchemeDiscountforCreditCompanyItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToPaymentSchemeDiscountforCreditCompanyItems().subscribe({
      next: () => {
        void this.router.navigateByUrl('/payment-scheme-discount-credit-company-items');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPaymentSchemeDiscountforCreditCompanyItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPaymentSchemeDiscountOpdBySite(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToPaymentSchemeDiscountOpdBySite().subscribe({
      next: () => {
        void this.router.navigateByUrl('/payment-scheme-discount-opd-by-site');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPaymentSchemeDiscountOpdBySite', error);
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
    // TODO(nav): outcome "/admin/pricing/payment_method_discount_opd_by_department?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/admin/pricing/index.xhtml)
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
}
