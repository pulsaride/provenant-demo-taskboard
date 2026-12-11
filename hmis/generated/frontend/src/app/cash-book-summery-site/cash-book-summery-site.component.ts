import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CashBookEntryControllerApi } from '../api/cash-book-entry-controller.api';

@Component({
  selector: 'app-cash-book-summery-site',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="generateDailyCashbookSummary()" data-legacy-body>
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <button type="submit" class="ui-button-warning" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): h:dataTable bound to cashBookEntryController.dates not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to cashBookEntryController.sitesGroupedIntoInstitutionses not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to cashBookEntryController.sitesGroupedIntoInstitutionses not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to cashBookEntryController.sitesGroupedIntoInstitutionses not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to cashBookEntryController.sitesGroupedIntoInstitutionses not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to cashBookEntryController.dates not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to cashBookEntryController.dates not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class CashBookSummerySiteComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected cashBookEntryController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly cashBookEntryControllerApi: CashBookEntryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.cashBookEntryControllerApi.getFromDate().subscribe({
      next: (value) => { this.cashBookEntryController.fromDate = value; /* TODO(read): scalar_control_not_proven: cashBookEntryController.fromDate */ },
      error: (error: unknown) => { console.error('cashBookEntryController.fromDate', error); },
    });
    this.cashBookEntryControllerApi.getToDate().subscribe({
      next: (value) => { this.cashBookEntryController.toDate = value; /* TODO(read): scalar_control_not_proven: cashBookEntryController.toDate */ },
      error: (error: unknown) => { console.error('cashBookEntryController.toDate', error); },
    });
  }

  protected generateDailyCashbookSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: cashBookEntryController.generateDailyCashbookSummary
    // business logic not yet extracted for generateDailyCashbookSummary — see eir::uir's module docs
    console.warn("generateDailyCashbookSummary: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
