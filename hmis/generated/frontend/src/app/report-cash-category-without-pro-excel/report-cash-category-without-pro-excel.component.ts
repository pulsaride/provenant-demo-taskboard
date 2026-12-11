import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { CashSummeryControllerExcel1Api } from '../api/cash-summery-controller-excel1.api';
import { CashSummeryControllerExcel1BankingDataView, CashSummeryControllerExcel1Collections2HosView, CashSummeryControllerExcel1FinalSumeryView } from '../api/models';

@Component({
  selector: 'app-report-cash-category-without-pro-excel',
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
              <!-- TODO(ui_text): command_text_not_carried -->
              <table class="noPrintButton" style="min-width: 100%;">
                <tbody>
                  <tr>
                    <td><label>From Date</label></td>
                    <td>
                      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
                    </td>
                    <td><label>To Date</label></td>
                    <td>
                      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
                    </td>
                    <td><label>Select Institution</label></td>
                    <td>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="institution" type="text" formControlName="institution" />
                      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: validation_message:requiredMessage -->
                    </td>
                  </tr>
                </tbody>
              </table>
            </span>
          </div>
          <div class="ui-panel-content"></div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cashSummeryControllerExcel1.dailyCashExcel not emitted: table_attributes_unsupported (columnGroup) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cashSummeryControllerExcel1.otherInstitution not emitted: table_attributes_unsupported (column:headerText) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cashSummeryControllerExcel1.pharmacySales not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataGrid bound to cashSummeryControllerExcel1.inwardCollection not emitted: data_component_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cashSummeryControllerExcel1.agentCollections not emitted: table_attributes_unsupported (columnGroup, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cashSummeryControllerExcel1.creditCompanyCollections not emitted: table_attributes_unsupported (columnGroup, subTable) -->
        <table>
          <tbody>
            @for (sm of cashSummeryControllerExcel1.collections2Hos; track $index) {
              <tr>
                <td>
      <!-- TODO(widget): element bound to cashSummeryControllerExcel1.collections2Hos not emitted: not_modelled_in_repeat -->
                </td>
                <td>
      <!-- TODO(widget): element bound to cashSummeryControllerExcel1.collections2Hos not emitted: not_modelled_in_repeat -->
                </td>
              </tr>
            }
          </tbody>
        </table>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cashSummeryControllerExcel1.departmentPayments not emitted: table_attributes_unsupported (columnGroup) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cashSummeryControllerExcel1.inwardProfessions not emitted: table_attributes_unsupported (columnGroup) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cashSummeryControllerExcel1.cardBill not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cashSummeryControllerExcel1.slipBill not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cashSummeryControllerExcel1.chequeBill not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
        <table>
          <tbody>
            @for (s of cashSummeryControllerExcel1.finalSumery; track $index) {
              <tr>
                <td>
      <!-- TODO(widget): element bound to cashSummeryControllerExcel1.finalSumery not emitted: not_modelled_in_repeat -->
                </td>
                <td>
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): element bound to cashSummeryControllerExcel1.finalSumery not emitted: not_modelled_in_repeat -->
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
            @for (b of cashSummeryControllerExcel1.bankingData; track $index) {
              <tr>
                <td>
      <!-- TODO(widget): element bound to cashSummeryControllerExcel1.bankingData not emitted: not_modelled_in_repeat -->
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
export class ReportCashCategoryWithoutProExcelComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    institution: ['', [Validators.required]],
  });


  protected cashSummeryControllerExcel1: { fromDate: string | null; toDate: string | null; opdHospitalTotal: number | null; pharmacyTotal: number | null; agentCollectionTot: number | null; creditCompanyTotal: number | null; collections2Hos: CashSummeryControllerExcel1Collections2HosView[]; finalSumery: CashSummeryControllerExcel1FinalSumeryView[]; bankingData: CashSummeryControllerExcel1BankingDataView[] } = { fromDate: null, toDate: null, opdHospitalTotal: null, pharmacyTotal: null, agentCollectionTot: null, creditCompanyTotal: null, collections2Hos: [], finalSumery: [], bankingData: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly cashSummeryControllerExcel1Api: CashSummeryControllerExcel1Api,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-institution-report-cash-category-without-pro-excel-xhtml');
    this.cashSummeryControllerExcel1Api.getFromDate().subscribe({
      next: (value) => { this.cashSummeryControllerExcel1.fromDate = value; /* TODO(read): scalar_control_not_proven: cashSummeryControllerExcel1.fromDate */ },
      error: (error: unknown) => { console.error('cashSummeryControllerExcel1.fromDate', error); },
    });
    this.cashSummeryControllerExcel1Api.getToDate().subscribe({
      next: (value) => { this.cashSummeryControllerExcel1.toDate = value; /* TODO(read): scalar_control_not_proven: cashSummeryControllerExcel1.toDate */ },
      error: (error: unknown) => { console.error('cashSummeryControllerExcel1.toDate', error); },
    });
    this.cashSummeryControllerExcel1Api.getOpdHospitalTotal().subscribe({
      next: (value) => { this.cashSummeryControllerExcel1.opdHospitalTotal = value;  },
      error: (error: unknown) => { console.error('cashSummeryControllerExcel1.opdHospitalTotal', error); },
    });
    this.cashSummeryControllerExcel1Api.getPharmacyTotal().subscribe({
      next: (value) => { this.cashSummeryControllerExcel1.pharmacyTotal = value;  },
      error: (error: unknown) => { console.error('cashSummeryControllerExcel1.pharmacyTotal', error); },
    });
    this.cashSummeryControllerExcel1Api.getAgentCollectionTot().subscribe({
      next: (value) => { this.cashSummeryControllerExcel1.agentCollectionTot = value;  },
      error: (error: unknown) => { console.error('cashSummeryControllerExcel1.agentCollectionTot', error); },
    });
    this.cashSummeryControllerExcel1Api.getCreditCompanyTotal().subscribe({
      next: (value) => { this.cashSummeryControllerExcel1.creditCompanyTotal = value;  },
      error: (error: unknown) => { console.error('cashSummeryControllerExcel1.creditCompanyTotal', error); },
    });
    this.cashSummeryControllerExcel1Api.getCollections2Hos().subscribe({
      next: (value) => { this.cashSummeryControllerExcel1.collections2Hos = value;  },
      error: (error: unknown) => { console.error('cashSummeryControllerExcel1.collections2Hos', error); },
    });
    this.cashSummeryControllerExcel1Api.getFinalSumery().subscribe({
      next: (value) => { this.cashSummeryControllerExcel1.finalSumery = value;  },
      error: (error: unknown) => { console.error('cashSummeryControllerExcel1.finalSumery', error); },
    });
    this.cashSummeryControllerExcel1Api.getBankingData().subscribe({
      next: (value) => { this.cashSummeryControllerExcel1.bankingData = value;  },
      error: (error: unknown) => { console.error('cashSummeryControllerExcel1.bankingData', error); },
    });
  }
}
