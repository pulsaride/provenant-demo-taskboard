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
import { PharmacyAdjustmentControllerApi } from '../api/pharmacy-adjustment-controller.api';
import { PharmacyStockTakeControllerApi } from '../api/pharmacy-stock-take-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-pharmacy-adjustment-index',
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
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Quantity Adjustment</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Staff Stock Adjustment</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase Rate Adjustment</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Cost Rate Adjustment</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Rate Adjustment</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Wholesale Rate Adjustment</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Expiry Date Adjustment</button>
        <button type="button" (click)="prepareForNewBatchCreation()" [disabled]="submitting()">Create New Batch</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Approved Requests</button>
        <button type="button" (click)="navigateToStartNewStockTaking()" [disabled]="submitting()">Start New Stock Taking</button>
        <button type="button" (click)="navigateToManageStockTakings()" [disabled]="submitting()">Manage Stock Takings</button>
        <button type="button" (click)="navigateToPharmacyAdjustmentBillItemSearch()" [disabled]="submitting()">Search Adjustment Bills</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Quantity Adjustment</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Staff Stock Adjustment</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase Rate Adjustment</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Cost Rate Adjustment</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Rate Adjustment</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Wholesale Rate Adjustment</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Expiry Date Adjustment</button>
        <button type="button" (click)="prepareForNewBatchCreation()" [disabled]="submitting()">Create New Batch</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Approved Requests</button>
        <button type="button" (click)="navigateToStartNewStockTaking()" [disabled]="submitting()">Start New Stock Taking</button>
        <button type="button" (click)="navigateToManageStockTakings()" [disabled]="submitting()">Manage Stock Takings</button>
        <button type="button" (click)="navigateToPendingPhysicalCountApprovals()" [disabled]="submitting()">Pending Physical Count Approvals</button>
        <button type="button" (click)="navigateToPharmacyAdjustmentBillItemSearch()" [disabled]="submitting()">Search Adjustment Bills</button>
      }
      <button type="button" routerLink="/pharmacy-adjustment-approved-requests">pharmacy-adjustment-approved-requests</button>
      <button type="button" routerLink="/pharmacy-adjustment-batch-change">pharmacy-adjustment-batch-change</button>
      <button type="button" routerLink="/pharmacy-adjustment-batch-create">pharmacy-adjustment-batch-create</button>
      <button type="button" routerLink="/pharmacy-adjustment-cost-rate">pharmacy-adjustment-cost-rate</button>
      <button type="button" routerLink="/pharmacy-adjustment-department">pharmacy-adjustment-department</button>
      <button type="button" routerLink="/pharmacy-adjustment-department-all">pharmacy-adjustment-department-all</button>
      <button type="button" routerLink="/pharmacy-adjustment-expiry-date">pharmacy-adjustment-expiry-date</button>
      <button type="button" routerLink="/pharmacy-adjustment-purchase-rate">pharmacy-adjustment-purchase-rate</button>
      <button type="button" routerLink="/pharmacy-adjustment-retail-sale-rate">pharmacy-adjustment-retail-sale-rate</button>
      <button type="button" routerLink="/pharmacy-adjustment-staff">pharmacy-adjustment-staff</button>
      <button type="button" routerLink="/pharmacy-adjustment-whole-sale-rate">pharmacy-adjustment-whole-sale-rate</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:972: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyAdjustmentIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyAdjustmentControllerApi: PharmacyAdjustmentControllerApi,
    private readonly pharmacyStockTakeControllerApi: PharmacyStockTakeControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-adjustments-pharmacy-adjustment-index-xhtml');
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyAdjustmentControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareForNewBatchCreation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyAdjustmentControllerApi.prepareForNewBatchCreation().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('prepareForNewBatchCreation', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStartNewStockTaking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyStockTakeControllerApi.navigateToStartNewStockTaking().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-stock-take');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStartNewStockTaking', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageStockTakings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyStockTakeControllerApi.navigateToManageStockTakings().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-stock-take-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageStockTakings', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyAdjustmentBillItemSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToPharmacyAdjustmentBillItemSearch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-search-adjustment-bill-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyAdjustmentBillItemSearch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPendingPhysicalCountApprovals(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyStockTakeControllerApi.navigateToPendingPhysicalCountApprovals().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-physical-count-pending');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPendingPhysicalCountApprovals', error);
        this.submitting.set(false);
      },
    });
  }
}
