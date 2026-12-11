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
import { CommonReportApi } from '../api/common-report.api';
import { CommonReportCashChequeSumAfterView, CommonReportCashChequeSumView, CommonReportCreditSlipSumAfterView, CommonReportCreditSlipSumView } from '../api/models';

@Component({
  selector: 'app-store-report-cashier-summery-by-user-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="createCashierTableByUser()" data-legacy-body>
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
        <div class="ui-panel noBorder summeryBorder">
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_id_not_carried -->
            <div class="ui-panel">
              <div class="ui-panel-titlebar">
                <span class="ui-panel-title">
                  <span>{{ displayValues.name }}</span>
                  <br>
                  <span>{{ displayValues.name }}</span>
                  <label> Casheir Session Report</label>
                  <button type="submit" class="noPrintButton" [disabled]="submitting()">Process</button>
                  <!-- TODO(ui_text): command_text_not_carried -->
                </span>
              </div>
              <div class="ui-panel-content">
                <table class="noPrintButton">
                  <tbody>
                    <tr>
                      <td><label>From Date</label></td>
                      <td>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="fromDate" type="text" formControlName="fromDate" />
                        <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
                      </td>
                      <td><label>To Date</label></td>
                      <td>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="toDate" type="text" formControlName="toDate" />
                        <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
                      </td>
                      <td><label class="noPrintButton">User Name</label></td>
                      <td>
                        <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
                      </td>
                    </tr>
                  </tbody>
                </table>
                <table class="printBlock" style="min-width: 100%!important;">
                  <tbody>
                    <tr>
                      <td><label>From Date </label></td>
                      <td>
                        <span>{{ displayValues.fromDate }}</span>
                      </td>
                      <td><label>To Date</label></td>
                      <td>
                        <span>{{ displayValues.toDate }}</span>
                      </td>
                    </tr>
                    <tr>
                      <td><label>From Time </label></td>
                      <td>
                        <span>{{ displayValues.fromDate }}</span>
                      </td>
                      <td><label>To Time </label></td>
                      <td>
                        <span>{{ displayValues.toDate }}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <div>
                  Credit Summary
                </div>
                <table>
                  <tbody>
                    @for (i of commonReport.creditSlipSum; track $index) {
                      <tr>
                        <td>
      <!-- TODO(widget): element bound to commonReport.creditSlipSum not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to commonReport.creditSlipSum not emitted: not_modelled_in_repeat -->
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
                <div>
                  <label>Cash Summary</label>
                </div>
                <table>
                  <tbody>
                    @for (i of commonReport.cashChequeSum; track $index) {
                      <tr>
                        <td>
      <!-- TODO(widget): element bound to commonReport.cashChequeSum not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to commonReport.cashChequeSum not emitted: not_modelled_in_repeat -->
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cashInBills.bills not emitted: table_attributes_unsupported (columnGroup) -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cashInBillsCancel.bills not emitted: table_attributes_unsupported (columnGroup) -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cashOutBills.bills not emitted: table_attributes_unsupported (columnGroup) -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cashOutBillsCancel.bills not emitted: table_attributes_unsupported (columnGroup) -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cashAdjustmentBills.bills not emitted: table_attributes_unsupported (columnGroup) -->
                <div>
                  <label>Credit Summary After Cash Transaction</label>
                </div>
                <table>
                  <tbody>
                    @for (i of commonReport.creditSlipSumAfter; track $index) {
                      <tr>
                        <td>
      <!-- TODO(widget): element bound to commonReport.creditSlipSumAfter not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to commonReport.creditSlipSumAfter not emitted: not_modelled_in_repeat -->
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
                <div>
                  <label>Cash Summary After Cash Transaction</label>
                </div>
                <table>
                  <tbody>
                    @for (i of commonReport.cashChequeSumAfter; track $index) {
                      <tr>
                        <td>
      <!-- TODO(widget): element bound to commonReport.cashChequeSumAfter not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to commonReport.cashChequeSumAfter not emitted: not_modelled_in_repeat -->
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
                <table>
                  <tbody>
                    <tr>
                      <td><!-- TODO(ui_text): output_label_text_not_carried --></td>
                    </tr>
                    <tr>
                      <td>
                        <br>
                      </td>
                    </tr>
                    <tr>
                      <td><label>............................</label></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div style="page-break-after: always;">
              <br>
            </div>
            <div class="ui-panel">
              <div class="ui-panel-titlebar">
                <span class="ui-panel-title">
                  <span>{{ displayValues.name }}</span>
                  <br>
                  <span>{{ displayValues.name }}</span>
                  <label> Petty Cash Report</label>
                </span>
              </div>
              <div class="ui-panel-content">
                <table class="printBlock" style="min-width: 100%!important;">
                  <tbody>
                    <tr>
                      <td><label>From Date </label></td>
                      <td>
                        <span>{{ displayValues.fromDate }}</span>
                      </td>
                      <td><label>To Date</label></td>
                      <td>
                        <span>{{ displayValues.toDate }}</span>
                      </td>
                    </tr>
                    <tr>
                      <td><label>From Time </label></td>
                      <td>
                        <span>{{ displayValues.fromDate }}</span>
                      </td>
                      <td><label>To Time </label></td>
                      <td>
                        <span>{{ displayValues.toDate }}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class StoreReportCashierSummeryByUser1Component implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string } = { name: '', fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected commonReport: { fromDate: string | null; toDate: string | null; creditSlipSum: CommonReportCreditSlipSumView[]; cashChequeSum: CommonReportCashChequeSumView[]; creditSlipSumAfter: CommonReportCreditSlipSumAfterView[]; cashChequeSumAfter: CommonReportCashChequeSumAfterView[] } = { fromDate: null, toDate: null, creditSlipSum: [], cashChequeSum: [], creditSlipSumAfter: [], cashChequeSumAfter: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly commonReportApi: CommonReportApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-report-cashier-summery-by-user-1-xhtml');
    this.commonReportApi.getFromDate().subscribe({
      next: (value) => { this.commonReport.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.fromDate', error); },
    });
    this.commonReportApi.getToDate().subscribe({
      next: (value) => { this.commonReport.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.toDate', error); },
    });
    this.commonReportApi.getCreditSlipSum().subscribe({
      next: (value) => { this.commonReport.creditSlipSum = value;  },
      error: (error: unknown) => { console.error('commonReport.creditSlipSum', error); },
    });
    this.commonReportApi.getCashChequeSum().subscribe({
      next: (value) => { this.commonReport.cashChequeSum = value;  },
      error: (error: unknown) => { console.error('commonReport.cashChequeSum', error); },
    });
    this.commonReportApi.getCreditSlipSumAfter().subscribe({
      next: (value) => { this.commonReport.creditSlipSumAfter = value;  },
      error: (error: unknown) => { console.error('commonReport.creditSlipSumAfter', error); },
    });
    this.commonReportApi.getCashChequeSumAfter().subscribe({
      next: (value) => { this.commonReport.cashChequeSumAfter = value;  },
      error: (error: unknown) => { console.error('commonReport.cashChequeSumAfter', error); },
    });
  }

  protected createCashierTableByUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReport.createCashierTableByUser
    // business logic not yet extracted for createCashierTableByUser — see eir::uir's module docs
    console.warn("createCashierTableByUser: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
