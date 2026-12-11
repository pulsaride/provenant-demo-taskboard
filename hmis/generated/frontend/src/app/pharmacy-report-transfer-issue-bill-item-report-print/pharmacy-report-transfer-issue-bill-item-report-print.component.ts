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
import { ReportsTransferApi } from '../api/reports-transfer.api';
import { ReportsTransferTransferIssueBillItemDtosView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-transfer-issue-bill-item-report-print',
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="paper">
          <div class="header">
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 22px;margin-bottom: 5px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 400; font-size: 20px;margin-bottom: 5px;"> Transfer Issue By Bill Item </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 600; font-size: 15px;margin-bottom: 5px;"> From -  <!-- TODO(widget): output bound to reportsTransfer.fromDepartment.name not emitted: endpoint_not_available -->  To -  <!-- TODO(widget): output bound to reportsTransfer.toDepartment.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 600; font-size: 15px;margin-bottom: 5px;">
              From Date -
              <span>{{ displayValues.fromDate }}</span>
              To Date -
              <span>{{ displayValues.toDate }}</span>
            </div>
          </div>
          <div>
            <table>
              <thead>
                <tr>
                  <th style="width: 15mm; font-weight: 700;"> Bill No </th>
                  <th style="width: 25mm;font-weight: 700;"> Date </th>
                  <th style="width: 67mm; font-weight: 700; text-align: left;"> Item Descreption </th>
                  <th style="width: 17mm; font-weight: 700; text-align: left;"> Code </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Quantity </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Cost Rate </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Cost Value </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Retail Rate </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Retail Value </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Purchase Rate </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Purchase Value </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Transfer Rate </th>
                  <th style="width: 17mm; font-weight: 700; text-align: right;"> Transfer Value </th>
                </tr>
              </thead>
              <tbody>
                @for (i of reportsTransfer.transferIssueBillItemDtos; track $index) {
                  <!-- TODO(ui_text): static_attribute_not_carried:class -->
                  <td style="width: 8mm;"> {{ i.deptId }} </td>
                  <td style="width: 25mm; text-align: left;"><!-- TODO(ui_text): cell_value_type_not_proven:Date --></td>
                  <td style="width: 67mm; text-align: left;"> {{ i.itemName }} </td>
                  <td style="width: 17mm; text-align: left;"> {{ i.itemCode }} </td>
                  <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                }
              </tbody>
              <tfoot>
                <tr>
                  <td style="width: 8mm;"></td>
                  <td style="width: 25mm; text-align: left;"></td>
                  <td style="width: 67mm; text-align: left;"></td>
                  <td style="width: 17mm; text-align: left;"></td>
                  <td style="width: 17mm; text-align: left;"></td>
                  <td style="width: 17mm; text-align: left;"></td>
                  <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  <td style="width: 17mm; text-align: left;"></td>
                  <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  <td style="width: 17mm; text-align: left;"></td>
                  <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  <td style="width: 17mm; text-align: left;"></td>
                  <td style="width: 17mm; text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/pharmacy-report-transfer-issue-bill-item" [queryParams]="conversation.carried()">pharmacy-report-transfer-issue-bill-item</button>
    </form>
  `,
})
export class PharmacyReportTransferIssueBillItemReportPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportsTransfer: { fromDate: string | null; toDate: string | null; transferIssueBillItemDtos: ReportsTransferTransferIssueBillItemDtosView[] } = { fromDate: null, toDate: null, transferIssueBillItemDtos: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly reportsTransferApi: ReportsTransferApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-reports-disbursement-reports-pharmacy-report-transfer-issue-bill-item-report-print-xhtml');
    this.reportsTransferApi.getFromDate().subscribe({
      next: (value) => { this.reportsTransfer.fromDate = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.fromDate', error); },
    });
    this.reportsTransferApi.getToDate().subscribe({
      next: (value) => { this.reportsTransfer.toDate = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.toDate', error); },
    });
    this.reportsTransferApi.getTransferIssueBillItemDtos().subscribe({
      next: (value) => { this.reportsTransfer.transferIssueBillItemDtos = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.transferIssueBillItemDtos', error); },
    });
  }
}
