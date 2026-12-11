import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CashierReportControllerApi } from '../api/cashier-report-controller.api';
import { CommonReportApi } from '../api/common-report.api';
import { CashierReportControllerCalCashierDataTotalOnlyRequest } from '../api/models';

@Component({
  selector: 'app-report-cashier-summery-all-total-only-by-reciptno',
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
      <button type="button" (click)="calCashierDataTotalOnly()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="calCashierDataTotalOnlyUsingReciptNo()" [disabled]="submitting()">Excel </button>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.fromReciptNo }}</span>
      <span>{{ displayValues.toReciptNo }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromReciptNo" type="text" formControlName="fromReciptNo" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toReciptNo" type="text" formControlName="toReciptNo" />
      <!-- TODO(widget): p:dataTable bound to cashierReportController.webUserBillsTotals not emitted: table_attributes_unsupported (columnGroup, subTable) -->
    </form>
  `,
})
export class ReportCashierSummeryAllTotalOnlyByReciptnoComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromReciptNo: string; toReciptNo: string } = { name: '', fromReciptNo: '', toReciptNo: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromReciptNo: [''],
    toReciptNo: [''],
  });


  protected cashierReportController: { finalCashTot: number | null; finalCreditTot: number | null; finalCardTot: number | null; finalChequeTot: number | null; finalSlipTot: number | null } = { finalCashTot: null, finalCreditTot: null, finalCardTot: null, finalChequeTot: null, finalSlipTot: null };

  protected commonReport: { fromReciptNo: string | null; toReciptNo: string | null } = { fromReciptNo: null, toReciptNo: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly cashierReportControllerApi: CashierReportControllerApi,
    private readonly commonReportApi: CommonReportApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.commonReportApi.getFromReciptNo().subscribe({
      next: (value) => { this.commonReport.fromReciptNo = value; if (value != null) { this.form.patchValue({ fromReciptNo: value }); } },
      error: (error: unknown) => { console.error('commonReport.fromReciptNo', error); },
    });
    this.commonReportApi.getToReciptNo().subscribe({
      next: (value) => { this.commonReport.toReciptNo = value; if (value != null) { this.form.patchValue({ toReciptNo: value }); } },
      error: (error: unknown) => { console.error('commonReport.toReciptNo', error); },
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

  protected calCashierDataTotalOnly(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: cashierReportController.calCashierDataTotalOnly
    // business logic not yet extracted for calCashierDataTotalOnly — see eir::uir's module docs
    console.warn("calCashierDataTotalOnly: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected calCashierDataTotalOnlyUsingReciptNo(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cashierReportControllerApi.calCashierDataTotalOnlyUsingReciptNo().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('calCashierDataTotalOnlyUsingReciptNo', error);
        this.submitting.set(false);
      },
    });
  }
}
