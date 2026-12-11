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
import { PharmacySaleReportControllerApi } from '../api/pharmacy-sale-report-controller.api';
import { PharmacySaleReportControllerBilledSummeryView } from '../api/models';

@Component({
  selector: 'app-report-lab-by-date-summery-cash-credit-old',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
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
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_id_not_carried -->
            <table class="noPrintButton">
              <tbody>
                <tr>
                  <td><label>From Date</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="fromDate" type="text" formControlName="fromDate" />
                    <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
                  </td>
                  <td><label>To Date</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="toDate" type="text" formControlName="toDate" />
                    <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
                  </td>
                  <td><label>Instituion</label></td>
                  <td>
                    <!-- TODO(widget): p:autoComplete bound to institution not emitted: widget_attributes_unsupported (rendered) -->
                  </td>
                  <td><label>Departmant</label></td>
                  <td>
                    <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
                  </td>
                </tr>
              </tbody>
            </table>
            <table>
              <tbody>
                <tr>
                  <td>
                    <button type="button" (click)="createDailyOpdFeeSummeryWithCounts()" [disabled]="submitting()">Process</button>
                  </td>
                  <td>
                    <button type="button" class="noPrintButton" (click)="createLabReportByDate()" [disabled]="submitting()">Excel </button>
                  </td>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
              </tbody>
            </table>
            <table class="printBlock">
              <tbody>
                <tr>
                  <td>
                    <span>{{ displayValues.name }}</span>
                  </td>
                  <td><label>LAB HAND OVER REPORT SUMMARY</label></td>
                </tr>
                <tr>
                  <td><label>From Date : </label></td>
                  <td>
                    <span>{{ displayValues.fromDate }}</span>
                  </td>
                </tr>
                <tr>
                  <td><label>To Date</label></td>
                  <td>
                    <span>{{ displayValues.toDate }}</span>
                  </td>
                </tr>
              </tbody>
            </table>
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.billedSummery.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.labBhtIssueBilledBills not emitted: endpoint_not_available -->
          </div>
        </div>
        <table class="ui-panelgrid">
          <tbody>
            <tr>
              <td class="ui-panelgrid-cell"><label>Hospital Fee Total</label></td>
              <td class="ui-panelgrid-cell">
                <span>{{ displayValues.billedTotal }}</span>
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Regent Fee Total</label></td>
              <td class="ui-panelgrid-cell">
                <span>{{ displayValues.refundedTotal }}</span>
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Professional Fee Total</label></td>
              <td class="ui-panelgrid-cell">
                <span>{{ displayValues.cancelledTotal }}</span>
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>BHT Issue Total</label></td>
              <td class="ui-panelgrid-cell">
                <span>{{ displayValues.labBhtIssueBilledBillTotals }}</span>
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Net Total</label></td>
              <td class="ui-panelgrid-cell"><!-- TODO(ui_text): output_label_text_not_carried --></td>
            </tr>
          </tbody>
        </table>
      }
    </form>
  `,
})
export class ReportLabByDateSummeryCashCreditOldComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string; billedTotal: number; refundedTotal: number; cancelledTotal: number; labBhtIssueBilledBillTotals: number } = { name: '', fromDate: '', toDate: '', billedTotal: 0, refundedTotal: 0, cancelledTotal: 0, labBhtIssueBilledBillTotals: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected pharmacySaleReportController: { fromDate: string | null; toDate: string | null; billedSummery: PharmacySaleReportControllerBilledSummeryView | null; labBhtIssueBilledBillTotals: number | null } = { fromDate: null, toDate: null, billedSummery: null, labBhtIssueBilledBillTotals: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmacySaleReportControllerApi: PharmacySaleReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-lab-report-lab-by-date-summery-cash-credit-old-xhtml');
    this.pharmacySaleReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacySaleReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySaleReportController.fromDate', error); },
    });
    this.pharmacySaleReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacySaleReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySaleReportController.toDate', error); },
    });
    this.pharmacySaleReportControllerApi.getBilledSummery().subscribe({
      next: (value) => { this.pharmacySaleReportController.billedSummery = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.billedSummery', error); },
    });
    this.pharmacySaleReportControllerApi.getLabBhtIssueBilledBillTotals().subscribe({
      next: (value) => { this.pharmacySaleReportController.labBhtIssueBilledBillTotals = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.labBhtIssueBilledBillTotals', error); },
    });
  }

  protected createDailyOpdFeeSummeryWithCounts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacySaleReportController.createDailyOpdFeeSummeryWithCounts
    // business logic not yet extracted for createDailyOpdFeeSummeryWithCounts — see eir::uir's module docs
    console.warn("createDailyOpdFeeSummeryWithCounts: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createLabReportByDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacySaleReportController.createLabReportByDate
    // business logic not yet extracted for createLabReportByDate — see eir::uir's module docs
    console.warn("createLabReportByDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
