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
  selector: 'app-grn-report-print',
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
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
        <span>{{ displayValues.fromDate }}</span>
        <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyController.bills not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): ui:repeat bound to pharmacyController.bills not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
        <span>{{ displayValues.fromDate }}</span>
        <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyController.bills not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): ui:repeat bound to pharmacyController.bills not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
        <span>{{ displayValues.fromDate }}</span>
        <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyController.data not emitted: table_attributes_unsupported (column:headerText) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
        <span>{{ displayValues.fromDate }}</span>
        <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyController.bills not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): ui:repeat bound to pharmacyController.bills not emitted: endpoint_not_available -->
      }
      <button type="button" routerLink="/grn-report" [queryParams]="conversation.carried()">grn-report</button>
    </form>
  `,
})
export class GrnReportPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyController: { fromDate: string | null; toDate: string | null; totalPurchase: number | null; totalCostValue: number | null; totalSaleValue: number | null; totalCashPurchaseValue: number | null; totalCreditPurchaseValue: number | null; totalCashCostValue: number | null; totalCreditCostValue: number | null; totalCashSaleValue: number | null; totalCreditSaleValue: number | null; totalNetTotal: number | null } = { fromDate: null, toDate: null, totalPurchase: null, totalCostValue: null, totalSaleValue: null, totalCashPurchaseValue: null, totalCreditPurchaseValue: null, totalCashCostValue: null, totalCreditCostValue: null, totalCashSaleValue: null, totalCreditSaleValue: null, totalNetTotal: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-inventory-reports-grn-report-print-xhtml');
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
    this.pharmacyControllerApi.getTotalSaleValue().subscribe({
      next: (value) => { this.pharmacyController.totalSaleValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalSaleValue', error); },
    });
    this.pharmacyControllerApi.getTotalCashPurchaseValue().subscribe({
      next: (value) => { this.pharmacyController.totalCashPurchaseValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalCashPurchaseValue', error); },
    });
    this.pharmacyControllerApi.getTotalCreditPurchaseValue().subscribe({
      next: (value) => { this.pharmacyController.totalCreditPurchaseValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalCreditPurchaseValue', error); },
    });
    this.pharmacyControllerApi.getTotalCashCostValue().subscribe({
      next: (value) => { this.pharmacyController.totalCashCostValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalCashCostValue', error); },
    });
    this.pharmacyControllerApi.getTotalCreditCostValue().subscribe({
      next: (value) => { this.pharmacyController.totalCreditCostValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalCreditCostValue', error); },
    });
    this.pharmacyControllerApi.getTotalCashSaleValue().subscribe({
      next: (value) => { this.pharmacyController.totalCashSaleValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalCashSaleValue', error); },
    });
    this.pharmacyControllerApi.getTotalCreditSaleValue().subscribe({
      next: (value) => { this.pharmacyController.totalCreditSaleValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalCreditSaleValue', error); },
    });
    this.pharmacyControllerApi.getTotalNetTotal().subscribe({
      next: (value) => { this.pharmacyController.totalNetTotal = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalNetTotal', error); },
    });
  }
}
