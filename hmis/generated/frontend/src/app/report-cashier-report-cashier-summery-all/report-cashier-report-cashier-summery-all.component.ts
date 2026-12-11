import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { CashierReportControllerApi } from '../api/cashier-report-controller.api';
import { CashierReportControllerCalCashierDataCashierRequest, CashierReportControllerCalCashierDataChannelRequest, CashierReportControllerCalCashierDataRequest, CashierReportControllerDownloadAsCashierSummeryExcelRequest, CashierReportControllerExcelLisnerRequest } from '../api/models';

@Component({
  selector: 'app-report-cashier-report-cashier-summery-all',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <span>{{ displayValues.name }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <button type="button" (click)="calCashierData()" [disabled]="submitting()">Process All Bills</button>
      <button type="button" (click)="calCashierDataChannel()" [disabled]="submitting()">Process Channel Bills</button>
      <button type="button" (click)="calCashierDataCashier()" [disabled]="submitting()">Process Other Bills</button>
      <button type="button" (click)="excelLisner()" [disabled]="submitting()">Excel </button>
      <button type="button" (click)="downloadAsCashierSummeryExcel()" [disabled]="submitting()">Excel</button>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to cashierReportController.webUserBillsTotals not emitted: table_attributes_unsupported (columnGroup, subTable) -->
    </form>
  `,
})
export class ReportCashierReportCashierSummeryAllComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string } = { name: '', fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected cashierReportController: { fromDate: string | null; toDate: string | null; finalCashTot: number | null; finalCreditTot: number | null; finalCardTot: number | null; finalChequeTot: number | null; finalSlipTot: number | null } = { fromDate: null, toDate: null, finalCashTot: null, finalCreditTot: null, finalCardTot: null, finalChequeTot: null, finalSlipTot: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly cashierReportControllerApi: CashierReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.cashierReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.cashierReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('cashierReportController.fromDate', error); },
    });
    this.cashierReportControllerApi.getToDate().subscribe({
      next: (value) => { this.cashierReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('cashierReportController.toDate', error); },
    });
    this.cashierReportControllerApi.getFinalCashTot().subscribe({
      next: (value) => { this.cashierReportController.finalCashTot = value;  },
      error: (error: unknown) => { console.error('cashierReportController.finalCashTot', error); },
    });
    this.cashierReportControllerApi.getFinalCreditTot().subscribe({
      next: (value) => { this.cashierReportController.finalCreditTot = value;  },
      error: (error: unknown) => { console.error('cashierReportController.finalCreditTot', error); },
    });
    this.cashierReportControllerApi.getFinalCardTot().subscribe({
      next: (value) => { this.cashierReportController.finalCardTot = value;  },
      error: (error: unknown) => { console.error('cashierReportController.finalCardTot', error); },
    });
    this.cashierReportControllerApi.getFinalChequeTot().subscribe({
      next: (value) => { this.cashierReportController.finalChequeTot = value;  },
      error: (error: unknown) => { console.error('cashierReportController.finalChequeTot', error); },
    });
    this.cashierReportControllerApi.getFinalSlipTot().subscribe({
      next: (value) => { this.cashierReportController.finalSlipTot = value;  },
      error: (error: unknown) => { console.error('cashierReportController.finalSlipTot', error); },
    });
  }

  protected calCashierData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as CashierReportControllerCalCashierDataRequest;
    this.cashierReportControllerApi.calCashierData(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('calCashierData', error);
        this.submitting.set(false);
      },
    });
  }

  protected calCashierDataChannel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as CashierReportControllerCalCashierDataChannelRequest;
    this.cashierReportControllerApi.calCashierDataChannel(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('calCashierDataChannel', error);
        this.submitting.set(false);
      },
    });
  }

  protected calCashierDataCashier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as CashierReportControllerCalCashierDataCashierRequest;
    this.cashierReportControllerApi.calCashierDataCashier(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('calCashierDataCashier', error);
        this.submitting.set(false);
      },
    });
  }

  protected excelLisner(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as CashierReportControllerExcelLisnerRequest;
    this.cashierReportControllerApi.excelLisner(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('excelLisner', error);
        this.submitting.set(false);
      },
    });
  }

  protected downloadAsCashierSummeryExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as CashierReportControllerDownloadAsCashierSummeryExcelRequest;
    this.cashierReportControllerApi.downloadAsCashierSummeryExcel(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('downloadAsCashierSummeryExcel', error);
        this.submitting.set(false);
      },
    });
  }
}
