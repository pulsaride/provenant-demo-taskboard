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
import { ReportControllerApi } from '../api/report-controller.api';
import { ReportControllerDurationServiceReportRowsView } from '../api/models';

@Component({
  selector: 'app-duration-service-report-view',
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
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 22px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 18px;"> Duration Service Report <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
            <div class="d-flex justify-content-center mt-2" style="font-size:12px; flex-wrap:wrap; gap:16px;">
              <div class="d-flex gap-2">
                Discharge From
                <span>{{ displayValues.fromDate }}</span>
              </div>
              <div class="d-flex gap-2">
                Discharge To
                <span>{{ displayValues.toDate }}</span>
              </div>
              <div class="d-flex gap-2">
                Service Added From
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <span>{{ displayValues.serviceAddedFromDate }}</span>
              </div>
              <div class="d-flex gap-2">
                Service Added To
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <span>{{ displayValues.serviceAddedToDate }}</span>
              </div>
              <div class="d-flex gap-2">
                Invoice From
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <span>{{ displayValues.invoiceFromDate }}</span>
              </div>
              <div class="d-flex gap-2">
                Invoice To
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <span>{{ displayValues.invoiceToDate }}</span>
              </div>
              <div class="d-flex gap-2"> Service <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2"> Service Department <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2"> Billed Department <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2"> Visit Type <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2"> Service Group <!-- TODO(ui_text): text_expression_not_carried --></div>
              <div class="d-flex gap-2">
                Admission Types
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): ui:repeat bound to reportController.admissionTypes not emitted: endpoint_not_available -->
              </div>
              <div class="d-flex gap-2">
                Room Categories
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): ui:repeat bound to reportController.roomCategories not emitted: endpoint_not_available -->
              </div>
            </div>
          </div>
          <div>
            <table>
              <thead>
                <tr>
                  <th style="font-weight: 700;">S. No</th>
                  <th style="font-weight: 700;">BHT No</th>
                  <th style="font-weight: 700;">MRN No</th>
                  <th style="font-weight: 700;">Consultant Name</th>
                  <th style="font-weight: 700;">Surgery Name</th>
                  <th style="font-weight: 700;">Service Department</th>
                  <th style="font-weight: 700;">Billed Department</th>
                  <th style="font-weight: 700;">Service Name</th>
                  <th style="font-weight: 700;">Service Group</th>
                  <th style="font-weight: 700;">Start Time</th>
                  <th style="font-weight: 700;">End Time</th>
                  <th style="font-weight: 700;">Duration</th>
                  <th style="font-weight: 700;">Base Price</th>
                  <th style="font-weight: 700;">Discount Amount</th>
                  <th style="font-weight: 700;">Sponsor Discount</th>
                  <th style="font-weight: 700;">Sponsor Net.</th>
                  <th style="font-weight: 700;">Patient Amt</th>
                  <th style="font-weight: 700;">Adjusted Amt</th>
                  <th style="font-weight: 700;">Creator</th>
                  <th style="font-weight: 700;">Checked By</th>
                  <th style="font-weight: 700;">Checked At</th>
                </tr>
              </thead>
              <tbody>
                @for (row of reportController.durationServiceReportRows; track $index) {
                  <tr>
                    <td><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td>{{ row.bhtNo }}</td>
                    <td>{{ row.mrnNo }}</td>
                    <td>{{ row.consultantName }}</td>
                    <td>{{ row.surgeryName }}</td>
                    <td>{{ row.serviceDepartmentName }}</td>
                    <td>{{ row.creatingLocation }}</td>
                    <td>{{ row.serviceName }}</td>
                    <td>{{ row.serviceGroupName }}</td>
                    <td><!-- TODO(ui_text): cell_value_type_not_proven:Date --></td>
                    <td><!-- TODO(ui_text): cell_value_type_not_proven:Date --></td>
                    <td>{{ row.duration }}</td>
                    <td class="numeric-cell"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                    <td class="numeric-cell"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                    <td class="numeric-cell"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                    <td class="numeric-cell"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                    <td class="numeric-cell"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                    <td class="numeric-cell"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                    <td>{{ row.creatorName }}</td>
                    <td>{{ row.checkedByName }}</td>
                    <td><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(ui_text): conditional_rendering:content_not_static --></td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/duration-service-report" [queryParams]="conversation.carried()">duration-service-report</button>
    </form>
  `,
})
export class DurationServiceReportViewComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; serviceAddedFromDate: string; serviceAddedToDate: string; invoiceFromDate: string; invoiceToDate: string } = { fromDate: '', toDate: '', serviceAddedFromDate: '', serviceAddedToDate: '', invoiceFromDate: '', invoiceToDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportController: { fromDate: string | null; toDate: string | null; serviceAddedFromDate: string | null; serviceAddedToDate: string | null; invoiceFromDate: string | null; invoiceToDate: string | null; durationServiceReportRows: ReportControllerDurationServiceReportRowsView[] } = { fromDate: null, toDate: null, serviceAddedFromDate: null, serviceAddedToDate: null, invoiceFromDate: null, invoiceToDate: null, durationServiceReportRows: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-management-reports-duration-service-report-view-xhtml');
    this.reportControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportController.fromDate = value;  },
      error: (error: unknown) => { console.error('reportController.fromDate', error); },
    });
    this.reportControllerApi.getToDate().subscribe({
      next: (value) => { this.reportController.toDate = value;  },
      error: (error: unknown) => { console.error('reportController.toDate', error); },
    });
    this.reportControllerApi.getServiceAddedFromDate().subscribe({
      next: (value) => { this.reportController.serviceAddedFromDate = value;  },
      error: (error: unknown) => { console.error('reportController.serviceAddedFromDate', error); },
    });
    this.reportControllerApi.getServiceAddedToDate().subscribe({
      next: (value) => { this.reportController.serviceAddedToDate = value;  },
      error: (error: unknown) => { console.error('reportController.serviceAddedToDate', error); },
    });
    this.reportControllerApi.getInvoiceFromDate().subscribe({
      next: (value) => { this.reportController.invoiceFromDate = value;  },
      error: (error: unknown) => { console.error('reportController.invoiceFromDate', error); },
    });
    this.reportControllerApi.getInvoiceToDate().subscribe({
      next: (value) => { this.reportController.invoiceToDate = value;  },
      error: (error: unknown) => { console.error('reportController.invoiceToDate', error); },
    });
    this.reportControllerApi.getDurationServiceReportRows().subscribe({
      next: (value) => { this.reportController.durationServiceReportRows = value;  },
      error: (error: unknown) => { console.error('reportController.durationServiceReportRows', error); },
    });
  }
}
