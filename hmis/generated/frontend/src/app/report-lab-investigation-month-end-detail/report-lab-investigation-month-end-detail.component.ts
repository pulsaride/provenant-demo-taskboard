import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { InvestigationMonthSummeryOwnControllerApi } from '../api/investigation-month-summery-own-controller.api';
import { InvestigationMonthSummeryOwnControllerExportInvestigationReportToExcelRequest, InvestigationMonthSummeryOwnControllerProcessInvestigationMonthEndDetailRequest } from '../api/models';

@Component({
  selector: 'app-report-lab-investigation-month-end-detail',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, navigator, pattern -->
      <button type="button" class="ui-button-success" (click)="processInvestigationMonthEndDetail()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="exportInvestigationReportToExcel()" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to investigationMonthSummeryOwnController.bundle.bundles not emitted: table_attributes_unsupported (subTable) -->
    </form>
  `,
})
export class ReportLabInvestigationMonthEndDetailComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected investigationMonthSummeryOwnController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly investigationMonthSummeryOwnControllerApi: InvestigationMonthSummeryOwnControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.investigationMonthSummeryOwnControllerApi.getFromDate().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnController.fromDate', error); },
    });
    this.investigationMonthSummeryOwnControllerApi.getToDate().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnController.toDate', error); },
    });
  }

  protected processInvestigationMonthEndDetail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as InvestigationMonthSummeryOwnControllerProcessInvestigationMonthEndDetailRequest;
    this.investigationMonthSummeryOwnControllerApi.processInvestigationMonthEndDetail(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('processInvestigationMonthEndDetail', error);
        this.submitting.set(false);
      },
    });
  }

  protected exportInvestigationReportToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as InvestigationMonthSummeryOwnControllerExportInvestigationReportToExcelRequest;
    this.investigationMonthSummeryOwnControllerApi.exportInvestigationReportToExcel(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('exportInvestigationReportToExcel', error);
        this.submitting.set(false);
      },
    });
  }
}
