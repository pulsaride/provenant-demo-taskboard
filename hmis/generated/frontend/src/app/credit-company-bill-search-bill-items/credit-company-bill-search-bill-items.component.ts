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
  selector: 'app-credit-company-bill-search-bill-items',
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
              <label>CREDIT COMPANY PAYMENT BILL ITEM SEARCH </label>
              <!-- TODO(ui_text): layout_incomplete_row -->
              <label>From Date</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="fromDate" type="text" formControlName="fromDate" />
              <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
              <label>To Date</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="toDate" type="text" formControlName="toDate" />
              <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
              <button type="button" (click)="createCreditTableBillItemAll()" [disabled]="submitting()">Search All</button>
              <button type="button" (click)="createCreditTableBillItemOpd()" [disabled]="submitting()">Search OPD</button>
              <button type="button" (click)="createCreditTableBillItemBht()" [disabled]="submitting()">Search BHT</button>
              <table>
                <tbody>
                  <tr>
                    <td><label>Bill No</label></td>
                    <td><label>OPD Bill No</label></td>
                    <td><label>Bht No</label></td>
                    <td><label>Credit Company</label></td>
                    <td><label>Value</label></td>
                    <td><label>Bank</label></td>
                    <td><label>Check No</label></td>
                  </tr>
                  <tr>
                    <td>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="billNo" type="text" formControlName="billNo" />
                      <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                    </td>
                    <td>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="refBillNo" type="text" formControlName="refBillNo" />
                      <!-- TODO(widget-attributes): attributes bound to refBillNo not reproduced: autocomplete -->
                    </td>
                    <td>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="bhtNo" type="text" formControlName="bhtNo" />
                      <!-- TODO(widget-attributes): attributes bound to bhtNo not reproduced: autocomplete -->
                    </td>
                    <td>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="fromInstitution" type="text" formControlName="fromInstitution" />
                      <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: autocomplete -->
                    </td>
                    <td>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="netTotal" type="text" formControlName="netTotal" />
                      <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                    </td>
                    <td>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="bank" type="text" formControlName="bank" />
                      <!-- TODO(widget-attributes): attributes bound to bank not reproduced: autocomplete -->
                    </td>
                    <td>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="number" type="text" formControlName="number" />
                      <!-- TODO(widget-attributes): attributes bound to number not reproduced: autocomplete -->
                    </td>
                  </tr>
                </tbody>
              </table>
            </span>
          </div>
          <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to searchController.billItems not emitted: endpoint_not_available -->
          </div>
        </div>
      }
      <button type="button" routerLink="/credit-company-bill-reprint">credit-company-bill-reprint</button>
    </form>
  `,
})
export class CreditCompanyBillSearchBillItemsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    refBillNo: [''],
    bhtNo: [''],
    fromInstitution: [''],
    netTotal: [''],
    bank: [''],
    number: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-credit-credit-company-bill-search-bill-items-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected createCreditTableBillItemAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createCreditTableBillItemAll
    // business logic not yet extracted for createCreditTableBillItemAll — see eir::uir's module docs
    console.warn("createCreditTableBillItemAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createCreditTableBillItemOpd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createCreditTableBillItemOpd
    // business logic not yet extracted for createCreditTableBillItemOpd — see eir::uir's module docs
    console.warn("createCreditTableBillItemOpd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createCreditTableBillItemBht(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createCreditTableBillItemBht
    // business logic not yet extracted for createCreditTableBillItemBht — see eir::uir's module docs
    console.warn("createCreditTableBillItemBht: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
