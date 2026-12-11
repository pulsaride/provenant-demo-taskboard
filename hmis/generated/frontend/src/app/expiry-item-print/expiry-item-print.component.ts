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

@Component({
  selector: 'app-expiry-item-print',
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
        <!-- TODO(widget): ui:repeat bound to pharmacyReportController.itemStockMap.entrySet not emitted: repeat_source_unproven -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
        <span>{{ displayValues.fromDate }}</span>
        <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyReportController.expiryStockListDtos not emitted: table_attributes_unsupported (columnGroup) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
        <span>{{ displayValues.fromDate }}</span>
        <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyReportController.expiryItemListDtos not emitted: table_attributes_unsupported (columnGroup) -->
      }
      <button type="button" routerLink="/expiry-item" [queryParams]="conversation.carried()">expiry-item</button>
    </form>
  `,
})
export class ExpiryItemPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyReportController: { fromDate: string | null; toDate: string | null; stockPurchaseValue: number | null; quantity: number | null; totalValueAtCostRate: number | null; totalValueAtRetailRate: number | null } = { fromDate: null, toDate: null, stockPurchaseValue: null, quantity: null, totalValueAtCostRate: null, totalValueAtRetailRate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly pharmacyReportControllerApi: PharmacyReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-inventory-reports-expiry-item-print-xhtml');
    this.pharmacyReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.fromDate', error); },
    });
    this.pharmacyReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyReportController.toDate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.toDate', error); },
    });
    this.pharmacyReportControllerApi.getStockPurchaseValue().subscribe({
      next: (value) => { this.pharmacyReportController.stockPurchaseValue = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.stockPurchaseValue', error); },
    });
    this.pharmacyReportControllerApi.getQuantity().subscribe({
      next: (value) => { this.pharmacyReportController.quantity = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.quantity', error); },
    });
    this.pharmacyReportControllerApi.getTotalValueAtCostRate().subscribe({
      next: (value) => { this.pharmacyReportController.totalValueAtCostRate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.totalValueAtCostRate', error); },
    });
    this.pharmacyReportControllerApi.getTotalValueAtRetailRate().subscribe({
      next: (value) => { this.pharmacyReportController.totalValueAtRetailRate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.totalValueAtRetailRate', error); },
    });
  }
}
