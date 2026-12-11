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
import { BillExpenseControllerApi } from '../api/bill-expense-controller.api';
import { CategoryControllerApi } from '../api/category-controller.api';
import { ClinicalEntityControllerApi } from '../api/clinical-entity-controller.api';
import { DataUploadControllerApi } from '../api/data-upload-controller.api';
import { DefaultServiceDepartmentControllerApi } from '../api/default-service-department-controller.api';
import { InvestigationCategoryControllerApi } from '../api/investigation-category-controller.api';
import { ItemApplicationControllerApi } from '../api/item-application-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { ItemMappingControllerApi } from '../api/item-mapping-controller.api';
import { PaymentItemControllerApi } from '../api/payment-item-controller.api';
import { ServiceControllerApi } from '../api/service-controller.api';

@Component({
  selector: 'app-admin-items-index',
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
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Items/Services</span></div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToManageDepartmentItemMappings()" [disabled]="submitting()">Manage Department Item Mappings</button>
                <button type="button" (click)="navigateToManageInstitutionItemMappings()" [disabled]="submitting()">Manage Institution Item Mappings</button>
                <button type="button" (click)="navigateToManageOutsideChargeItemMappings()" [disabled]="submitting()">Manage Outside Charge Item Mappings</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToAddNewDefaultServiceDepartment()" [disabled]="submitting()">Add Default Service Department</button>
                <button type="button" (click)="navigateToListDefaultServiceDepartments()" [disabled]="submitting()">List Default Service Departments</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToManageCategories()" [disabled]="submitting()">All Categories</button>
                <button type="button" (click)="navigateToOpdServiceCategory()" [disabled]="submitting()">OPD Service Categories</button>
                <button type="button" (click)="navigateToOpdServiceSubCategory()" [disabled]="submitting()">Service Subcategories</button>
                <button type="button" (click)="navigateToItemsAndServiceCountsByInstitution()" [disabled]="submitting()">Services and Investigations by Institution</button>
                <button type="button" (click)="navigateToItemsAndServiceCountsByDepartment()" [disabled]="submitting()">Services and Investigations by Department</button>
                <button type="button" (click)="navigateToItemsAndServices()" [disabled]="submitting()">Services and Investigations</button>
                <button type="button" (click)="navigateToOpdService()" [disabled]="submitting()">OPD Service</button>
                <button type="button" (click)="navigateToInwardService()" [disabled]="submitting()">Inward Service</button>
                <button type="button" (click)="navigateToTheatreService()" [disabled]="submitting()">Theatre Service</button>
                <button type="button" (click)="navigateToOpdListToRemove()" [disabled]="submitting()">Bulk Delete of Services</button>
                <button type="button" (click)="navigateToItemBulkDelete()" [disabled]="submitting()">Bulk Un-Delete of Services</button>
                <button type="button" (click)="navigateToListAllItemsForAdmin()" [disabled]="submitting()">Item List </button>
                <button type="button" (click)="reloadItems()" [disabled]="submitting()">Reload List </button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToManageBillExpenses()" [disabled]="submitting()">Bill Expenses</button>
                <button type="button" (click)="navigateToManagePaymentItems()" [disabled]="submitting()">Payment Categories</button>
                <button type="button" (click)="navigateToRelationships()" [disabled]="submitting()">Relationships </button>
                <button type="button" (click)="navigateToManageReligions()" [disabled]="submitting()">Religions </button>
                <button type="button" (click)="navigateToManageBloodGroups()" [disabled]="submitting()">Blood Groups </button>
                <button type="button" (click)="navigateToManageCivilStatuses()" [disabled]="submitting()">Civil Statuses </button>
                <button type="button" (click)="navigateToManageOccupations()" [disabled]="submitting()">Occupations </button>
                <button type="button" (click)="navigateToManageRaces()" [disabled]="submitting()">Races </button>
                <button type="button" (click)="navigateToDownloadItems()" [disabled]="submitting()">Downloads </button>
                <button type="button" (click)="navigateToRelationships()" [disabled]="submitting()">Relationships </button>
                <button type="button" (click)="navigateToFormFormatCategory()" [disabled]="submitting()">Forms </button>
                <button type="button" (click)="navigateToFormFormat()" [disabled]="submitting()">Form Format </button>
                <button type="button" (click)="navigateToMetaDataSuperCategory()" [disabled]="submitting()">Categories </button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <button type="button" (click)="navigateToCollectingCentreSpecialFeeUpload()" [disabled]="submitting()">Collecting Center Special Fee Upload</button>
                <button type="button" (click)="navigateToUploadOpdItemsAndHospitalFees()" [disabled]="submitting()">Item &amp; Hospital Fee Upload</button>
                <button type="button" (click)="navigateToUploadToCorrectCode()" [disabled]="submitting()">Item Upload to Correct Code</button>
                <button type="button" (click)="navigateToUploadOpdItemsAndDoctorFees()" [disabled]="submitting()">Item &amp; Doctor Fee Upload</button>
                <button type="button" (click)="navigateToUploadAndAddProfessionalFees()" [disabled]="submitting()">Upload and Add Professional Fees</button>
                <button type="button" (click)="navigateToUploadCollectingCentreFees()" [disabled]="submitting()">Item &amp; Fee Upload for Collecting Centres</button>
                <button type="button" (click)="navigateToUploadItemAndFees()" [disabled]="submitting()">Item &amp; Fees Upload </button>
                <button type="button" (click)="navigateToUploadItemAndFeesWithForeginerFee()" [disabled]="submitting()">Item &amp; Fees Upload (With Foreginer Fees)</button>
                <button type="button" (click)="navigateToUploadOutSourceInvestigationFees()" [disabled]="submitting()">Investigation &amp; Fee Upload for OutSource Department</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <button type="button" (click)="navigateToOpdListToRemove()" [disabled]="submitting()">Bulk Delete of Services</button>
                <button type="button" (click)="navigateToItemBulkDelete()" [disabled]="submitting()">Bulk Un-Delete of Services</button>
                <button type="button" (click)="navigateToInvestigationListToRemove()" [disabled]="submitting()">Bulk Delete of Investigations</button>
                <button type="button" (click)="navigateToInvestigationBulkUnDelete()" [disabled]="submitting()">Bulk Un-Delete of Investigations</button>
                <button type="button" (click)="navigateToOpdListToRemove()" [disabled]="submitting()">Bulk Delete of Services</button>
                <button type="button" (click)="navigateToItemBulkDelete()" [disabled]="submitting()">Bulk Un-Delete of Services</button>
                <button type="button" (click)="navigateToInvestigationListToRemove()" [disabled]="submitting()">Bulk Delete of Investigations</button>
                <button type="button" (click)="navigateToInvestigationBulkUnDelete()" [disabled]="submitting()">Bulk Un-Delete of Investigations</button>
                <button type="button" (click)="navigateToEditFeaturesOfMultipleItems()" [disabled]="submitting()">Edit Features of Multiple Item</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
              </div>
            </div>
          </div>
          <div class="col-md-9"></div>
        </div>
      }
      <button type="button" routerLink="/create-items-for-new-institution" [queryParams]="conversation.carried()">create-items-for-new-institution</button>
      <button type="button" routerLink="/download-items" [queryParams]="conversation.carried()">download-items</button>
      <button type="button" routerLink="/fix-item-categories-by-code" [queryParams]="conversation.carried()">fix-item-categories-by-code</button>
      <button type="button" routerLink="/items-investigation-upload" [queryParams]="conversation.carried()">items-investigation-upload</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:729: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AdminItemsIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly billExpenseControllerApi: BillExpenseControllerApi,
    private readonly categoryControllerApi: CategoryControllerApi,
    private readonly clinicalEntityControllerApi: ClinicalEntityControllerApi,
    private readonly dataUploadControllerApi: DataUploadControllerApi,
    private readonly defaultServiceDepartmentControllerApi: DefaultServiceDepartmentControllerApi,
    private readonly investigationCategoryControllerApi: InvestigationCategoryControllerApi,
    private readonly itemApplicationControllerApi: ItemApplicationControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly itemMappingControllerApi: ItemMappingControllerApi,
    private readonly paymentItemControllerApi: PaymentItemControllerApi,
    private readonly serviceControllerApi: ServiceControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-items-index-xhtml');
  }

  protected navigateToManageDepartmentItemMappings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemMappingControllerApi.navigateToManageDepartmentItemMappings().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-department-item-mappings');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageDepartmentItemMappings', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageInstitutionItemMappings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemMappingControllerApi.navigateToManageInstitutionItemMappings().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-institution-item-mappings');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageInstitutionItemMappings', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageOutsideChargeItemMappings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemMappingControllerApi.navigateToManageOutsideChargeItemMappings().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-outside-charge-item-mappings');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageOutsideChargeItemMappings', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddNewDefaultServiceDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.defaultServiceDepartmentControllerApi.navigateToAddNewDefaultServiceDepartment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/add-default-service-department');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewDefaultServiceDepartment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListDefaultServiceDepartments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.defaultServiceDepartmentControllerApi.navigateToListDefaultServiceDepartments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/list-default-service-departments');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListDefaultServiceDepartments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageCategories(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.categoryControllerApi.navigateToManageCategories().subscribe({
      next: () => {
        void this.router.navigateByUrl('/items-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageCategories', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdServiceCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToOpdServiceCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-service-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdServiceCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdServiceSubCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToOpdServiceSubCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-service-subcategory');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdServiceSubCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemsAndServiceCountsByInstitution(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToItemsAndServiceCountsByInstitution().subscribe({
      next: () => {
        void this.router.navigateByUrl('/item-counts-by-institution');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemsAndServiceCountsByInstitution', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemsAndServiceCountsByDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToItemsAndServiceCountsByDepartment().subscribe({
      next: () => {
        void this.router.navigateByUrl('/item-counts-by-department');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemsAndServiceCountsByDepartment', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemsAndServices(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToItemsAndServices().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-items-items');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemsAndServices', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdService(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToOpdService().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-service');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdService', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInwardService(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToInwardService().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-service');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInwardService', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTheatreService(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToTheatreService().subscribe({
      next: () => {
        void this.router.navigateByUrl('/theatre-service');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTheatreService', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdListToRemove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToOpdListToRemove().subscribe({
      next: () => {
        void this.router.navigateByUrl('/items-opd-service-list-to-remove');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdListToRemove', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemBulkDelete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToItemBulkDelete().subscribe({
      next: () => {
        void this.router.navigateByUrl('/item-bulk-un-delete');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemBulkDelete', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListAllItemsForAdmin(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.navigateToListAllItemsForAdmin().subscribe({
      next: () => {
        void this.router.navigateByUrl('/items-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListAllItemsForAdmin', error);
        this.submitting.set(false);
      },
    });
  }

  protected reloadItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemApplicationControllerApi.reloadItems().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('reloadItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageBillExpenses(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billExpenseControllerApi.navigateToManageBillExpenses().subscribe({
      next: () => {
        void this.router.navigateByUrl('/bill-expenses');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageBillExpenses', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManagePaymentItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.paymentItemControllerApi.navigateToManagePaymentItems().subscribe({
      next: () => {
        void this.router.navigateByUrl('/payment-items');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManagePaymentItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRelationships(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToRelationships().subscribe({
      next: () => {
        void this.router.navigateByUrl('/patients-relationships');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRelationships', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageReligions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.clinicalEntityControllerApi.navigateToManageReligions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/clinical-entities');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageReligions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageBloodGroups(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.clinicalEntityControllerApi.navigateToManageBloodGroups().subscribe({
      next: () => {
        void this.router.navigateByUrl('/clinical-entities');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageBloodGroups', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageCivilStatuses(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.clinicalEntityControllerApi.navigateToManageCivilStatuses().subscribe({
      next: () => {
        void this.router.navigateByUrl('/clinical-entities');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageCivilStatuses', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageOccupations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.clinicalEntityControllerApi.navigateToManageOccupations().subscribe({
      next: () => {
        void this.router.navigateByUrl('/clinical-entities');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageOccupations', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageRaces(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.clinicalEntityControllerApi.navigateToManageRaces().subscribe({
      next: () => {
        void this.router.navigateByUrl('/clinical-entities');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageRaces', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDownloadItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.serviceControllerApi.navigateToDownloadItems().subscribe({
      next: () => {
        void this.router.navigateByUrl('/items-downloads');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDownloadItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFormFormatCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToFormFormatCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/form-format-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFormFormatCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFormFormat(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToFormFormat().subscribe({
      next: () => {
        void this.router.navigateByUrl('/form-format');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFormFormat', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMetaDataSuperCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToMetaDataSuperCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/metadata-super-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMetaDataSuperCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCollectingCentreSpecialFeeUpload(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToCollectingCentreSpecialFeeUpload().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collecting-centre-special-fee-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectingCentreSpecialFeeUpload', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadOpdItemsAndHospitalFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToUploadOpdItemsAndHospitalFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-items-and-hospital-fee-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadOpdItemsAndHospitalFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadToCorrectCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToUploadToCorrectCode().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-items-upload-to-correct-code');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadToCorrectCode', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadOpdItemsAndDoctorFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToUploadOpdItemsAndDoctorFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-items-and-doctor-fee-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadOpdItemsAndDoctorFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadAndAddProfessionalFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToUploadAndAddProfessionalFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-add-professional-fees');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadAndAddProfessionalFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadCollectingCentreFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToUploadCollectingCentreFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/item-and-fee-upload-for-collecting-centres');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadCollectingCentreFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadItemAndFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToUploadItemAndFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/item-and-fees-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadItemAndFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadItemAndFeesWithForeginerFee(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToUploadItemAndFeesWithForeginerFee().subscribe({
      next: () => {
        void this.router.navigateByUrl('/item-and-fees-upload-with-foreigner-fee');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadItemAndFeesWithForeginerFee', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadOutSourceInvestigationFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToUploadOutSourceInvestigationFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/item-and-fee-upload-for-outsource-investigation');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadOutSourceInvestigationFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInvestigationListToRemove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToInvestigationListToRemove().subscribe({
      next: () => {
        void this.router.navigateByUrl('/investigation-list-to-remove');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInvestigationListToRemove', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInvestigationBulkUnDelete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/admin/items/investigation_bulk_un_delete.xhtml?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/admin/items/index.xhtml)
    this.investigationCategoryControllerApi.navigateToInvestigationBulkUnDelete().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInvestigationBulkUnDelete', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEditFeaturesOfMultipleItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.navigateToEditFeaturesOfMultipleItems().subscribe({
      next: () => {
        void this.router.navigateByUrl('/multiple-item-edit');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToEditFeaturesOfMultipleItems', error);
        this.submitting.set(false);
      },
    });
  }
}
