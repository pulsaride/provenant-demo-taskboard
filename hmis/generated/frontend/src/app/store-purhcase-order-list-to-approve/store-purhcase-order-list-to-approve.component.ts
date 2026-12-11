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
  selector: 'app-store-purhcase-order-list-to-approve',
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
        <label>From Date</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fromDate" type="text" formControlName="fromDate" />
        <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
        <label>To Date</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="toDate" type="text" formControlName="toDate" />
        <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
        <button type="button" (click)="createPoRequestedAndApprovedStore()" [disabled]="submitting()">All Request</button>
        <button type="button" (click)="createApprovedStore()" [disabled]="submitting()">Approved Only</button>
        <button type="button" (click)="createNotApprovedStore()" [disabled]="submitting()">Not Approved</button>
        <label>Request No</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="requestNo" type="text" formControlName="requestNo" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to requestNo not reproduced: autocomplete -->
        <label>Distributor</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="toInstitution" type="text" formControlName="toInstitution" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autocomplete -->
        <label>Requested User</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="creator" type="text" formControlName="creator" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to creator not reproduced: autocomplete -->
        <label>Requested Department</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="department" type="text" formControlName="department" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to department not reproduced: autocomplete -->
        <label>Po Number</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="refBillNo" type="text" formControlName="refBillNo" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to refBillNo not reproduced: autocomplete -->
        <label>Requsted Value</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="total" type="text" formControlName="total" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
        <label>Approved Value</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
        <label>Max Result</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="maxResult" type="text" formControlName="maxResult" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to maxResult not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
      }
      <button type="button" routerLink="/store-reprint-order-request">store-reprint-order-request</button>
      <button type="button" routerLink="/store-reprint-po">store-reprint-po</button>
    </form>
  `,
})
export class StorePurhcaseOrderListToApproveComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    requestNo: [''],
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-purhcase-order-list-to-approve-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getMaxResult().subscribe({
      next: (value) => { this.searchController.maxResult = value; /* TODO(read): scalar_control_not_proven: searchController.maxResult */ },
      error: (error: unknown) => { console.error('searchController.maxResult', error); },
    });
  }

  protected createPoRequestedAndApprovedStore(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createPoRequestedAndApprovedStore
    // business logic not yet extracted for createPoRequestedAndApprovedStore — see eir::uir's module docs
    console.warn("createPoRequestedAndApprovedStore: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createApprovedStore(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createApprovedStore
    // business logic not yet extracted for createApprovedStore — see eir::uir's module docs
    console.warn("createApprovedStore: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createNotApprovedStore(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createNotApprovedStore
    // business logic not yet extracted for createNotApprovedStore — see eir::uir's module docs
    console.warn("createNotApprovedStore: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
