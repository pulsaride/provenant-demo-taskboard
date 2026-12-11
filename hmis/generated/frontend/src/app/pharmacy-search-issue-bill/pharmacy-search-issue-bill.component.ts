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
import { BillSearchApi } from '../api/bill-search.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { SearchControllerDisposalIssueBillDtosView } from '../api/models';

@Component({
  selector: 'app-pharmacy-search-issue-bill',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="listPharmacyIssue()" data-legacy-body>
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
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fromDate" type="text" formControlName="fromDate" title="Select start date for search range" />
        <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="toDate" type="text" formControlName="toDate" title="Select end date for search range" />
        <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="billNo" type="text" formControlName="billNo" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete, title -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="requestNo" type="text" formControlName="requestNo" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to requestNo not reproduced: autocomplete, title -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="patientName" type="text" formControlName="patientName" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete, title -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="department" type="text" formControlName="department" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to department not reproduced: autocomplete, title -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="total" type="text" formControlName="total" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete, title -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete, title -->
        <button type="submit" [disabled]="submitting()">Search</button>
        <table>
          <thead>
            <tr>
              <th>Bill No</th>
              <th>From Department</th>
              <th>To Department</th>
              <th>Billed At</th>
              <th>Net Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (row of pageOf(searchController.disposalIssueBillDtos, tablePage1(), tableSize1()); track $index) {
              <tr>
                <td>
                    {{ row.billDeptId }}
                </td>
                <td>
                    {{ row.billDepartmentName }}
                </td>
                <td>
                    {{ row.billFromInstitutionName }}
                </td>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
                </td>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
                </td>
                <td>
                </td>
                <td>
                    <button type="button" (click)="navigateToViewBillByAtomicBillTypeByBillId(row.billId)">View</button>
                </td>
              </tr>
            }
            @if ((searchController.disposalIssueBillDtos ?? []).length === 0) {
              <tr>
                <td colspan="7">No issue bills found</td>
              </tr>
            }
          </tbody>
        </table>
        <nav class="paginator">
          <span class="report">({{ tablePage1() + 1 }} of {{ pageCount(searchController.disposalIssueBillDtos, tableSize1()) }})</span>
          <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(searchController.disposalIssueBillDtos, tableSize1()))"></button>
          <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(searchController.disposalIssueBillDtos, tableSize1()))"></button>
          @for (n of pageNumbers(searchController.disposalIssueBillDtos, tableSize1()); track n) {
            <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
          }
          <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(searchController.disposalIssueBillDtos, tableSize1()))"></button>
          <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(searchController.disposalIssueBillDtos, tableSize1()) - 1, pageCount(searchController.disposalIssueBillDtos, tableSize1()))"></button>
          <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
            <option value="20">20</option>
            <option value="30">30</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
        </nav>
      }
    </form>
  `,
})
export class PharmacySearchIssueBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    requestNo: [''],
    patientName: [''],
    department: [''],
    total: [''],
    netTotal: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null; disposalIssueBillDtos: SearchControllerDisposalIssueBillDtosView[] } = { fromDate: null, toDate: null, disposalIssueBillDtos: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(20);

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
    private readonly billSearchApi: BillSearchApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_search_issue_bill.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-search-issue-bill-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getDisposalIssueBillDtos().subscribe({
      next: (value) => { this.searchController.disposalIssueBillDtos = value;  },
      error: (error: unknown) => { console.error('searchController.disposalIssueBillDtos', error); },
    });
  }

  protected listPharmacyIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.listPharmacyIssue
    // business logic not yet extracted for listPharmacyIssue — see eir::uir's module docs
    console.warn("listPharmacyIssue: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToViewBillByAtomicBillTypeByBillId(BillId: number | null): void {
    if (BillId === null) {
      console.error('navigateToViewBillByAtomicBillTypeByBillId: a required request parameter is null');
      return;
    }
    this.billSearchApi.navigateToViewBillByAtomicBillTypeByBillId({ BillId }).subscribe({
      next: () => { this.load(); },
      error: (error: unknown) => { console.error('navigateToViewBillByAtomicBillTypeByBillId', error); },
    });
  }
}
