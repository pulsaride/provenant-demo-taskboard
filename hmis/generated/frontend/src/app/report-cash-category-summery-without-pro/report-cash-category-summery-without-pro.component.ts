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
import { CashSummeryControllerBankingDataView, CashSummeryControllerCollections2HosView, CashSummeryControllerFinalSummeryView, CashSummeryControllerMakeNullRequest, CashSummeryControllerSummerizeTableAfterView, CashSummeryControllerSummerizeTableView } from '../api/models';

@Component({
  selector: 'app-report-cash-category-summery-without-pro',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="makeNull()" data-legacy-body>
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
              <span>{{ displayValues.name }}</span>
              <br>
              <label>Book Keeping Summary</label>
              <button type="submit" class="noPrintButton" [disabled]="submitting()">Process</button>
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(ui_text): command_text_not_carried -->
              <table class="ui-panelgrid" style="min-width: 100%;border: none;">
                <tbody>
                  <tr>
                    <td class="ui-panelgrid-cell"><label>From Date</label></td>
                    <td class="ui-panelgrid-cell">
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="fromDate" type="text" formControlName="fromDate" />
                      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
                    </td>
                    <td class="ui-panelgrid-cell"><label>To Date</label></td>
                    <td class="ui-panelgrid-cell">
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="toDate" type="text" formControlName="toDate" />
                      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
                    </td>
                  </tr>
                </tbody>
              </table>
            </span>
          </div>
          <div class="ui-panel-content"></div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cashSummeryController.dailyCash2 not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
        <table>
          <tbody>
            @for (d of cashSummeryController.summerizeTable; track $index) {
              <tr>
                <td>
      <!-- TODO(widget): element bound to cashSummeryController.summerizeTable not emitted: not_modelled_in_repeat -->
                </td>
                <td>
      <!-- TODO(widget): element bound to cashSummeryController.summerizeTable not emitted: not_modelled_in_repeat -->
                </td>
              </tr>
            }
          </tbody>
        </table>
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
        <table>
          <tbody>
            @for (sm of cashSummeryController.summerizeTableAfter; track $index) {
              <tr>
                <td>
      <!-- TODO(widget): element bound to cashSummeryController.summerizeTableAfter not emitted: not_modelled_in_repeat -->
                </td>
                <td>
                    <!-- TODO(ui_text): output_label_text_not_carried -->
                </td>
              </tr>
            }
          </tbody>
        </table>
        <table>
          <tbody>
            @for (s of cashSummeryController.finalSummery; track $index) {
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
        <div>
          <label>Bank Deposit</label>
        </div>
        <table>
          <tbody>
            @for (b of cashSummeryController.bankingData; track $index) {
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
      }
    </form>
  `,
})
export class ReportCashCategorySummeryWithoutProComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected cashSummeryController: { fromDate: string | null; toDate: string | null; opdHospitalTotal: number | null; summerizeTable: CashSummeryControllerSummerizeTableView[]; collections2Hos: CashSummeryControllerCollections2HosView[]; summerizeTableAfter: CashSummeryControllerSummerizeTableAfterView[]; finalSummery: CashSummeryControllerFinalSummeryView[]; bankingData: CashSummeryControllerBankingDataView[] } = { fromDate: null, toDate: null, opdHospitalTotal: null, summerizeTable: [], collections2Hos: [], summerizeTableAfter: [], finalSummery: [], bankingData: [] };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-institution-report-cash-category-summery-without-pro-xhtml');
    this.cashSummeryControllerApi.getFromDate().subscribe({
      next: (value) => { this.cashSummeryController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('cashSummeryController.fromDate', error); },
    });
    this.cashSummeryControllerApi.getToDate().subscribe({
      next: (value) => { this.cashSummeryController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('cashSummeryController.toDate', error); },
    });
    this.cashSummeryControllerApi.getOpdHospitalTotal().subscribe({
      next: (value) => { this.cashSummeryController.opdHospitalTotal = value;  },
      error: (error: unknown) => { console.error('cashSummeryController.opdHospitalTotal', error); },
    });
    this.cashSummeryControllerApi.getSummerizeTable().subscribe({
      next: (value) => { this.cashSummeryController.summerizeTable = value;  },
      error: (error: unknown) => { console.error('cashSummeryController.summerizeTable', error); },
    });
    this.cashSummeryControllerApi.getCollections2Hos().subscribe({
      next: (value) => { this.cashSummeryController.collections2Hos = value;  },
      error: (error: unknown) => { console.error('cashSummeryController.collections2Hos', error); },
    });
    this.cashSummeryControllerApi.getSummerizeTableAfter().subscribe({
      next: (value) => { this.cashSummeryController.summerizeTableAfter = value;  },
      error: (error: unknown) => { console.error('cashSummeryController.summerizeTableAfter', error); },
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

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as CashSummeryControllerMakeNullRequest;
    this.cashSummeryControllerApi.makeNull(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }
}
