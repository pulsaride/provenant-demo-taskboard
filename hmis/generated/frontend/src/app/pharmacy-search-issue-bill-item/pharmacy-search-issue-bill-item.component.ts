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
import { SearchControllerDisposalIssueBillItemDtosView } from '../api/models';

@Component({
  selector: 'app-pharmacy-search-issue-bill-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="createPharmacyIssueBillItemTable()" data-legacy-body>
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
        <label class="mt-3">Bill No</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="billNo" type="text" formControlName="billNo" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
        <label>Item Name</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="itemName" type="text" formControlName="itemName" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
        <label>Item Value</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="total" type="text" formControlName="total" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
        <label>Department</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="patientName" type="text" formControlName="patientName" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
        <label>Item Code</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="code" type="text" formControlName="code" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
        <button type="submit" [disabled]="submitting()">Search</button>
        <table>
          <thead>
            <tr>
              <th style="width: 2%">No</th>
              <th style="width: 10em">Bill No</th>
              <th style="width: 20em">Item Name</th>
              <th style="width: 15em">Billed At</th>
              <th style="width: 10em">Qty</th>
              <th style="width: 15em">Item Value</th>
              <th style="width: 10em">To Department</th>
            </tr>
          </thead>
          <tbody>
            @for (row of pageOf(searchController.disposalIssueBillItemDtos, tablePage1(), tableSize1()); track $index) {
              <tr>
                <td>
                </td>
                <td>
      <!-- TODO(widget): p:commandLink bound to billDeptId not emitted: widget_not_proven -->
      <!-- TODO(widget): f:setPropertyActionListener bound to billId not emitted: widget_not_proven -->
                </td>
                <td>
      <!-- TODO(widget): element bound to searchController.disposalIssueBillItemDtos not emitted: not_modelled_in_repeat -->
      <!-- TODO(widget): element bound to searchController.disposalIssueBillItemDtos not emitted: not_modelled_in_repeat -->
                </td>
                <td>
      <!-- TODO(widget): element bound to searchController.disposalIssueBillItemDtos not emitted: not_modelled_in_repeat -->
                </td>
                <td>
      <!-- TODO(widget): element bound to searchController.disposalIssueBillItemDtos not emitted: not_modelled_in_repeat -->
                </td>
                <td>
      <!-- TODO(widget): element bound to searchController.disposalIssueBillItemDtos not emitted: not_modelled_in_repeat -->
                </td>
                <td>
      <!-- TODO(widget): element bound to searchController.disposalIssueBillItemDtos not emitted: not_modelled_in_repeat -->
                </td>
              </tr>
            }
          </tbody>
        </table>
        <nav class="paginator">
          <span class="report">({{ tablePage1() + 1 }} of {{ pageCount(searchController.disposalIssueBillItemDtos, tableSize1()) }})</span>
          <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(searchController.disposalIssueBillItemDtos, tableSize1()))"></button>
          <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(searchController.disposalIssueBillItemDtos, tableSize1()))"></button>
          @for (n of pageNumbers(searchController.disposalIssueBillItemDtos, tableSize1()); track n) {
            <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
          }
          <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(searchController.disposalIssueBillItemDtos, tableSize1()))"></button>
          <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(searchController.disposalIssueBillItemDtos, tableSize1()) - 1, pageCount(searchController.disposalIssueBillItemDtos, tableSize1()))"></button>
          <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
            <option value="20">20</option>
            <option value="30">30</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
        </nav>
      }
      <button type="button" routerLink="/pharmacy-reprint-bill-unit-issue">pharmacy-reprint-bill-unit-issue</button>
    </form>
  `,
})
export class PharmacySearchIssueBillItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    itemName: [''],
    total: [''],
    patientName: [''],
    code: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null; disposalIssueBillItemDtos: SearchControllerDisposalIssueBillItemDtosView[] } = { fromDate: null, toDate: null, disposalIssueBillItemDtos: [] };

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
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-search-issue-bill-item-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getDisposalIssueBillItemDtos().subscribe({
      next: (value) => { this.searchController.disposalIssueBillItemDtos = value;  },
      error: (error: unknown) => { console.error('searchController.disposalIssueBillItemDtos', error); },
    });
  }

  protected createPharmacyIssueBillItemTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createPharmacyIssueBillItemTable
    // business logic not yet extracted for createPharmacyIssueBillItemTable — see eir::uir's module docs
    console.warn("createPharmacyIssueBillItemTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
