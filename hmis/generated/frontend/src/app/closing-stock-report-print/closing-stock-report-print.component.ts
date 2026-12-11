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
import { PharmacyReportControllerApi } from '../api/pharmacy-report-controller.api';
import { ReportControllerApi } from '../api/report-controller.api';

@Component({
  selector: 'app-closing-stock-report-print',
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <span>{{ displayValues.reportTemplateFileIndexName }}</span>
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
        <span>{{ displayValues.reportTemplateFileIndexName }}</span>
        <span>{{ displayValues.fromDate }}</span>
        <span>{{ displayValues.toDate }}</span>
        <span>{{ displayValues.selectedDepartmentTypesString }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyReportController.rows not emitted: table_attributes_unsupported (column:rendered) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <span>{{ displayValues.reportTemplateFileIndexName }}</span>
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
        <span>{{ displayValues.reportTemplateFileIndexName }}</span>
        <span>{{ displayValues.fromDate }}</span>
        <span>{{ displayValues.toDate }}</span>
        <span>{{ displayValues.selectedDepartmentTypesString }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyReportController.rows not emitted: table_attributes_unsupported (column:rendered, column:sortBy) -->
      }
      <button type="button" routerLink="/closing-stock-report" [queryParams]="conversation.carried()">closing-stock-report</button>
    </form>
  `,
})
export class ClosingStockReportPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { reportTemplateFileIndexName: string; fromDate: string; toDate: string; selectedDepartmentTypesString: string } = { reportTemplateFileIndexName: '', fromDate: '', toDate: '', selectedDepartmentTypesString: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyReportController: { fromDate: string | null; toDate: string | null; stockQty: number | null; stockPurchaseValue: number | null; stockCostValue: number | null; stockSaleValue: number | null } = { fromDate: null, toDate: null, stockQty: null, stockPurchaseValue: null, stockCostValue: null, stockSaleValue: null };

  protected reportController: { reportTemplateFileIndexName: string | null } = { reportTemplateFileIndexName: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly pharmacyReportControllerApi: PharmacyReportControllerApi,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-inventory-reports-closing-stock-report-print-xhtml');
    this.reportControllerApi.getReportTemplateFileIndexName().subscribe({
      next: (value) => { this.reportController.reportTemplateFileIndexName = value;  },
      error: (error: unknown) => { console.error('reportController.reportTemplateFileIndexName', error); },
    });
    this.pharmacyReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.fromDate', error); },
    });
    this.pharmacyReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyReportController.toDate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.toDate', error); },
    });
    this.pharmacyReportControllerApi.getStockQty().subscribe({
      next: (value) => { this.pharmacyReportController.stockQty = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.stockQty', error); },
    });
    this.pharmacyReportControllerApi.getStockPurchaseValue().subscribe({
      next: (value) => { this.pharmacyReportController.stockPurchaseValue = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.stockPurchaseValue', error); },
    });
    this.pharmacyReportControllerApi.getStockCostValue().subscribe({
      next: (value) => { this.pharmacyReportController.stockCostValue = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.stockCostValue', error); },
    });
    this.pharmacyReportControllerApi.getStockSaleValue().subscribe({
      next: (value) => { this.pharmacyReportController.stockSaleValue = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.stockSaleValue', error); },
    });
  }
}
