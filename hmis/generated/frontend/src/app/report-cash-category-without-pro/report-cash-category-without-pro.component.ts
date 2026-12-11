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
import { ConversationContext } from '../api/conversation';
import { CashSummeryControllerApi } from '../api/cash-summery-controller.api';
import { CashSummeryControllerBankingDataView, CashSummeryControllerCollections2HosView, CashSummeryControllerFinalSummeryView } from '../api/models';

@Component({
  selector: 'app-report-cash-category-without-pro',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(ui_text): command_text_not_carried -->
              <table class="ui-panelgrid noPrintButton" style="min-width: 100%;">
                <tbody>
                  <tr>
                    <td class="ui-panelgrid-cell"><label>From Date</label></td>
                    <td class="ui-panelgrid-cell">
                      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
                    </td>
                    <td class="ui-panelgrid-cell"><label>To Date</label></td>
                    <td class="ui-panelgrid-cell">
                      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
                    </td>
                  </tr>
                </tbody>
              </table>
              <table class="printBlock" style="min-width: 100%;">
                <tbody>
                  <tr>
                    <td>
                      <span>{{ displayValues.name }}</span>
                    </td>
                    <td></td>
                  </tr>
                  <tr>
                    <td><label>Book Keeping Summary</label></td>
                    <td></td>
                  </tr>
                  <tr>
                    <td></td>
                    <td></td>
                  </tr>
                  <tr>
                    <td>
                      <label>From : </label>
                      <span>{{ displayValues.fromDate }}</span>
                    </td>
                    <td>
                      <label>To : </label>
                      <span>{{ displayValues.toDate }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </span>
          </div>
          <div class="ui-panel-content"></div>
        </div>
      <!-- TODO(widget): p:dataTable bound to cashSummeryController.dailyCash2 not emitted: table_attributes_unsupported (columnGroup, subTable) -->
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(ui_text): component_library_not_modelled -->
        <table>
          <tbody>
            @for (sm of cashSummeryController.collections2Hos; track $index) {
              <tr>
                <td>
      <!-- TODO(widget): element bound to cashSummeryController.collections2Hos not emitted: not_modelled_in_repeat -->
                </td>
                <td>
      <!-- TODO(widget): element bound to cashSummeryController.collections2Hos not emitted: not_modelled_in_repeat -->
                </td>
              </tr>
            }
          </tbody>
        </table>
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(ui_text): component_library_not_modelled -->
        <table>
          <tbody>
            @for (s of pageOf(cashSummeryController.finalSummery, tablePage1(), tableSize1()); track $index) {
              <tr>
                <td>
      <!-- TODO(widget): element bound to cashSummeryController.finalSummery not emitted: not_modelled_in_repeat -->
                </td>
                <td>
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): element bound to cashSummeryController.finalSummery not emitted: not_modelled_in_repeat -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                </td>
              </tr>
            }
          </tbody>
        </table>
        <nav class="paginator">
          <span class="report">({{ tablePage1() + 1 }} of {{ pageCount(cashSummeryController.finalSummery, tableSize1()) }})</span>
          <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(cashSummeryController.finalSummery, tableSize1()))"></button>
          <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(cashSummeryController.finalSummery, tableSize1()))"></button>
          @for (n of pageNumbers(cashSummeryController.finalSummery, tableSize1()); track n) {
            <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
          }
          <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(cashSummeryController.finalSummery, tableSize1()))"></button>
          <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(cashSummeryController.finalSummery, tableSize1()) - 1, pageCount(cashSummeryController.finalSummery, tableSize1()))"></button>
          <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="15">15</option>
            <option value="20">20</option>
          </select>
        </nav>
        <div>
          <label>Bank Deposit</label>
        </div>
        <table>
          <tbody>
            @for (b of pageOf(cashSummeryController.bankingData, tablePage2(), tableSize2()); track $index) {
              <tr>
                <td>
      <!-- TODO(widget): element bound to cashSummeryController.bankingData not emitted: not_modelled_in_repeat -->
                </td>
                <td>
                    <label>.......................</label>
                </td>
              </tr>
            }
          </tbody>
        </table>
        <nav class="paginator">
          <span class="report">({{ tablePage2() + 1 }} of {{ pageCount(cashSummeryController.bankingData, tableSize2()) }})</span>
          <button type="button" aria-label="first" (click)="goToPage(tablePage2, 0, pageCount(cashSummeryController.bankingData, tableSize2()))"></button>
          <button type="button" aria-label="previous" (click)="goToPage(tablePage2, tablePage2() - 1, pageCount(cashSummeryController.bankingData, tableSize2()))"></button>
          @for (n of pageNumbers(cashSummeryController.bankingData, tableSize2()); track n) {
            <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage2.set(n - 1)" (keydown.enter)="tablePage2.set(n - 1)">{{ n }}</span>
          }
          <button type="button" aria-label="next" (click)="goToPage(tablePage2, tablePage2() + 1, pageCount(cashSummeryController.bankingData, tableSize2()))"></button>
          <button type="button" aria-label="last" (click)="goToPage(tablePage2, pageCount(cashSummeryController.bankingData, tableSize2()) - 1, pageCount(cashSummeryController.bankingData, tableSize2()))"></button>
          <select (change)="tableSize2.set(+$any($event.target).value); tablePage2.set(0)">
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="15">15</option>
            <option value="20">20</option>
          </select>
        </nav>
      }
    </form>
  `,
})
export class ReportCashCategoryWithoutProComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string } = { name: '', fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected cashSummeryController: { fromDate: string | null; toDate: string | null; opdHospitalTotal: number | null; collections2Hos: CashSummeryControllerCollections2HosView[]; finalSummery: CashSummeryControllerFinalSummeryView[]; bankingData: CashSummeryControllerBankingDataView[] } = { fromDate: null, toDate: null, opdHospitalTotal: null, collections2Hos: [], finalSummery: [], bankingData: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(0);
  protected readonly tablePage2 = signal(0);
  protected readonly tableSize2 = signal(0);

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
    protected readonly conversation: ConversationContext,
    private readonly cashSummeryControllerApi: CashSummeryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-institution-report-cash-category-without-pro-xhtml');
    this.cashSummeryControllerApi.getFromDate().subscribe({
      next: (value) => { this.cashSummeryController.fromDate = value; /* TODO(read): scalar_control_not_proven: cashSummeryController.fromDate */ },
      error: (error: unknown) => { console.error('cashSummeryController.fromDate', error); },
    });
    this.cashSummeryControllerApi.getToDate().subscribe({
      next: (value) => { this.cashSummeryController.toDate = value; /* TODO(read): scalar_control_not_proven: cashSummeryController.toDate */ },
      error: (error: unknown) => { console.error('cashSummeryController.toDate', error); },
    });
    this.cashSummeryControllerApi.getOpdHospitalTotal().subscribe({
      next: (value) => { this.cashSummeryController.opdHospitalTotal = value;  },
      error: (error: unknown) => { console.error('cashSummeryController.opdHospitalTotal', error); },
    });
    this.cashSummeryControllerApi.getCollections2Hos().subscribe({
      next: (value) => { this.cashSummeryController.collections2Hos = value;  },
      error: (error: unknown) => { console.error('cashSummeryController.collections2Hos', error); },
    });
    this.cashSummeryControllerApi.getFinalSummery().subscribe({
      next: (value) => { this.cashSummeryController.finalSummery = value;  },
      error: (error: unknown) => { console.error('cashSummeryController.finalSummery', error); },
    });
    this.cashSummeryControllerApi.getBankingData().subscribe({
      next: (value) => { this.cashSummeryController.bankingData = value;  },
      error: (error: unknown) => { console.error('cashSummeryController.bankingData', error); },
    });
  }
}
