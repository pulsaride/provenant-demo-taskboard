import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InvestigationMonthSummeryOwnControllerSessionApi } from '../api/investigation-month-summery-own-controller-session.api';

@Component({
  selector: 'app-turn-over-time',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createInvestigationTurnoverTime()" data-legacy-body>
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
      <select id="summeryType" formControlName="summeryType">
        <option value="1">All Bill Types</option>
        <option value="2">Collecting Center Bill</option>
        <option value="3">OPD Bill</option>
        <option value="4">Inward Bill</option>
        <option value="5">OPD + Inward Bill</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to summeryType not reproduced: class -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: entity_converter_not_proven:converter_attribute (converter) -->
      <!-- TODO(widget): au:department bound to department not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <span>{{ displayValues.totalCount }}</span>
    </form>
  `,
})
export class TurnOverTimeComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalCount: number } = { totalCount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    summeryType: [''],
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected investigationMonthSummeryOwnControllerSession: { summeryType: string | null; fromDate: string | null; toDate: string | null; totalCount: number | null } = { summeryType: null, fromDate: null, toDate: null, totalCount: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly investigationMonthSummeryOwnControllerSessionApi: InvestigationMonthSummeryOwnControllerSessionApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.investigationMonthSummeryOwnControllerSessionApi.getSummeryType().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnControllerSession.summeryType = value; if (value != null) { this.form.patchValue({ summeryType: value }); } },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnControllerSession.summeryType', error); },
    });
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

  protected createInvestigationTurnoverTime(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: investigationMonthSummeryOwnControllerSession.createInvestigationTurnoverTime
    // business logic not yet extracted for createInvestigationTurnoverTime — see eir::uir's module docs
    console.warn("createInvestigationTurnoverTime: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
