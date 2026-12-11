import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CashierReportControllerApi } from '../api/cashier-report-controller.api';
import { CashierReportControllerCalCashierDataTotalOnlyCashierRequest, CashierReportControllerCalCashierDataTotalOnlyChannelRequest, CashierReportControllerCalCashierDataTotalOnlyRequest } from '../api/models';

@Component({
  selector: 'app-report-cashier-report-cashier-summery-all-total-only',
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
      <button type="button" (click)="calculateCashierSummeryTotals()" [disabled]="submitting()">Total Income</button>
      <button type="button" (click)="calCashierDataTotalOnlyChannel()" [disabled]="submitting()">Channel Income</button>
      <button type="button" (click)="calCashierDataTotalOnlyCashier()" [disabled]="submitting()">Cashier Income</button>
      <button type="button" (click)="calCashierDataTotalOnly()" [disabled]="submitting()">Excel </button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
      <!-- TODO(widget): p:dataTable bound to cashierReportController.webUserBillsTotals not emitted: table_attributes_unsupported (columnGroup, subTable) -->
    </form>
  `,
})
export class ReportCashierReportCashierSummeryAllTotalOnlyComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected cashierReportController: { fromDate: string | null; toDate: string | null; finalCashTot: number | null; finalCreditTot: number | null; finalCardTot: number | null; finalChequeTot: number | null; finalSlipTot: number | null } = { fromDate: null, toDate: null, finalCashTot: null, finalCreditTot: null, finalCardTot: null, finalChequeTot: null, finalSlipTot: null };

  constructor(
    private readonly fb: FormBuilder,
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

  protected calculateCashierSummeryTotals(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cashierReportControllerApi.calculateCashierSummeryTotals().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('calculateCashierSummeryTotals', error);
        this.submitting.set(false);
      },
    });
  }

  protected calCashierDataTotalOnlyChannel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as CashierReportControllerCalCashierDataTotalOnlyChannelRequest;
    this.cashierReportControllerApi.calCashierDataTotalOnlyChannel(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('calCashierDataTotalOnlyChannel', error);
        this.submitting.set(false);
      },
    });
  }

  protected calCashierDataTotalOnlyCashier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as CashierReportControllerCalCashierDataTotalOnlyCashierRequest;
    this.cashierReportControllerApi.calCashierDataTotalOnlyCashier(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('calCashierDataTotalOnlyCashier', error);
        this.submitting.set(false);
      },
    });
  }

  protected calCashierDataTotalOnly(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as CashierReportControllerCalCashierDataTotalOnlyRequest;
    this.cashierReportControllerApi.calCashierDataTotalOnly(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('calCashierDataTotalOnly', error);
        this.submitting.set(false);
      },
    });
  }
}
