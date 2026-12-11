import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InvestigationMonthSummeryOwnControllerSessionApi } from '../api/investigation-month-summery-own-controller-session.api';

@Component({
  selector: 'app-report-lab-by-reported-institution',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createInvestigationMonthEndSummeryCountsFilteredByReportedInstitution()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to reportedInstitution not emitted: widget_attributes_unsupported (rendered) -->
      <button type="submit" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:dataTable bound to investigationMonthSummeryOwnControllerSession.items not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-info event=action) bound to offset:2431: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ReportLabByReportedInstitutionComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected investigationMonthSummeryOwnControllerSession: { fromDate: string | null; toDate: string | null; totalCount: number | null } = { fromDate: null, toDate: null, totalCount: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly investigationMonthSummeryOwnControllerSessionApi: InvestigationMonthSummeryOwnControllerSessionApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.investigationMonthSummeryOwnControllerSessionApi.getFromDate().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnControllerSession.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnControllerSession.fromDate', error); },
    });
    this.investigationMonthSummeryOwnControllerSessionApi.getToDate().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnControllerSession.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnControllerSession.toDate', error); },
    });
    this.investigationMonthSummeryOwnControllerSessionApi.getTotalCount().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnControllerSession.totalCount = value;  },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnControllerSession.totalCount', error); },
    });
  }

  protected createInvestigationMonthEndSummeryCountsFilteredByReportedInstitution(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: investigationMonthSummeryOwnControllerSession.createInvestigationMonthEndSummeryCountsFilteredByReportedInstitution
    // business logic not yet extracted for createInvestigationMonthEndSummeryCountsFilteredByReportedInstitution — see eir::uir's module docs
    console.warn("createInvestigationMonthEndSummeryCountsFilteredByReportedInstitution: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
