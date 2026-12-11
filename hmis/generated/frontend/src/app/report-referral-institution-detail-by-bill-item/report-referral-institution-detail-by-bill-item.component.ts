import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonReportApi } from '../api/common-report.api';
import { ItemControllerApi } from '../api/item-controller.api';

@Component({
  selector: 'app-report-referral-institution-detail-by-bill-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillInstitutionReferralBillItems()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="referenceInstitution" type="text" formControlName="referenceInstitution" />
      <!-- TODO(widget-attributes): attributes bound to referenceInstitution not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="referenceItem" type="text" autocomplete="off" [value]="label_referenceItem()" (input)="suggest_referenceItem($any($event.target).value)" (blur)="blur_referenceItem()" />
      <ul role="listbox" [hidden]="suggestions_referenceItem().length === 0">@for (suggestion of suggestions_referenceItem(); track suggestion['value']) {<li role="option" (mousedown)="pick_referenceItem(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to referenceItem not reproduced: autocomplete_columns_not_carried, class, inputStyleClass, widgetVar -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to commonReport.referralBillItems not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class ReportReferralInstitutionDetailByBillItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    referenceInstitution: [''],
    referenceItem: [''],
  });


  protected commonReport: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly commonReportApi: CommonReportApi,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.commonReportApi.getFromDate().subscribe({
      next: (value) => { this.commonReport.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.fromDate', error); },
    });
    this.commonReportApi.getToDate().subscribe({
      next: (value) => { this.commonReport.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.toDate', error); },
    });
  }

  protected fillInstitutionReferralBillItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: commonReport.fillInstitutionReferralBillItems
    // business logic not yet extracted for fillInstitutionReferralBillItems — see eir::uir's module docs
    console.warn("fillInstitutionReferralBillItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_referenceItem = signal<readonly Record<string, string>[]>([]);
  protected readonly label_referenceItem = signal<string>('');

  protected suggest_referenceItem(text: string): void {
    this.label_referenceItem.set(text);
    this.form.get('referenceItem')?.setValue('');
    if (text.length < 1) {
      this.suggestions_referenceItem.set([]);
      return;
    }
    this.itemControllerApi.getCompleteOpdItemsByNamesAndCode({ query: text }).subscribe({
      next: (list) => this.suggestions_referenceItem.set(list ?? []),
      error: (error: unknown) => console.error('completeOpdItemsByNamesAndCode', error),
    });
  }

  protected pick_referenceItem(suggestion: Record<string, string>): void {
    this.label_referenceItem.set(suggestion['label']);
    this.form.get('referenceItem')?.setValue(suggestion['value']);
    this.suggestions_referenceItem.set([]);
  }

  protected blur_referenceItem(): void {
    this.suggestions_referenceItem.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('referenceItem')?.value === '') {
      this.label_referenceItem.set('');
    }
  }
}
