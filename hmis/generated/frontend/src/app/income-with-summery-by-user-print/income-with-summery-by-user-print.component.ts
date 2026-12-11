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
import { ChannelReportControllerApi } from '../api/channel-report-controller.api';

@Component({
  selector: 'app-income-with-summery-by-user-print',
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
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="paper">
          <div class="header">
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 22px;margin-bottom: 5px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 400; font-size: 20px;margin-bottom: 5px;"> Channel Income Daily Summary Report </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 600; font-size: 15px;margin-bottom: 5px;">
              From Date -
              <span>{{ displayValues.fromDate }}</span>
              To Date -
              <span>{{ displayValues.toDate }}</span>
            </div>
          </div>
          <div>
            <div>
      <!-- TODO(widget): p:dataTable bound to channelReportController.wrapperDto.incomeDtos not emitted: table_attributes_unsupported (expandedRow) -->
            </div>
            <hr>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to channelReportController.wrapperDto.summeryDtos not emitted: table_attributes_unsupported (columns, expandedRow) -->
            <label>Channeling Income Summery Report</label>
            <label>From : </label>
            <span>{{ displayValues.fromDate }}</span>
            <label>  To :</label>
            <span>{{ displayValues.toDate }}</span>
            <label>  Processed By :</label>
            <span>{{ displayValues.processedBy }}</span>
            <label>  Processed At :</label>
            <span>{{ displayValues.processDate }}</span>
      <!-- TODO(widget): ui:repeat bound to channelReportController.wrapperDto.collections not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to channelReportController.wrapperDto.grandCollectionTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to channelReportController.wrapperDto.totalValidAppoinments not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to channelReportController.wrapperDto.allCancelAppoinments not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to channelReportController.wrapperDto.allRefundAppoinments not emitted: endpoint_not_available -->
          </div>
        </div>
      }
      <button type="button" routerLink="/income-with-summery-by-user" [queryParams]="conversation.carried()">income-with-summery-by-user</button>
    </form>
  `,
})
export class IncomeWithSummeryByUserPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; processedBy: string; processDate: string } = { fromDate: '', toDate: '', processedBy: '', processDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected channelReportController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly channelReportControllerApi: ChannelReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-income-with-summery-by-user-print-xhtml');
    this.channelReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('channelReportController.fromDate', error); },
    });
    this.channelReportControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportController.toDate = value;  },
      error: (error: unknown) => { console.error('channelReportController.toDate', error); },
    });
  }
}
