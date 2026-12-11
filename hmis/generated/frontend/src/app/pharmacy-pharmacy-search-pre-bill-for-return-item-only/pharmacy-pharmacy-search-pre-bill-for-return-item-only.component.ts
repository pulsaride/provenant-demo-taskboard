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
import { RequestControllerApi } from '../api/request-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { SearchControllerPreBillSearchDtosView } from '../api/models';

@Component({
  selector: 'app-pharmacy-pharmacy-search-pre-bill-for-return-item-only',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="listBillsToReturnItemsAndPayments()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Search Bill for Return Item</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-2">
                <label>From Date*</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
                <label>To Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
                <button type="submit" [disabled]="submitting()">Search</button>
                <label>Bill No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                <label>Net Total</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
              </div>
              <div class="col-md-10">
                <table>
                  <thead>
                    <tr>
                      <th style="width: 100px">Pre Bill No</th>
                      <th style="width: 150px">Billed At</th>
                      <th style="width: 100px">Billed By</th>
                      <th style="width: 100px">Net Value</th>
                      <th style="width: 200px">Action</th>
                      <th style="width: 300px">Return Bills</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (bill of pageOf(searchController.preBillSearchDtos, tablePage1(), tableSize1()); track $index) {
                      <tr>
                        <td>
      <!-- TODO(widget): element bound to searchController.preBillSearchDtos not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to searchController.preBillSearchDtos not emitted: not_modelled_in_repeat -->
                            <br>
                            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): element bound to searchController.preBillSearchDtos not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to searchController.preBillSearchDtos not emitted: not_modelled_in_repeat -->
                            <br>
                            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): element bound to searchController.preBillSearchDtos not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to searchController.preBillSearchDtos not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
                            <!-- TODO(ui_text): tooltip_attribute_noted:hideDelay -->
                            <!-- TODO(ui_text): tooltip_attribute_noted:showDelay -->
                            <span title="View Bill">
                              <button type="button" (click)="navigateToViewBillByAtomicBillTypeByBillId(bill.referenceBillId)">navigateToViewBillByAtomicBillTypeByBillId</button>
                              <!-- TODO(ui_text): command_text_not_extracted -->
                            </span>
      <!-- TODO(widget): p:command bound to navigateToReturnRetailSaleItemsOnly not emitted: row_command_not_carried:property_action_listener -->
                            <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
                            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:rendered -->
                        </td>
                        <td>
                            <!-- TODO(ui_text): table_source_not_modelled -->
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
                <nav class="paginator">
                  <span class="report">({{ tablePage1() + 1 }} of {{ pageCount(searchController.preBillSearchDtos, tableSize1()) }})</span>
                  <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(searchController.preBillSearchDtos, tableSize1()))"></button>
                  <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(searchController.preBillSearchDtos, tableSize1()))"></button>
                  @for (n of pageNumbers(searchController.preBillSearchDtos, tableSize1()); track n) {
                    <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
                  }
                  <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(searchController.preBillSearchDtos, tableSize1()))"></button>
                  <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(searchController.preBillSearchDtos, tableSize1()) - 1, pageCount(searchController.preBillSearchDtos, tableSize1()))"></button>
                  <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="15">15</option>
                  </select>
                </nav>
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:commandButton class=mx-2 event=action onclick=PF(&#39;reqApprovalDlg#&#123;bill.id&#125;&#39;).show();) bound to offset:7687: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-2 event=action onclick=PF(&#39;reqApprovalDlg#&#123;bill.id&#125;&#39;).show();) bound to offset:7687: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;reqApprovalDlg#&#123;bill.id&#125;&#39;).hide();) bound to offset:9966: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;reqApprovalDlg#&#123;bill.id&#125;&#39;).hide();) bound to offset:9966: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyPharmacySearchPreBillForReturnItemOnlyComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    netTotal: [''],
  });


  protected requestController: { comment: string | null } = { comment: null };

  protected searchController: { fromDate: string | null; toDate: string | null; preBillSearchDtos: SearchControllerPreBillSearchDtosView[] } = { fromDate: null, toDate: null, preBillSearchDtos: [] };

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
    private readonly billSearchApi: BillSearchApi,
    private readonly requestControllerApi: RequestControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_reprint_bill_return_pre?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_search_pre_bill_for_return_item_only.xhtml@14394)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_search_pre_bill_for_return_item_only.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-search-pre-bill-for-return-item-only-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.requestControllerApi.getComment().subscribe({
      next: (value) => { this.requestController.comment = value; /* TODO(read): scalar_control_not_proven: requestController.comment */ },
      error: (error: unknown) => { console.error('requestController.comment', error); },
    });
    this.searchControllerApi.getPreBillSearchDtos().subscribe({
      next: (value) => { this.searchController.preBillSearchDtos = value;  },
      error: (error: unknown) => { console.error('searchController.preBillSearchDtos', error); },
    });
  }

  protected listBillsToReturnItemsAndPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.listBillsToReturnItemsAndPayments
    // business logic not yet extracted for listBillsToReturnItemsAndPayments — see eir::uir's module docs
    console.warn("listBillsToReturnItemsAndPayments: business logic not yet extracted — see eir::uir's module docs");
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
