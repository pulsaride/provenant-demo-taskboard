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
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';

@Component({
  selector: 'app-stock-transfer-report-print',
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
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
        <span>{{ displayValues.fromDate }}</span>
        <span>{{ displayValues.toDate }}</span>
        <span>{{ displayValues.selectedDepartmentTypesString }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyController.departmentSummaries not emitted: table_attributes_unsupported (column:rendered, columnGroup, rowExpansion) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
        <span>{{ displayValues.fromDate }}</span>
        <span>{{ displayValues.toDate }}</span>
        <span>{{ displayValues.selectedDepartmentTypesString }}</span>
        <!-- TODO(widget): ui:repeat bound to pharmacyController.departmentWiseRows.entrySet not emitted: repeat_source_unproven -->
        <span>{{ displayValues.totalPurchase }}</span>
        <span>{{ displayValues.totalCostValue }}</span>
        <span>{{ displayValues.totalRetailValue }}</span>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
        <span>{{ displayValues.fromDate }}</span>
        <span>{{ displayValues.toDate }}</span>
        <span>{{ displayValues.selectedDepartmentTypesString }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyController.departmentWiseBillList not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
        <span>{{ displayValues.fromDate }}</span>
        <span>{{ displayValues.toDate }}</span>
        <span>{{ displayValues.selectedDepartmentTypesString }}</span>
      <!-- TODO(widget): ui:repeat bound to pharmacyController.transferBreakdownGroups not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.transferBreakdownTotals.totalQuantity not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.transferBreakdownTotals.totalPurchaseValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.transferBreakdownTotals.totalCostValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.transferBreakdownTotals.totalRetailValue not emitted: endpoint_not_available -->
      }
      <button type="button" routerLink="/stock-transfer-report" [queryParams]="conversation.carried()">stock-transfer-report</button>
    </form>
  `,
})
export class StockTransferReportPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; selectedDepartmentTypesString: string; totalPurchase: number; totalCostValue: number; totalRetailValue: number } = { fromDate: '', toDate: '', selectedDepartmentTypesString: '', totalPurchase: 0, totalCostValue: 0, totalRetailValue: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyController: { fromDate: string | null; toDate: string | null; totalPurchase: number | null; totalCostValue: number | null; totalRetailValue: number | null; billTableCostTotal: number | null; billTablePurchaseTotal: number | null; billTableRetailTotal: number | null } = { fromDate: null, toDate: null, totalPurchase: null, totalCostValue: null, totalRetailValue: null, billTableCostTotal: null, billTablePurchaseTotal: null, billTableRetailTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly pharmacyControllerApi: PharmacyControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-inventory-reports-stock-transfer-report-print-xhtml');
    this.pharmacyControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyController.fromDate = value;  },
      error: (error: unknown) => { console.error('pharmacyController.fromDate', error); },
    });
    this.pharmacyControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyController.toDate = value;  },
      error: (error: unknown) => { console.error('pharmacyController.toDate', error); },
    });
    this.pharmacyControllerApi.getTotalPurchase().subscribe({
      next: (value) => { this.pharmacyController.totalPurchase = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalPurchase', error); },
    });
    this.pharmacyControllerApi.getTotalCostValue().subscribe({
      next: (value) => { this.pharmacyController.totalCostValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalCostValue', error); },
    });
    this.pharmacyControllerApi.getTotalRetailValue().subscribe({
      next: (value) => { this.pharmacyController.totalRetailValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalRetailValue', error); },
    });
    this.pharmacyControllerApi.getBillTableCostTotal().subscribe({
      next: (value) => { this.pharmacyController.billTableCostTotal = value;  },
      error: (error: unknown) => { console.error('pharmacyController.billTableCostTotal', error); },
    });
    this.pharmacyControllerApi.getBillTablePurchaseTotal().subscribe({
      next: (value) => { this.pharmacyController.billTablePurchaseTotal = value;  },
      error: (error: unknown) => { console.error('pharmacyController.billTablePurchaseTotal', error); },
    });
    this.pharmacyControllerApi.getBillTableRetailTotal().subscribe({
      next: (value) => { this.pharmacyController.billTableRetailTotal = value;  },
      error: (error: unknown) => { console.error('pharmacyController.billTableRetailTotal', error); },
    });
  }
}
