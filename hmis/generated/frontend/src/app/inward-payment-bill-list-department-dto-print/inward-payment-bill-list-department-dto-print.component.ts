import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { InwardReportControllerBhtApi } from '../api/inward-report-controller-bht.api';
import { SessionControllerApi } from '../api/session-controller.api';
import { InwardReportControllerBhtPaymentBillDtosForDepartmentView } from '../api/models';

@Component({
  selector: 'app-inward-payment-bill-list-department-dto-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <div class="ui-panel w-100">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between align-items-center">
                <div> &#160;&#160;&#160;Department Payments &amp; Cancellations - Print </div>
                <div class="d-flex gap-2"><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): html_element_not_carried:style -->
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <div class="paper">
              <div class="report-title" style="font-size: 18px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
              <div class="report-title" style="font-size: 15px;"> Department Payments &amp; Cancellations <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
              <div class="report-meta">
                <div>
                  <span class="meta-label">From Date</span>
                  <span>{{ displayValues.fromDate }}</span>
                </div>
                <div>
                  <span class="meta-label">To Date</span>
                  <span>{{ displayValues.toDate }}</span>
                </div>
                <div><span class="meta-label">BHT No</span><!-- TODO(ui_text): text_expression_not_carried --></div>
                <div><span class="meta-label">Patient Name</span><!-- TODO(ui_text): text_expression_not_carried --></div>
              </div>
              <table>
                <thead>
                  <tr>
                    <th style="width: 6mm;">No</th>
                    <th style="width: 26mm;">Bill No</th>
                    <th style="width: 20mm;">BHT</th>
                    <th>Patient</th>
                    <th style="width: 30mm;">Date</th>
                    <th style="width: 22mm;">Payment Method</th>
                    <th style="width: 24mm;">Billed By</th>
                    <th class="num" style="width: 20mm;">Total</th>
                    <th class="num" style="width: 18mm;">Discount</th>
                    <th class="num" style="width: 20mm;">Net Total</th>
                    <th style="width: 20mm;">Type</th>
                    <th style="width: 16mm;">Status</th>
                  </tr>
                </thead>
                <tbody>
                  @for (dto of inwardReportControllerBht.paymentBillDtosForDepartment; track $index) {
                    <tr>
                      <td><!-- TODO(ui_text): text_expression_not_carried --></td>
                      <td class="nowrap">{{ dto.deptId }}</td>
                      <td class="nowrap">{{ dto.bhtNo }}</td>
                      <td>{{ dto.patientName }}</td>
                      <td class="nowrap"><!-- TODO(ui_text): cell_value_type_not_proven:Date --></td>
                      <td>{{ dto.paymentMethod }}</td>
                      <td>{{ dto.createdUserName }}</td>
                      <td class="num"><!-- TODO(ui_text): cell_value_type_not_proven:BigDecimal --></td>
                      <td class="num"><!-- TODO(ui_text): cell_value_type_not_proven:BigDecimal --></td>
                      <td class="num"><!-- TODO(ui_text): cell_value_type_not_proven:BigDecimal --></td>
                      <td><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></td>
                      <td><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></td>
                    </tr>
                  }
                  @if (inwardReportControllerBht.paymentBillDtosForDepartment == null || inwardReportControllerBht.paymentBillDtosForDepartment.length === 0) {
                    <tr>
                      <td colspan="12" style="text-align: center;">No records found</td>
                    </tr>
                  }
                </tbody>
                <tfoot>
                  <tr>
                    <td colspan="9" class="num">Net Total</td>
                    <td class="num">
                      <span>{{ displayValues.paymentBillDtosForDepartmentNetTotal }}</span>
                    </td>
                    <td colspan="2"></td>
                  </tr>
                </tfoot>
              </table>
              <div class="printed-by">
                <span>Printed by: <!-- TODO(widget): output bound to sessionController.loggedUser.webUserPerson.name not emitted: endpoint_not_available --></span>
                &#160;&#160;|&#160;&#160;Printed at:
                <span>{{ displayValues.currentDate }}</span>
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/inward-payment-bill-list-department-dto" [queryParams]="conversation.carried()">inward-payment-bill-list-department-dto</button>
    </form>
  `,
})
export class InwardPaymentBillListDepartmentDtoPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; paymentBillDtosForDepartmentNetTotal: number; currentDate: string } = { fromDate: '', toDate: '', paymentBillDtosForDepartmentNetTotal: 0, currentDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected inwardReportControllerBht: { fromDate: string | null; toDate: string | null; paymentBillDtosForDepartmentNetTotal: number | null; paymentBillDtosForDepartment: InwardReportControllerBhtPaymentBillDtosForDepartmentView[] } = { fromDate: null, toDate: null, paymentBillDtosForDepartmentNetTotal: null, paymentBillDtosForDepartment: [] };

  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly inwardReportControllerBhtApi: InwardReportControllerBhtApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-reports-inward-payment-bill-list-department-dto-print-xhtml');
    this.inwardReportControllerBhtApi.getFromDate().subscribe({
      next: (value) => { this.inwardReportControllerBht.fromDate = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.fromDate', error); },
    });
    this.inwardReportControllerBhtApi.getToDate().subscribe({
      next: (value) => { this.inwardReportControllerBht.toDate = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.toDate', error); },
    });
    this.inwardReportControllerBhtApi.getPaymentBillDtosForDepartmentNetTotal().subscribe({
      next: (value) => { this.inwardReportControllerBht.paymentBillDtosForDepartmentNetTotal = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.paymentBillDtosForDepartmentNetTotal', error); },
    });
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
    this.inwardReportControllerBhtApi.getPaymentBillDtosForDepartment().subscribe({
      next: (value) => { this.inwardReportControllerBht.paymentBillDtosForDepartment = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.paymentBillDtosForDepartment', error); },
    });
  }
}
