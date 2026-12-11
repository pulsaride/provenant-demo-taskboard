import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { PharmacyRefundForItemReturnsControllerApi } from '../api/pharmacy-refund-for-item-returns-controller.api';
import { PharmacyRefundForItemReturnsControllerBillDTOsView, PharmacyRefundForItemReturnsControllerSearchKeywordView } from '../api/models';

@Component({
  selector: 'app-pharmacy-search-pre-refund-bill-for-return-cash',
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <div class="row">
          <div class="col-2">
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <label>From Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="fromDate" type="text" formControlName="fromDate" />
            <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
            <label>To Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="toDate" type="text" formControlName="toDate" />
            <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
            <label>Bill No</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="billNo" type="text" formControlName="billNo" class="w-100" />
            <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
            <label>Patient Name</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="patientName" type="text" formControlName="patientName" class="w-100" />
            <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
            <label>Total</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="total" type="text" formControlName="total" class="w-100" />
            <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
            <label>Net Total</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
            <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
            <label>Search By Status</label>
            <button type="button" (click)="fillBillsToRefundDTO()" [disabled]="submitting()">Bills to Refund</button>
            <button type="button" (click)="fillRefundedBillsDTO()" [disabled]="submitting()">Refunded Bills</button>
            <button type="button" (click)="fillAllItemReturnBillsDTO()" [disabled]="submitting()">All Bills</button>
          </div>
          <div class="col-10">
            <!-- TODO(ui_text): layout_incomplete_row -->
            <table>
              <thead>
                <tr>
                  <th style="width: 7%">Item return Bill No</th>
                  <th style="width: 10%">Item Returned At</th>
                  <th style="width: 8%">Item Returns accepted By</th>
                  <th style="width: 5%">Return Value</th>
                  <th style="width: 10%">Refunded At</th>
                  <th style="width: 8%">Refunded By</th>
                  <th style="width: 8%">Payment Method</th>
                  <th style="width: 5%">Action</th>
                </tr>
              </thead>
              <tbody>
                @for (bill of pageOf(pharmacyRefundForItemReturnsController.billDTOs, tablePage1(), tableSize1()); track $index) {
                  <tr>
                    <td>
      <!-- TODO(widget): element bound to pharmacyRefundForItemReturnsController.billDTOs not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to pharmacyRefundForItemReturnsController.billDTOs not emitted: not_modelled_in_repeat -->
                        <br>
                        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): element bound to pharmacyRefundForItemReturnsController.billDTOs not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to pharmacyRefundForItemReturnsController.billDTOs not emitted: not_modelled_in_repeat -->
                        <br>
                        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): element bound to pharmacyRefundForItemReturnsController.billDTOs not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to pharmacyRefundForItemReturnsController.billDTOs not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): element bound to pharmacyRefundForItemReturnsController.billDTOs not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): element bound to pharmacyRefundForItemReturnsController.billDTOs not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): element bound to pharmacyRefundForItemReturnsController.billDTOs not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): call bound to pharmacyRefundForItemReturnsController.toSettleReturnById not emitted: endpoint_not_available -->
                    </td>
                  </tr>
                }
              </tbody>
            </table>
            <nav class="paginator">
              <span class="report">({{ tablePage1() + 1 }} of {{ pageCount(pharmacyRefundForItemReturnsController.billDTOs, tableSize1()) }})</span>
              <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(pharmacyRefundForItemReturnsController.billDTOs, tableSize1()))"></button>
              <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(pharmacyRefundForItemReturnsController.billDTOs, tableSize1()))"></button>
              @for (n of pageNumbers(pharmacyRefundForItemReturnsController.billDTOs, tableSize1()); track n) {
                <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
              }
              <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(pharmacyRefundForItemReturnsController.billDTOs, tableSize1()))"></button>
              <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(pharmacyRefundForItemReturnsController.billDTOs, tableSize1()) - 1, pageCount(pharmacyRefundForItemReturnsController.billDTOs, tableSize1()))"></button>
              <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="15">15</option>
              </select>
            </nav>
          </div>
        </div>
      }
    </form>
  `,
})
export class PharmacySearchPreRefundBillForReturnCashComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    patientName: [''],
    total: [''],
    netTotal: [''],
  });


  protected pharmacyRefundForItemReturnsController: { fromDate: string | null; toDate: string | null; searchKeyword: PharmacyRefundForItemReturnsControllerSearchKeywordView | null; billDTOs: PharmacyRefundForItemReturnsControllerBillDTOsView[] } = { fromDate: null, toDate: null, searchKeyword: null, billDTOs: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(10);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyRefundForItemReturnsControllerApi: PharmacyRefundForItemReturnsControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method toSettleReturnById(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_search_pre_refund_bill_for_return_cash.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-search-pre-refund-bill-for-return-cash-xhtml');
    this.pharmacyRefundForItemReturnsControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyRefundForItemReturnsController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('pharmacyRefundForItemReturnsController.fromDate', error); },
    });
    this.pharmacyRefundForItemReturnsControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyRefundForItemReturnsController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('pharmacyRefundForItemReturnsController.toDate', error); },
    });
    this.pharmacyRefundForItemReturnsControllerApi.getSearchKeyword().subscribe({
      next: (value) => { this.pharmacyRefundForItemReturnsController.searchKeyword = value;  },
      error: (error: unknown) => { console.error('pharmacyRefundForItemReturnsController.searchKeyword', error); },
    });
    this.pharmacyRefundForItemReturnsControllerApi.getBillDTOs().subscribe({
      next: (value) => { this.pharmacyRefundForItemReturnsController.billDTOs = value;  },
      error: (error: unknown) => { console.error('pharmacyRefundForItemReturnsController.billDTOs', error); },
    });
  }

  protected fillBillsToRefundDTO(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: bean_not_admitted: pharmacyRefundForItemReturnsController.fillBillsToRefundDTO
    // business logic not yet extracted for fillBillsToRefundDTO — see eir::uir's module docs
    console.warn("fillBillsToRefundDTO: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillRefundedBillsDTO(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: bean_not_admitted: pharmacyRefundForItemReturnsController.fillRefundedBillsDTO
    // business logic not yet extracted for fillRefundedBillsDTO — see eir::uir's module docs
    console.warn("fillRefundedBillsDTO: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillAllItemReturnBillsDTO(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: bean_not_admitted: pharmacyRefundForItemReturnsController.fillAllItemReturnBillsDTO
    // business logic not yet extracted for fillAllItemReturnBillsDTO — see eir::uir's module docs
    console.warn("fillAllItemReturnBillsDTO: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
