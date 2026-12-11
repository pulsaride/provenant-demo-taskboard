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
  selector: 'app-grn-return-variance-report-print',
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
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 16px;"> GRN Return Variance Report </div>
            <div class="d-flex justify-content-center m-3">
              <!-- TODO(ui_text): layout_incomplete_row -->
              <span class="label">From Date:</span>
              <span>{{ displayValues.fromDate }}</span>
              <span class="label">To Date:</span>
              <span>{{ displayValues.toDate }}</span>
              <span class="label">Supplier:</span>
              <!-- TODO(ui_text): text_expression_not_carried -->
              <span class="label">Institution:</span>
              <!-- TODO(ui_text): text_expression_not_carried -->
              <span class="label">Site:</span>
              <!-- TODO(ui_text): text_expression_not_carried -->
              <span class="label">Department:</span>
              <!-- TODO(ui_text): text_expression_not_carried -->
              <span class="label">Payment Mode:</span>
              <!-- TODO(ui_text): text_expression_not_carried -->
            </div>
          </div>
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.bills not emitted: table_attributes_unsupported (column:sortBy) -->
        </div>
      }
      <button type="button" routerLink="/grn-return-variance-report" [queryParams]="conversation.carried()">grn-return-variance-report</button>
    </form>
  `,
})
export class GrnReturnVarianceReportPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyController: { fromDate: string | null; toDate: string | null; totalGrnNetTotalAbsolute: number | null; totalReturnAmount: number | null; totalActualNetValue: number | null; totalNetValueAdjustment: number | null } = { fromDate: null, toDate: null, totalGrnNetTotalAbsolute: null, totalReturnAmount: null, totalActualNetValue: null, totalNetValueAdjustment: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-inventory-reports-grn-return-variance-report-print-xhtml');
    this.pharmacyControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyController.fromDate = value;  },
      error: (error: unknown) => { console.error('pharmacyController.fromDate', error); },
    });
    this.pharmacyControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyController.toDate = value;  },
      error: (error: unknown) => { console.error('pharmacyController.toDate', error); },
    });
    this.pharmacyControllerApi.getTotalGrnNetTotalAbsolute().subscribe({
      next: (value) => { this.pharmacyController.totalGrnNetTotalAbsolute = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalGrnNetTotalAbsolute', error); },
    });
    this.pharmacyControllerApi.getTotalReturnAmount().subscribe({
      next: (value) => { this.pharmacyController.totalReturnAmount = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalReturnAmount', error); },
    });
    this.pharmacyControllerApi.getTotalActualNetValue().subscribe({
      next: (value) => { this.pharmacyController.totalActualNetValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalActualNetValue', error); },
    });
    this.pharmacyControllerApi.getTotalNetValueAdjustment().subscribe({
      next: (value) => { this.pharmacyController.totalNetValueAdjustment = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalNetValueAdjustment', error); },
    });
  }
}
