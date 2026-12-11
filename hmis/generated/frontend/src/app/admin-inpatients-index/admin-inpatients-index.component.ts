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
import { InvestigationCategoryControllerApi } from '../api/investigation-category-controller.api';
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';

@Component({
  selector: 'app-admin-inpatients-index',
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
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Items/Services</span></div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToAddInvestigationForAdmin()" [disabled]="submitting()">Add Investigation</button>
                <button type="button" (click)="navigateToListInvestigationsForAdmin()" [disabled]="submitting()">List Investigation</button>
                <button type="button" (click)="navigateToInvestigationFees()" [disabled]="submitting()">Investigation Fees</button>
                <button type="button" (click)="navigateToAddInvestigationCategory()" [disabled]="submitting()">Add Investigation Category</button>
                <button type="button" (click)="navigateToListInvestigationCategories()" [disabled]="submitting()">List Investigation Categories</button>
                <button type="button" (click)="navigateToInvestigations()" [disabled]="submitting()">Manage Investigations</button>
                <button type="button" (click)="navigateToInvestigationFormat()" [disabled]="submitting()">Upload Investigations</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToInvestigations()" [disabled]="submitting()">Investigations</button>
                <button type="button" (click)="navigateToInvestigationFees()" [disabled]="submitting()">Investigation Fees</button>
                <button type="button" (click)="navigateToOpdServiceCategory()" [disabled]="submitting()">Service Categories</button>
                <button type="button" (click)="navigateToOpdServiceSubCategory()" [disabled]="submitting()">Service Subcategories</button>
                <button type="button" (click)="navigateToOpdService()" [disabled]="submitting()">Service</button>
                <button type="button" (click)="navigateToInwardService()" [disabled]="submitting()">Inward Service</button>
                <button type="button" (click)="navigateToTheatreService()" [disabled]="submitting()">Theatre Service</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <button type="button" (click)="navigateToRelationships()" [disabled]="submitting()">Relationships</button>
                <button type="button" (click)="navigateToReligion()" [disabled]="submitting()">Religions</button>
                <button type="button" (click)="navigateToReligion()" [disabled]="submitting()">Nationalities</button>
                <button type="button" (click)="navigateToOpdListToRemove()" [disabled]="submitting()">Bulk Delete of Services</button>
                <button type="button" (click)="navigateToItemBulkDelete()" [disabled]="submitting()">Bulk Un-Delete of Services</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToListAllItems()" [disabled]="submitting()">Item List</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToRelationships()" [disabled]="submitting()">Relationships</button>
                <button type="button" (click)="navigateToFormFormatCategory()" [disabled]="submitting()">Forms</button>
                <button type="button" (click)="navigateToFormFormat()" [disabled]="submitting()">Form Format</button>
                <button type="button" (click)="navigateToMetaDataSuperCategory()" [disabled]="submitting()">Categories</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToOpdListToRemove()" [disabled]="submitting()">Bulk Delete of Services</button>
                <button type="button" (click)="navigateToItemBulkDelete()" [disabled]="submitting()">Bulk Un-Delete of Services</button>
                <button type="button" (click)="navigateToInvestigationListToRemove()" [disabled]="submitting()">Bulk Delete of Investigations</button>
                <button type="button" (click)="navigateToInvestigationBulkUnDelete()" [disabled]="submitting()">Bulk Un-Delete of Investigations</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
              </div>
            </div>
          </div>
          <div class="col-md-9"></div>
        </div>
      }
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:733: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AdminInpatientsIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly investigationCategoryControllerApi: InvestigationCategoryControllerApi,
    private readonly investigationControllerApi: InvestigationControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}
  // TODO(nav): outcome "create_items_for_new_institution" unresolved: target_view_not_captured (source: src/main/webapp/admin/inpatients/index.xhtml@7675)
  // TODO(nav): outcome "create_items_for_new_institution" unresolved: target_view_not_captured (source: src/main/webapp/admin/inpatients/index.xhtml@8064)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-inpatients-index-xhtml');
  }

  protected navigateToAddInvestigationForAdmin(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.navigateToAddInvestigationForAdmin().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lims-investigation');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddInvestigationForAdmin', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListInvestigationsForAdmin(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/admin/items/investigation_list?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/admin/inpatients/index.xhtml)
    this.investigationControllerApi.navigateToListInvestigationsForAdmin().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListInvestigationsForAdmin', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInvestigationFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToInvestigationFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/investigation-fee');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInvestigationFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddInvestigationCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToAddInvestigationCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lims-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddInvestigationCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListInvestigationCategories(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToListInvestigationCategories().subscribe({
      next: () => {
        void this.router.navigateByUrl('/category-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListInvestigationCategories', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInvestigations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToInvestigations().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-investigation');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInvestigations', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInvestigationFormat(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/inpatients/index.xhtml)
    this.investigationCategoryControllerApi.navigateToInvestigationFormat().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInvestigationFormat', error);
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

  protected navigateToReligion(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToReligion().subscribe({
      next: () => {
        void this.router.navigateByUrl('/religion');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReligion', error);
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

  protected navigateToListAllItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.navigateToListAllItems().subscribe({
      next: () => {
        void this.router.navigateByUrl('/item-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListAllItems', error);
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
    // TODO(nav): outcome "/admin/items/investigation_bulk_un_delete.xhtml?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/admin/inpatients/index.xhtml)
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
}
