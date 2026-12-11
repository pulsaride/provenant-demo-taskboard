import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CategoryControllerApi } from '../api/category-controller.api';
import { ServiceSummeryApi } from '../api/service-summery.api';

@Component({
  selector: 'app-report-opd-investigation-summery-by-category',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createInvestigationCategorySummery()" data-legacy-body>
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="category" type="text" autocomplete="off" [value]="label_category()" (input)="suggest_category($any($event.target).value)" (blur)="blur_category()" />
      <ul role="listbox" [hidden]="suggestions_category().length === 0">@for (suggestion of suggestions_category(); track suggestion['value']) {<li role="option" (mousedown)="pick_category(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="credit" type="checkbox" formControlName="credit" />
      <!-- TODO(widget-attributes): attributes bound to credit not reproduced: class -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <button type="submit" [disabled]="submitting()">Excel </button>
      <button type="submit" [disabled]="submitting()">PDF </button>
      <!-- TODO(widget): p:dataTable bound to serviceSummery.billItemWithFees not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
    </form>
  `,
})
export class ReportOpdInvestigationSummeryByCategoryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    category: [''],
    credit: [false],
  });


  protected serviceSummery: { fromDate: string | null; toDate: string | null; credit: boolean | null; proFeeTotal: number | null; value: number | null } = { fromDate: null, toDate: null, credit: null, proFeeTotal: null, value: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly categoryControllerApi: CategoryControllerApi,
    private readonly serviceSummeryApi: ServiceSummeryApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.serviceSummeryApi.getFromDate().subscribe({
      next: (value) => { this.serviceSummery.fromDate = value; /* TODO(read): scalar_control_not_proven: serviceSummery.fromDate */ },
      error: (error: unknown) => { console.error('serviceSummery.fromDate', error); },
    });
    this.serviceSummeryApi.getToDate().subscribe({
      next: (value) => { this.serviceSummery.toDate = value; /* TODO(read): scalar_control_not_proven: serviceSummery.toDate */ },
      error: (error: unknown) => { console.error('serviceSummery.toDate', error); },
    });
    this.serviceSummeryApi.getCredit().subscribe({
      next: (value) => { this.serviceSummery.credit = value; /* TODO(read): scalar_control_not_proven: serviceSummery.credit */ },
      error: (error: unknown) => { console.error('serviceSummery.credit', error); },
    });
    this.serviceSummeryApi.getProFeeTotal().subscribe({
      next: (value) => { this.serviceSummery.proFeeTotal = value;  },
      error: (error: unknown) => { console.error('serviceSummery.proFeeTotal', error); },
    });
    this.serviceSummeryApi.getValue().subscribe({
      next: (value) => { this.serviceSummery.value = value;  },
      error: (error: unknown) => { console.error('serviceSummery.value', error); },
    });
  }

  protected createInvestigationCategorySummery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: serviceSummery.createInvestigationCategorySummery
    // business logic not yet extracted for createInvestigationCategorySummery — see eir::uir's module docs
    console.warn("createInvestigationCategorySummery: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_category = signal<readonly Record<string, string>[]>([]);
  protected readonly label_category = signal<string>('');

  protected suggest_category(text: string): void {
    this.label_category.set(text);
    this.form.get('category')?.setValue('');
    if (text.length < 1) {
      this.suggestions_category.set([]);
      return;
    }
    this.categoryControllerApi.getCompleteInvestigationCategory({ query: text }).subscribe({
      next: (list) => this.suggestions_category.set(list ?? []),
      error: (error: unknown) => console.error('completeInvestigationCategory', error),
    });
  }

  protected pick_category(suggestion: Record<string, string>): void {
    this.label_category.set(suggestion['label']);
    this.form.get('category')?.setValue(suggestion['value']);
    this.suggestions_category.set([]);
  }

  protected blur_category(): void {
    this.suggestions_category.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('category')?.value === '') {
      this.label_category.set('');
    }
  }
}
