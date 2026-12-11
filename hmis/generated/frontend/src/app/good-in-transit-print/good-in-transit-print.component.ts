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
  selector: 'app-good-in-transit-print',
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
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 18px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 16px;"> Good In Transit Report </div>
            <div class="d-flex justify-content-center m-3 filter-panel">
              <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
              <span class="label">From Date:</span>
              <span>{{ displayValues.fromDate }}</span>
              <span class="label">To Date:</span>
              <span>{{ displayValues.toDate }}</span>
              <span class="label">Issuing/Returning Doc.Status:</span>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <span class="label">Issuing Institution:</span>
              <!-- TODO(ui_text): text_expression_not_carried -->
              <span class="label">Issuing Site:</span>
              <!-- TODO(ui_text): text_expression_not_carried -->
              <span class="label">Issuing Department:</span>
              <!-- TODO(ui_text): text_expression_not_carried -->
              <span class="label">Receiving Institution:</span>
              <!-- TODO(ui_text): text_expression_not_carried -->
              <span class="label">Receiving Site:</span>
              <!-- TODO(ui_text): text_expression_not_carried -->
              <span class="label">Receiving Department:</span>
              <!-- TODO(ui_text): text_expression_not_carried -->
              <span class="label">Item Name/Code:</span>
              <!-- TODO(ui_text): text_expression_not_carried -->
              <span class="label">Item Category:</span>
              <!-- TODO(ui_text): text_expression_not_carried -->
              <span class="label">Dosage Form:</span>
              <!-- TODO(ui_text): text_expression_not_carried -->
              <span class="label">Department Type:</span>
              <span>{{ displayValues.selectedDepartmentTypesString }}</span>
              <span class="label">Transit Staff:</span>
              <!-- TODO(ui_text): text_expression_not_carried -->
            </div>
          </div>
      <!-- TODO(widget): p:dataTable bound to pharmacyReportController.pharmacyRows not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
        </div>
      }
      <button type="button" routerLink="/good-in-transit" [queryParams]="conversation.carried()">good-in-transit</button>
    </form>
  `,
})
export class GoodInTransitPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; selectedDepartmentTypesString: string } = { fromDate: '', toDate: '', selectedDepartmentTypesString: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyReportController: { fromDate: string | null; toDate: string | null; totalRetailValue: number | null; totalPurchaseValue: number | null; totalCostValue: number | null } = { fromDate: null, toDate: null, totalRetailValue: null, totalPurchaseValue: null, totalCostValue: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-inventory-reports-good-in-transit-print-xhtml');
    this.pharmacyReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.fromDate', error); },
    });
    this.pharmacyReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyReportController.toDate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.toDate', error); },
    });
    this.pharmacyReportControllerApi.getTotalRetailValue().subscribe({
      next: (value) => { this.pharmacyReportController.totalRetailValue = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.totalRetailValue', error); },
    });
    this.pharmacyReportControllerApi.getTotalPurchaseValue().subscribe({
      next: (value) => { this.pharmacyReportController.totalPurchaseValue = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.totalPurchaseValue', error); },
    });
    this.pharmacyReportControllerApi.getTotalCostValue().subscribe({
      next: (value) => { this.pharmacyReportController.totalCostValue = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.totalCostValue', error); },
    });
  }
}
