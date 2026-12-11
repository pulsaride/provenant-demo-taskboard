import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InvestigationMonthSummeryOwnControllerSessionApi } from '../api/investigation-month-summery-own-controller-session.api';

@Component({
  selector: 'app-report-lab-by-collection-centre-investigation-count',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createItemNewChanges()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompany" type="text" formControlName="creditCompany" />
      <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to investigationMonthSummeryOwnControllerSession.itemsLab not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
    </form>
  `,
})
export class ReportLabByCollectionCentreInvestigationCountComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    creditCompany: [''],
  });


  protected investigationMonthSummeryOwnControllerSession: { fromDate: string | null; toDate: string | null; countTotal2: number | null; itemValue: number | null } = { fromDate: null, toDate: null, countTotal2: null, itemValue: null };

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
    this.investigationMonthSummeryOwnControllerSessionApi.getCountTotal2().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnControllerSession.countTotal2 = value;  },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnControllerSession.countTotal2', error); },
    });
    this.investigationMonthSummeryOwnControllerSessionApi.getItemValue().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnControllerSession.itemValue = value;  },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnControllerSession.itemValue', error); },
    });
  }

  protected createItemNewChanges(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: investigationMonthSummeryOwnControllerSession.createItemNewChanges
    // business logic not yet extracted for createItemNewChanges — see eir::uir's module docs
    console.warn("createItemNewChanges: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
