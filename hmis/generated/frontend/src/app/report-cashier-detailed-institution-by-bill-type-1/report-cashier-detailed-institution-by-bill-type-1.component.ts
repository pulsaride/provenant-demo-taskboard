import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { CommonReportApi } from '../api/common-report.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { BillType } from '../api/models';

@Component({
  selector: 'app-report-cashier-detailed-institution-by-bill-type-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="recreteModal()" data-legacy-body>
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
        <button type="submit" [disabled]="submitting()">Process</button>
        <span>{{ displayValues.fromDate }}</span>
        <span>{{ displayValues.toDate }}</span>
        <!-- TODO(ui_text): layout_incomplete_row -->
        <label>From Date</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fromDate" type="text" formControlName="fromDate" />
        <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
        <label>To Date</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="toDate" type="text" formControlName="toDate" />
        <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
        <label>Select Bill Type</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="billType" formControlName="billType">
          <option [ngValue]="null">Select Bill Type</option>
          @for (item of cashFlowBillTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionBilledBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionCancelledBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionRefundedBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionBilledBillsOwnPh.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionCancelledBillsOwnPh.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionRefundedBillsOwnPh.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionPaymentBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionPaymentCancelBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionPettyPaymentBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionPettyCancellBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionCashRecieveBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionCashRecieveCancellBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionAgentBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionAgentCancellBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionInwardPaymentBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionInwardPaymentCancelBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.dataTableDataByType not emitted: endpoint_not_available -->
      }
    </form>
  `,
})
export class ReportCashierDetailedInstitutionByBillType1Component implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly cashFlowBillTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected commonReport: { fromDate: string | null; toDate: string | null; billType: BillType | null } = { fromDate: null, toDate: null, billType: null };

  protected enumController: { cashFlowBillTypes: Record<string, string>[] } = { cashFlowBillTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly commonReportApi: CommonReportApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-institution-report-cashier-detailed-institution-by-bill-type-1-xhtml');
    this.commonReportApi.getFromDate().subscribe({
      next: (value) => { this.commonReport.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.fromDate', error); },
    });
    this.commonReportApi.getToDate().subscribe({
      next: (value) => { this.commonReport.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.toDate', error); },
    });
    this.commonReportApi.getBillType().subscribe({
      next: (value) => { this.commonReport.billType = value;  },
      error: (error: unknown) => { console.error('commonReport.billType', error); },
    });
    this.enumControllerApi.getCashFlowBillTypes().subscribe({
      next: (value) => { this.enumController.cashFlowBillTypes = value;  },
      error: (error: unknown) => { console.error('enumController.cashFlowBillTypes', error); },
    });
    this.enumControllerApi.getCashFlowBillTypes().subscribe({
      next: (value) => { this.cashFlowBillTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.cashFlowBillTypes items', error); },
    });
  }

  protected recreteModal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.recreteModal().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('recreteModal', error);
        this.submitting.set(false);
      },
    });
  }
}
