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
import { PharmacySaleReportControllerBhtIssuesView, PharmacySaleReportControllerCreatePharmacyReportRequest, PharmacySaleReportControllerSaleValuesCardView, PharmacySaleReportControllerSaleValuesCashView, PharmacySaleReportControllerSaleValuesChequeView, PharmacySaleReportControllerSaleValuesCreditView, PharmacySaleReportControllerSaleValuesSlipView, PharmacySaleReportControllerUnitIssuesView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-summery-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="createPharmacyReport()" data-legacy-body>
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
            <!-- TODO(ui_text): layout_incomplete_row -->
            <label>From Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="fromDate" type="text" formControlName="fromDate" />
            <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
            <label>To Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="toDate" type="text" formControlName="toDate" />
            <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
            <button type="submit" [disabled]="submitting()">Process</button>
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <table class="printBlock">
              <tbody>
                <tr>
                  <td></td>
                  <td><label>PHARMACY REPORT SUMMARY</label></td>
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
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.saleValuesCash not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.saleValuesCheque not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.saleValuesSlip not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.saleValuesCard not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.saleValuesCredit not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.bhtIssues not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.unitIssues not emitted: table_attributes_unsupported (columnGroup) -->
          </div>
        </div>
      }
    </form>
  `,
})
export class PharmacyReportSummery1Component implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected pharmacySaleReportController: { fromDate: string | null; toDate: string | null; totalPSCashBV: number | null; totalPSCashRV: number | null; totalPSCashNV: number | null; totalPSCashBC: number | null; totalPSCashRC: number | null; totalPSCashNC: number | null; totalPSChequeBV: number | null; totalPSChequeRV: number | null; totalPSChequeNV: number | null; totalPSChequeBC: number | null; totalPSChequeRC: number | null; totalPSChequeNC: number | null; totalPSSlipBV: number | null; totalPSSlipRV: number | null; totalPSSlipNV: number | null; totalPSSlipBC: number | null; totalPSSlipRC: number | null; totalPSSlipNC: number | null; totalPSCardBV: number | null; totalPSCardRV: number | null; totalPSCardNV: number | null; totalPSCardBC: number | null; totalPSCardRC: number | null; totalPSCardNC: number | null; totalPSCreditBV: number | null; totalPSCreditRV: number | null; totalPSCreditNV: number | null; totalPSCreditBC: number | null; totalPSCreditRC: number | null; totalPSCreditNC: number | null; totalBHTIssueBV: number | null; totalBHTIssueRV: number | null; totalBHTIssueNV: number | null; totalBHTIssueBC: number | null; totalBHTIssueRC: number | null; totalBHTIssueNC: number | null; totalUnitIssueBV: number | null; totalUnitIssueRV: number | null; totalUnitIssueNV: number | null; totalUnitIssueBC: number | null; totalUnitIssueRC: number | null; totalUnitIssueNC: number | null; saleValuesCash: PharmacySaleReportControllerSaleValuesCashView[]; saleValuesCheque: PharmacySaleReportControllerSaleValuesChequeView[]; saleValuesSlip: PharmacySaleReportControllerSaleValuesSlipView[]; saleValuesCard: PharmacySaleReportControllerSaleValuesCardView[]; saleValuesCredit: PharmacySaleReportControllerSaleValuesCreditView[]; bhtIssues: PharmacySaleReportControllerBhtIssuesView[]; unitIssues: PharmacySaleReportControllerUnitIssuesView[] } = { fromDate: null, toDate: null, totalPSCashBV: null, totalPSCashRV: null, totalPSCashNV: null, totalPSCashBC: null, totalPSCashRC: null, totalPSCashNC: null, totalPSChequeBV: null, totalPSChequeRV: null, totalPSChequeNV: null, totalPSChequeBC: null, totalPSChequeRC: null, totalPSChequeNC: null, totalPSSlipBV: null, totalPSSlipRV: null, totalPSSlipNV: null, totalPSSlipBC: null, totalPSSlipRC: null, totalPSSlipNC: null, totalPSCardBV: null, totalPSCardRV: null, totalPSCardNV: null, totalPSCardBC: null, totalPSCardRC: null, totalPSCardNC: null, totalPSCreditBV: null, totalPSCreditRV: null, totalPSCreditNV: null, totalPSCreditBC: null, totalPSCreditRC: null, totalPSCreditNC: null, totalBHTIssueBV: null, totalBHTIssueRV: null, totalBHTIssueNV: null, totalBHTIssueBC: null, totalBHTIssueRC: null, totalBHTIssueNC: null, totalUnitIssueBV: null, totalUnitIssueRV: null, totalUnitIssueNV: null, totalUnitIssueBC: null, totalUnitIssueRC: null, totalUnitIssueNC: null, saleValuesCash: [], saleValuesCheque: [], saleValuesSlip: [], saleValuesCard: [], saleValuesCredit: [], bhtIssues: [], unitIssues: [] };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-report-summery-1-xhtml');
    this.pharmacySaleReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacySaleReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySaleReportController.fromDate', error); },
    });
    this.pharmacySaleReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacySaleReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySaleReportController.toDate', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCashBV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCashBV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCashBV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCashRV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCashRV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCashRV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCashNV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCashNV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCashNV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCashBC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCashBC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCashBC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCashRC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCashRC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCashRC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCashNC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCashNC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCashNC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSChequeBV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSChequeBV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSChequeBV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSChequeRV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSChequeRV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSChequeRV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSChequeNV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSChequeNV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSChequeNV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSChequeBC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSChequeBC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSChequeBC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSChequeRC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSChequeRC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSChequeRC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSChequeNC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSChequeNC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSChequeNC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSSlipBV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSSlipBV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSSlipBV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSSlipRV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSSlipRV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSSlipRV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSSlipNV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSSlipNV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSSlipNV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSSlipBC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSSlipBC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSSlipBC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSSlipRC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSSlipRC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSSlipRC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSSlipNC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSSlipNC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSSlipNC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCardBV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCardBV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCardBV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCardRV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCardRV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCardRV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCardNV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCardNV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCardNV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCardBC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCardBC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCardBC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCardRC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCardRC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCardRC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCardNC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCardNC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCardNC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCreditBV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCreditBV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCreditBV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCreditRV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCreditRV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCreditRV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCreditNV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCreditNV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCreditNV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCreditBC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCreditBC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCreditBC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCreditRC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCreditRC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCreditRC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCreditNC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCreditNC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCreditNC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalBHTIssueBV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalBHTIssueBV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalBHTIssueBV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalBHTIssueRV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalBHTIssueRV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalBHTIssueRV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalBHTIssueNV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalBHTIssueNV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalBHTIssueNV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalBHTIssueBC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalBHTIssueBC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalBHTIssueBC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalBHTIssueRC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalBHTIssueRC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalBHTIssueRC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalBHTIssueNC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalBHTIssueNC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalBHTIssueNC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalUnitIssueBV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalUnitIssueBV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalUnitIssueBV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalUnitIssueRV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalUnitIssueRV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalUnitIssueRV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalUnitIssueNV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalUnitIssueNV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalUnitIssueNV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalUnitIssueBC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalUnitIssueBC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalUnitIssueBC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalUnitIssueRC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalUnitIssueRC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalUnitIssueRC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalUnitIssueNC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalUnitIssueNC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalUnitIssueNC', error); },
    });
    this.pharmacySaleReportControllerApi.getSaleValuesCash().subscribe({
      next: (value) => { this.pharmacySaleReportController.saleValuesCash = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.saleValuesCash', error); },
    });
    this.pharmacySaleReportControllerApi.getSaleValuesCheque().subscribe({
      next: (value) => { this.pharmacySaleReportController.saleValuesCheque = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.saleValuesCheque', error); },
    });
    this.pharmacySaleReportControllerApi.getSaleValuesSlip().subscribe({
      next: (value) => { this.pharmacySaleReportController.saleValuesSlip = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.saleValuesSlip', error); },
    });
    this.pharmacySaleReportControllerApi.getSaleValuesCard().subscribe({
      next: (value) => { this.pharmacySaleReportController.saleValuesCard = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.saleValuesCard', error); },
    });
    this.pharmacySaleReportControllerApi.getSaleValuesCredit().subscribe({
      next: (value) => { this.pharmacySaleReportController.saleValuesCredit = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.saleValuesCredit', error); },
    });
    this.pharmacySaleReportControllerApi.getBhtIssues().subscribe({
      next: (value) => { this.pharmacySaleReportController.bhtIssues = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.bhtIssues', error); },
    });
    this.pharmacySaleReportControllerApi.getUnitIssues().subscribe({
      next: (value) => { this.pharmacySaleReportController.unitIssues = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.unitIssues', error); },
    });
  }

  protected createPharmacyReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as PharmacySaleReportControllerCreatePharmacyReportRequest;
    this.pharmacySaleReportControllerApi.createPharmacyReport(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createPharmacyReport', error);
        this.submitting.set(false);
      },
    });
  }
}
