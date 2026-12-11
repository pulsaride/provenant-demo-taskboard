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
import { StoreControllerApi } from '../api/store-controller.api';

@Component({
  selector: 'app-store-admin',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Store Administration</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-3">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToConsumableCategory()" [disabled]="submitting()">Store Item Category</button>
                <button type="button" (click)="navigateToManageMakes()" [disabled]="submitting()">Manage Makes</button>
                <button type="button" (click)="navigateToItemMaster()" [disabled]="submitting()">Item Master</button>
                <button type="button" (click)="navigateToImportFromExcel()" [disabled]="submitting()">Import from Excel</button>
                <button type="button" (click)="navigateToImportWithStock()" [disabled]="submitting()">Import list of items with stock from Excel</button>
                <button type="button" (click)="navigateToImportWithCategory()" [disabled]="submitting()">Import list of items and categories from Excel</button>
                <button type="button" (click)="navigateToManufacturers()" [disabled]="submitting()">Manufacturers</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
              </div>
              <div class="col-9"></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/asset-category-list">asset-category-list</button>
      <button type="button" routerLink="/store-dealer">store-dealer</button>
      <button type="button" routerLink="/store-error-checking">store-error-checking</button>
      <button type="button" routerLink="/store-error-checking-date">store-error-checking-date</button>
      <button type="button" routerLink="/store-frequency-unit">store-frequency-unit</button>
      <button type="button" routerLink="/store-inventry-item-master">store-inventry-item-master</button>
      <button type="button" routerLink="/store-item-by-distributor">store-item-by-distributor</button>
      <button type="button" routerLink="/store-items-distributors">store-items-distributors</button>
      <button type="button" routerLink="/store-measurement-unit">store-measurement-unit</button>
      <button type="button" routerLink="/store-search-issue-bill-item-error">store-search-issue-bill-item-error</button>
      <button type="button" routerLink="/store-variant-ajustment-pre-list">store-variant-ajustment-pre-list</button>
      <button type="button" routerLink="/store-variant-category-stock-by-item">store-variant-category-stock-by-item</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:658: ajax_owner_not_emitted -->
    </form>
  `,
})
export class StoreAdminComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly storeControllerApi: StoreControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-admin-xhtml');
  }

  protected navigateToConsumableCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storeControllerApi.navigateToConsumableCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/consumable-category-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToConsumableCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageMakes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storeControllerApi.navigateToManageMakes().subscribe({
      next: () => {
        void this.router.navigateByUrl('/make-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageMakes', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemMaster(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/store/store_item_master.xhtml?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/store/store_admin.xhtml)
    this.storeControllerApi.navigateToItemMaster().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemMaster', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToImportFromExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storeControllerApi.navigateToImportFromExcel().subscribe({
      next: () => {
        void this.router.navigateByUrl('/store-item-import');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToImportFromExcel', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToImportWithStock(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storeControllerApi.navigateToImportWithStock().subscribe({
      next: () => {
        void this.router.navigateByUrl('/store-item-import-with-stock');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToImportWithStock', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToImportWithCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storeControllerApi.navigateToImportWithCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/store-item-import-with-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToImportWithCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManufacturers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storeControllerApi.navigateToManufacturers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-manufacturer');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManufacturers', error);
        this.submitting.set(false);
      },
    });
  }
}
