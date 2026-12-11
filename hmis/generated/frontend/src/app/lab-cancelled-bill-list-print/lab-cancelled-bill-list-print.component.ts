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
import { LaborataryReportControllerApi } from '../api/laboratary-report-controller.api';
import { LaborataryReportControllerCancelledLabBillsView } from '../api/models';

@Component({
  selector: 'app-lab-cancelled-bill-list-print',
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
              <div class="d-flex justify-content-between">
                List of Cancelled Lab Bills - Print
                <div class="d-flex gap-2"><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): html_element_not_carried:style -->
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <div class="paper">
              <div class="header">
                <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 22px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
                <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 18px;"> List of Cancelled Lab Bills </div>
                <div class="d-flex justify-content-center mt-2" style=" font-size: 12px;">
                  <div class="d-flex gap-3">
                    From Date
                    <span>{{ displayValues.fromDate }}</span>
                  </div>
                  <div class="d-flex gap-3">
                    To Date
                    <span>{{ displayValues.toDate }}</span>
                  </div>
                  <div></div>
                </div>
                <div class="d-flex justify-content-center mt-1 gap-3" style="font-size: 12px;"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to laborataryReportController.institution.name not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to laborataryReportController.site.name not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to laborataryReportController.department.name not emitted: endpoint_not_available --> </div>
                <div class="d-flex justify-content-center mt-1" style="font-size: 12px;"> Bill Sources:  <!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --></div>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <span>{{ displayValues.cancelledLabBillsProcessedBy }}</span>
                <span>{{ displayValues.cancelledLabBillsProcessedAt }}</span>
              </div>
              <div>
                <table>
                  <thead>
                    <tr>
                      <th style="width: 10mm; font-weight: 700;"> No </th>
                      <th style="width: 14mm; font-weight: 700;"> Type </th>
                      <th style="width: 28mm; font-weight: 700;"> Original Bill No </th>
                      <th style="width: 28mm; font-weight: 700;"> Cancel Bill No </th>
                      <th style="width: 32mm; font-weight: 700;"> Bill At </th>
                      <th style="width: 32mm; font-weight: 700;"> Cancel At </th>
                      <th style="width: 40mm; font-weight: 700;"> Cancel By </th>
                      <th style="font-weight: 700;"> Reason for Cancel </th>
                      <th style="width: 22mm; font-weight: 700;"> Payment Method </th>
                      <th style="width: 24mm; font-weight: 700; text-align: right;"> Amount </th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (row of laborataryReportController.cancelledLabBills; track $index) {
                      <tr>
                        <td style="width: 10mm;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                        <td style="width: 14mm;"> {{ row.billTypeLabel }} </td>
                        <td style="width: 28mm;"> {{ row.originalBillNumber }} </td>
                        <td style="width: 28mm;"> {{ row.cancelBillNumber }} </td>
                        <td style="width: 32mm;"><!-- TODO(ui_text): cell_value_type_not_proven:Date --></td>
                        <td style="width: 32mm;"><!-- TODO(ui_text): cell_value_type_not_proven:Date --></td>
                        <td style="width: 40mm;"> {{ row.cancelledByDisplay }} </td>
                        <td> {{ row.reasonForCancel }} </td>
                        <td style="width: 22mm;"><!-- TODO(ui_text): cell_value_type_not_proven:PaymentMethod --></td>
                        <td style="width: 24mm; text-align: right;"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                      </tr>
                    }
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colspan="9" style="text-align: right;"> Total Amount:  </td>
                      <td style="width: 24mm; text-align: right;">
                        <span>{{ displayValues.cancelledLabBillsTotalAmount }}</span>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/lab-cancelled-bill-list" [queryParams]="conversation.carried()">lab-cancelled-bill-list</button>
    </form>
  `,
})
export class LabCancelledBillListPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; cancelledLabBillsProcessedBy: string; cancelledLabBillsProcessedAt: string; cancelledLabBillsTotalAmount: number } = { fromDate: '', toDate: '', cancelledLabBillsProcessedBy: '', cancelledLabBillsProcessedAt: '', cancelledLabBillsTotalAmount: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected laborataryReportController: { fromDate: string | null; toDate: string | null; cancelledLabBillsProcessedBy: string | null; cancelledLabBillsProcessedAt: string | null; cancelledLabBillsTotalAmount: number | null; cancelledLabBills: LaborataryReportControllerCancelledLabBillsView[] } = { fromDate: null, toDate: null, cancelledLabBillsProcessedBy: null, cancelledLabBillsProcessedAt: null, cancelledLabBillsTotalAmount: null, cancelledLabBills: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly laborataryReportControllerApi: LaborataryReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-lab-lab-cancelled-bill-list-print-xhtml');
    this.laborataryReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.laborataryReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.fromDate', error); },
    });
    this.laborataryReportControllerApi.getToDate().subscribe({
      next: (value) => { this.laborataryReportController.toDate = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.toDate', error); },
    });
    this.laborataryReportControllerApi.getCancelledLabBillsProcessedBy().subscribe({
      next: (value) => { this.laborataryReportController.cancelledLabBillsProcessedBy = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.cancelledLabBillsProcessedBy', error); },
    });
    this.laborataryReportControllerApi.getCancelledLabBillsProcessedAt().subscribe({
      next: (value) => { this.laborataryReportController.cancelledLabBillsProcessedAt = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.cancelledLabBillsProcessedAt', error); },
    });
    this.laborataryReportControllerApi.getCancelledLabBillsTotalAmount().subscribe({
      next: (value) => { this.laborataryReportController.cancelledLabBillsTotalAmount = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.cancelledLabBillsTotalAmount', error); },
    });
    this.laborataryReportControllerApi.getCancelledLabBills().subscribe({
      next: (value) => { this.laborataryReportController.cancelledLabBills = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.cancelledLabBills', error); },
    });
  }
}
