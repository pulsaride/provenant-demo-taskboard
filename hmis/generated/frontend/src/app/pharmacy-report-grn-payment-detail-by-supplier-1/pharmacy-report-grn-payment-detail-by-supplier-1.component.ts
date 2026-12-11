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
import { CommonReportGRNPaymentTotalView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-grn-payment-detail-by-supplier-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="createGrnPaymentTable()" data-legacy-body>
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
        <div class="ui-panel noBorder summeryBorder">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><!-- TODO(ui_text): layout_id_not_carried --></span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_incomplete_row -->
            <label>From Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="fromDate" type="text" formControlName="fromDate" />
            <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
            <label>To Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="toDate" type="text" formControlName="toDate" />
            <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
            <label>Department</label>
            <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
            <label>Supplier</label>
            <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:converter_attribute (converter, rendered) -->
            <label>Reference Institution</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="referenceInstitution" type="text" formControlName="referenceInstitution" />
            <table>
              <tbody>
                <tr>
                  <td>
                    <button type="submit" class="noPrintButton" [disabled]="submitting()">Fill</button>
                  </td>
                  <td>
                    <button type="submit" class="noPrintButton" [disabled]="submitting()">Excel </button>
                  </td>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
              </tbody>
            </table>
            <table class="printBlock" style="min-width: 100%;">
              <tbody>
                <tr>
                  <td><label>GRN Detailed Report </label></td>
                  <td></td>
                </tr>
                <tr>
                  <td><label>Institution </label></td>
                  <td>
                    <span>{{ displayValues.name }}</span>
                  </td>
                </tr>
                <tr>
                  <td><label>Department </label></td>
                  <td>
                    <span>{{ displayValues.name }}</span>
                  </td>
                </tr>
                <tr>
                  <td><label>From</label></td>
                  <td>
                    <span>{{ displayValues.fromDate }}</span>
                  </td>
                </tr>
                <tr>
                  <td><label>To</label></td>
                  <td>
                    <span>{{ displayValues.toDate }}</span>
                  </td>
                </tr>
              </tbody>
            </table>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.grnPaymentBill.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.grnPaymentCancell.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.grnPaymentReturn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to commonReport.grnPaymentCancellReturn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
            <div>
              Summary
            </div>
            <table>
              <tbody>
                @for (i of commonReport.GRNPaymentTotal; track $index) {
                  <tr>
                    <td>
      <!-- TODO(widget): element bound to commonReport.GRNPaymentTotal not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to commonReport.GRNPaymentTotal not emitted: not_modelled_in_repeat -->
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      }
    </form>
  `,
})
export class PharmacyReportGrnPaymentDetailBySupplier1Component implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string } = { name: '', fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    referenceInstitution: [''],
  });


  protected commonReport: { fromDate: string | null; toDate: string | null; GRNPaymentTotal: CommonReportGRNPaymentTotalView[] } = { fromDate: null, toDate: null, GRNPaymentTotal: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly commonReportApi: CommonReportApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-report-grn-payment-detail-by-supplier-1-xhtml');
    this.commonReportApi.getFromDate().subscribe({
      next: (value) => { this.commonReport.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.fromDate', error); },
    });
    this.commonReportApi.getToDate().subscribe({
      next: (value) => { this.commonReport.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.toDate', error); },
    });
    this.commonReportApi.getGRNPaymentTotal().subscribe({
      next: (value) => { this.commonReport.GRNPaymentTotal = value;  },
      error: (error: unknown) => { console.error('commonReport.GRNPaymentTotal', error); },
    });
  }

  protected createGrnPaymentTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReport.createGrnPaymentTable
    // business logic not yet extracted for createGrnPaymentTable — see eir::uir's module docs
    console.warn("createGrnPaymentTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
