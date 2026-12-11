import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PharmacySaleReportControllerApi } from '../api/pharmacy-sale-report-controller.api';
import { PharmacySaleReportControllerBhtIssuesView, PharmacySaleReportControllerCreatePharmacyReportRequest, PharmacySaleReportControllerSaleValuesCardView, PharmacySaleReportControllerSaleValuesCashView, PharmacySaleReportControllerSaleValuesChequeView, PharmacySaleReportControllerSaleValuesCreditView, PharmacySaleReportControllerSaleValuesSlipView, PharmacySaleReportControllerUnitIssuesView, PharmacySaleReportControllerWholeSaleValuesCardView, PharmacySaleReportControllerWholeSaleValuesCashView, PharmacySaleReportControllerWholeSaleValuesChequeView, PharmacySaleReportControllerWholeSaleValuesCreditView, PharmacySaleReportControllerWholeSaleValuesSlipView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-summery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, navigator, pattern -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.saleValuesCash not emitted: table_attributes_unsupported (columnGroup, facet) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.saleValuesCheque not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.saleValuesSlip not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.saleValuesCard not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.saleValuesCredit not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.wholeSaleValuesCash not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.wholeSaleValuesCheque not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.wholeSaleValuesSlip not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.wholeSaleValuesCard not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.wholeSaleValuesCredit not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.bhtIssues not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.unitIssues not emitted: table_attributes_unsupported (columnGroup) -->
    </form>
  `,
})
export class PharmacyReportSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected pharmacySaleReportController: { fromDate: string | null; toDate: string | null; totalPSCashBV: number | null; totalPSCashRV: number | null; totalPSCashNV: number | null; totalPSCashBC: number | null; totalPSCashCC: number | null; totalPSCashRC: number | null; totalPSCashNC: number | null; totalPSChequeBV: number | null; totalPSChequeRV: number | null; totalPSChequeNV: number | null; totalPSChequeBC: number | null; totalPSChequeCC: number | null; totalPSChequeRC: number | null; totalPSChequeNC: number | null; totalPSSlipBV: number | null; totalPSSlipRV: number | null; totalPSSlipNV: number | null; totalPSSlipBC: number | null; totalPSSlipCC: number | null; totalPSSlipRC: number | null; totalPSSlipNC: number | null; totalPSCardBV: number | null; totalPSCardRV: number | null; totalPSCardNV: number | null; totalPSCardBC: number | null; totalPSCardCC: number | null; totalPSCardRC: number | null; totalPSCardNC: number | null; totalPSCreditBV: number | null; totalPSCreditRV: number | null; totalPSCreditNV: number | null; totalPSCreditBC: number | null; totalPSCreditCC: number | null; totalPSCreditRC: number | null; totalPSCreditNC: number | null; totalPWSCashBV: number | null; totalPWSCashRV: number | null; totalPWSCashNV: number | null; totalPWSCashBC: number | null; totalPWSCashCC: number | null; totalPWSCashRC: number | null; totalPWSCashNC: number | null; totalPWSChequeBV: number | null; totalPWSChequeRV: number | null; totalPWSChequeNV: number | null; totalPWSChequeBC: number | null; totalPWSChequeCC: number | null; totalPWSChequeRC: number | null; totalPWSChequeNC: number | null; totalPWSSlipBV: number | null; totalPWSSlipRV: number | null; totalPWSSlipNV: number | null; totalPWSSlipBC: number | null; totalPWSSlipCC: number | null; totalPWSSlipRC: number | null; totalPWSSlipNC: number | null; totalPWSCardBV: number | null; totalPWSCardRV: number | null; totalPWSCardNV: number | null; totalPWSCardBC: number | null; totalPWSCardCC: number | null; totalPWSCardRC: number | null; totalPWSCardNC: number | null; totalPWSCreditBV: number | null; totalPWSCreditRV: number | null; totalPWSCreditNV: number | null; totalPWSCreditBC: number | null; totalPWSCreditCC: number | null; totalPWSCreditRC: number | null; totalPWSCreditNC: number | null; totalBHTIssueBV: number | null; totalBHTIssueRV: number | null; totalBHTIssueNV: number | null; totalBHTIssueBC: number | null; totalBHTIssueRC: number | null; totalBHTIssueNC: number | null; totalUnitIssueBV: number | null; totalUnitIssueRV: number | null; totalUnitIssueNV: number | null; totalUnitIssueBC: number | null; totalUnitIssueRC: number | null; totalUnitIssueNC: number | null; saleValuesCash: PharmacySaleReportControllerSaleValuesCashView[]; saleValuesCheque: PharmacySaleReportControllerSaleValuesChequeView[]; saleValuesSlip: PharmacySaleReportControllerSaleValuesSlipView[]; saleValuesCard: PharmacySaleReportControllerSaleValuesCardView[]; saleValuesCredit: PharmacySaleReportControllerSaleValuesCreditView[]; wholeSaleValuesCash: PharmacySaleReportControllerWholeSaleValuesCashView[]; wholeSaleValuesCheque: PharmacySaleReportControllerWholeSaleValuesChequeView[]; wholeSaleValuesSlip: PharmacySaleReportControllerWholeSaleValuesSlipView[]; wholeSaleValuesCard: PharmacySaleReportControllerWholeSaleValuesCardView[]; wholeSaleValuesCredit: PharmacySaleReportControllerWholeSaleValuesCreditView[]; bhtIssues: PharmacySaleReportControllerBhtIssuesView[]; unitIssues: PharmacySaleReportControllerUnitIssuesView[] } = { fromDate: null, toDate: null, totalPSCashBV: null, totalPSCashRV: null, totalPSCashNV: null, totalPSCashBC: null, totalPSCashCC: null, totalPSCashRC: null, totalPSCashNC: null, totalPSChequeBV: null, totalPSChequeRV: null, totalPSChequeNV: null, totalPSChequeBC: null, totalPSChequeCC: null, totalPSChequeRC: null, totalPSChequeNC: null, totalPSSlipBV: null, totalPSSlipRV: null, totalPSSlipNV: null, totalPSSlipBC: null, totalPSSlipCC: null, totalPSSlipRC: null, totalPSSlipNC: null, totalPSCardBV: null, totalPSCardRV: null, totalPSCardNV: null, totalPSCardBC: null, totalPSCardCC: null, totalPSCardRC: null, totalPSCardNC: null, totalPSCreditBV: null, totalPSCreditRV: null, totalPSCreditNV: null, totalPSCreditBC: null, totalPSCreditCC: null, totalPSCreditRC: null, totalPSCreditNC: null, totalPWSCashBV: null, totalPWSCashRV: null, totalPWSCashNV: null, totalPWSCashBC: null, totalPWSCashCC: null, totalPWSCashRC: null, totalPWSCashNC: null, totalPWSChequeBV: null, totalPWSChequeRV: null, totalPWSChequeNV: null, totalPWSChequeBC: null, totalPWSChequeCC: null, totalPWSChequeRC: null, totalPWSChequeNC: null, totalPWSSlipBV: null, totalPWSSlipRV: null, totalPWSSlipNV: null, totalPWSSlipBC: null, totalPWSSlipCC: null, totalPWSSlipRC: null, totalPWSSlipNC: null, totalPWSCardBV: null, totalPWSCardRV: null, totalPWSCardNV: null, totalPWSCardBC: null, totalPWSCardCC: null, totalPWSCardRC: null, totalPWSCardNC: null, totalPWSCreditBV: null, totalPWSCreditRV: null, totalPWSCreditNV: null, totalPWSCreditBC: null, totalPWSCreditCC: null, totalPWSCreditRC: null, totalPWSCreditNC: null, totalBHTIssueBV: null, totalBHTIssueRV: null, totalBHTIssueNV: null, totalBHTIssueBC: null, totalBHTIssueRC: null, totalBHTIssueNC: null, totalUnitIssueBV: null, totalUnitIssueRV: null, totalUnitIssueNV: null, totalUnitIssueBC: null, totalUnitIssueRC: null, totalUnitIssueNC: null, saleValuesCash: [], saleValuesCheque: [], saleValuesSlip: [], saleValuesCard: [], saleValuesCredit: [], wholeSaleValuesCash: [], wholeSaleValuesCheque: [], wholeSaleValuesSlip: [], wholeSaleValuesCard: [], wholeSaleValuesCredit: [], bhtIssues: [], unitIssues: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacySaleReportControllerApi: PharmacySaleReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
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
    this.pharmacySaleReportControllerApi.getTotalPSCashCC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCashCC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCashCC', error); },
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
    this.pharmacySaleReportControllerApi.getTotalPSChequeCC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSChequeCC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSChequeCC', error); },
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
    this.pharmacySaleReportControllerApi.getTotalPSSlipCC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSSlipCC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSSlipCC', error); },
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
    this.pharmacySaleReportControllerApi.getTotalPSCardCC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCardCC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCardCC', error); },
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
    this.pharmacySaleReportControllerApi.getTotalPSCreditCC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCreditCC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCreditCC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCreditRC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCreditRC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCreditRC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPSCreditNC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPSCreditNC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPSCreditNC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCashBV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCashBV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCashBV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCashRV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCashRV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCashRV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCashNV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCashNV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCashNV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCashBC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCashBC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCashBC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCashCC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCashCC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCashCC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCashRC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCashRC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCashRC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCashNC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCashNC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCashNC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSChequeBV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSChequeBV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSChequeBV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSChequeRV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSChequeRV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSChequeRV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSChequeNV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSChequeNV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSChequeNV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSChequeBC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSChequeBC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSChequeBC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSChequeCC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSChequeCC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSChequeCC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSChequeRC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSChequeRC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSChequeRC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSChequeNC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSChequeNC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSChequeNC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSSlipBV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSSlipBV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSSlipBV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSSlipRV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSSlipRV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSSlipRV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSSlipNV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSSlipNV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSSlipNV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSSlipBC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSSlipBC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSSlipBC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSSlipCC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSSlipCC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSSlipCC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSSlipRC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSSlipRC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSSlipRC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSSlipNC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSSlipNC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSSlipNC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCardBV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCardBV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCardBV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCardRV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCardRV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCardRV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCardNV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCardNV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCardNV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCardBC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCardBC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCardBC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCardCC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCardCC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCardCC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCardRC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCardRC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCardRC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCardNC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCardNC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCardNC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCreditBV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCreditBV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCreditBV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCreditRV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCreditRV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCreditRV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCreditNV().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCreditNV = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCreditNV', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCreditBC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCreditBC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCreditBC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCreditCC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCreditCC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCreditCC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCreditRC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCreditRC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCreditRC', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPWSCreditNC().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPWSCreditNC = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPWSCreditNC', error); },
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
    this.pharmacySaleReportControllerApi.getWholeSaleValuesCash().subscribe({
      next: (value) => { this.pharmacySaleReportController.wholeSaleValuesCash = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.wholeSaleValuesCash', error); },
    });
    this.pharmacySaleReportControllerApi.getWholeSaleValuesCheque().subscribe({
      next: (value) => { this.pharmacySaleReportController.wholeSaleValuesCheque = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.wholeSaleValuesCheque', error); },
    });
    this.pharmacySaleReportControllerApi.getWholeSaleValuesSlip().subscribe({
      next: (value) => { this.pharmacySaleReportController.wholeSaleValuesSlip = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.wholeSaleValuesSlip', error); },
    });
    this.pharmacySaleReportControllerApi.getWholeSaleValuesCard().subscribe({
      next: (value) => { this.pharmacySaleReportController.wholeSaleValuesCard = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.wholeSaleValuesCard', error); },
    });
    this.pharmacySaleReportControllerApi.getWholeSaleValuesCredit().subscribe({
      next: (value) => { this.pharmacySaleReportController.wholeSaleValuesCredit = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.wholeSaleValuesCredit', error); },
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
