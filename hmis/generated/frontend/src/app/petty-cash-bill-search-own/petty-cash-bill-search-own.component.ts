import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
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
import { RequestControllerApi } from '../api/request-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-petty-cash-bill-search-own',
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
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between align-items-center" style="min-height: 40px;">
                <div class="d-flex align-items-center gap-2"><label class="mx-2">Petty Cash Bill Search</label></div>
                <div class="d-flex align-items-center gap-5">
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <!-- TODO(widget): p:badge bound to pendingPettyCashApprovalCount not emitted: widget_not_proven -->
                  <button type="button" (click)="navigateToPendingPettyCashRequests()" [disabled]="submitting()">Pending Approvals</button>
                  <!-- TODO(ui_text): command_text_not_carried -->
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-2">
                <label>From Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
                <label>To Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
                <button type="button" (click)="createPettyTable()" [disabled]="submitting()">Search </button>
                <label>Bill No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                <label>Invoice Number</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="number" type="text" formControlName="number" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to number not reproduced: autocomplete -->
                <label>Paid To (Staff)</label>
                <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <label>Paid To (Person)</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="personName" type="text" formControlName="personName" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to personName not reproduced: autocomplete -->
                <label>Value</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
              </div>
              <div class="col-md-10">
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: table_attributes_unsupported (column:class) -->
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/pay-index">pay-index</button>
    </form>
  `,
})
export class PettyCashBillSearchOwnComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    number: [''],
    personName: [''],
    netTotal: [''],
  });


  protected requestController: { pendingPettyCashApprovalCount: number | null } = { pendingPettyCashApprovalCount: null };

  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly requestControllerApi: RequestControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigatePettyCashReprint(path): argument binding unproven, no call emitted (source: src/main/webapp/petty_cash_bill_search_own.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-petty-cash-bill-search-own-xhtml');
    this.requestControllerApi.getPendingPettyCashApprovalCount().subscribe({
      next: (value) => { this.requestController.pendingPettyCashApprovalCount = value;  },
      error: (error: unknown) => { console.error('requestController.pendingPettyCashApprovalCount', error); },
    });
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected navigateToPendingPettyCashRequests(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.requestControllerApi.navigateToPendingPettyCashRequests().subscribe({
      next: () => {
        void this.router.navigateByUrl('/view-request');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPendingPettyCashRequests', error);
        this.submitting.set(false);
      },
    });
  }

  protected createPettyTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: searchController.createPettyTable
    // business logic not yet extracted for createPettyTable — see eir::uir's module docs
    console.warn("createPettyTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
