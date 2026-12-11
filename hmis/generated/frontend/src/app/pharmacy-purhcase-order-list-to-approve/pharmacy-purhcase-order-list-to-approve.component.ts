import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-pharmacy-purhcase-order-list-to-approve',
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
        <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass, placeholder) -->
        <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass, placeholder) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="toInstitution" type="text" formControlName="toInstitution" class="form-control" placeholder="Enter supplier name" />
        <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autocomplete -->
        <button type="button" (click)="createPoRequestedAndApprovedPharmacy()" [disabled]="submitting()">Search All Requests</button>
        <button type="button" (click)="createApprovedPharmacy()" [disabled]="submitting()">Search Approved Requests</button>
        <button type="button" (click)="fillOnlyFinalizedPharmacyPo()" [disabled]="submitting()">Search To Approve Requests</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="creator" type="text" formControlName="creator" class="form-control" placeholder="Enter user name" />
        <!-- TODO(widget-attributes): attributes bound to creator not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="department" type="text" formControlName="department" class="form-control" placeholder="Enter department" />
        <!-- TODO(widget-attributes): attributes bound to department not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="refBillNo" type="text" formControlName="refBillNo" class="form-control" placeholder="Enter PO number" />
        <!-- TODO(widget-attributes): attributes bound to refBillNo not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="total" type="text" formControlName="total" class="form-control" placeholder="Enter amount" />
        <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="netTotal" type="text" formControlName="netTotal" class="form-control" placeholder="Enter approved amount" />
        <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="maxResult" type="text" formControlName="maxResult" class="form-control" placeholder="Max number of results" />
        <!-- TODO(widget-attributes): attributes bound to maxResult not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: table_attributes_unsupported (column:sortBy, sortMode) -->
      }
      <button type="button" routerLink="/pharmacy-reprint-order-request">pharmacy-reprint-order-request</button>
    </form>
  `,
})
export class PharmacyPurhcaseOrderListToApproveComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    toInstitution: [''],
    creator: [''],
    department: [''],
    refBillNo: [''],
    total: [''],
    netTotal: [''],
    maxResult: [0],
  });


  protected searchController: { fromDate: string | null; toDate: string | null; maxResult: number | null } = { fromDate: null, toDate: null, maxResult: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-purhcase-order-list-to-approve-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; /* TODO(read): scalar_control_not_proven: searchController.fromDate */ },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; /* TODO(read): scalar_control_not_proven: searchController.toDate */ },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getMaxResult().subscribe({
      next: (value) => { this.searchController.maxResult = value; /* TODO(read): scalar_control_not_proven: searchController.maxResult */ },
      error: (error: unknown) => { console.error('searchController.maxResult', error); },
    });
  }

  protected createPoRequestedAndApprovedPharmacy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.createPoRequestedAndApprovedPharmacy
    // business logic not yet extracted for createPoRequestedAndApprovedPharmacy — see eir::uir's module docs
    console.warn("createPoRequestedAndApprovedPharmacy: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createApprovedPharmacy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.createApprovedPharmacy
    // business logic not yet extracted for createApprovedPharmacy — see eir::uir's module docs
    console.warn("createApprovedPharmacy: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillOnlyFinalizedPharmacyPo(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.fillOnlyFinalizedPharmacyPo
    // business logic not yet extracted for fillOnlyFinalizedPharmacyPo — see eir::uir's module docs
    console.warn("fillOnlyFinalizedPharmacyPo: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
