import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CreditSummeryControllerApi } from '../api/credit-summery-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { CreditSummeryControllerVatTableOpdCreditView } from '../api/models';

@Component({
  selector: 'app-report-opd-daily-summery-credit-department',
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
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="item" type="text" autocomplete="off" [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to item not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <button type="button" (click)="createDailyCashTable()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="exportToExcel()" [disabled]="submitting()">Export to Excel</button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): ui:repeat bound to creditSummeryController.dailyCashSummery not emitted: endpoint_not_available -->
      @for (sm of creditSummeryController.vatTableOpdCredit; track $index) {
        <tr class="grand-total-row">
          <td colspan="4">{{ sm.string }}</td>
          <td style="text-align:right;"><!-- TODO(ui_text): cell_value_type_not_proven:double --></td>
        </tr>
      }
    </form>
  `,
})
export class ReportOpdDailySummeryCreditDepartmentComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    institution: [''],
    item: [''],
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected creditSummeryController: { fromDate: string | null; toDate: string | null; vatTableOpdCredit: CreditSummeryControllerVatTableOpdCreditView[] } = { fromDate: null, toDate: null, vatTableOpdCredit: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly creditSummeryControllerApi: CreditSummeryControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.creditSummeryControllerApi.getFromDate().subscribe({
      next: (value) => { this.creditSummeryController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('creditSummeryController.fromDate', error); },
    });
    this.creditSummeryControllerApi.getToDate().subscribe({
      next: (value) => { this.creditSummeryController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('creditSummeryController.toDate', error); },
    });
    this.creditSummeryControllerApi.getVatTableOpdCredit().subscribe({
      next: (value) => { this.creditSummeryController.vatTableOpdCredit = value;  },
      error: (error: unknown) => { console.error('creditSummeryController.vatTableOpdCredit', error); },
    });
  }

  protected createDailyCashTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: creditSummeryController.createDailyCashTable
    // business logic not yet extracted for createDailyCashTable — see eir::uir's module docs
    console.warn("createDailyCashTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: creditSummeryController.exportToExcel
    // business logic not yet extracted for exportToExcel — see eir::uir's module docs
    console.warn("exportToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_item = signal<readonly Record<string, string>[]>([]);
  protected readonly label_item = signal<string>('');

  protected suggest_item(text: string): void {
    this.label_item.set(text);
    this.form.get('item')?.setValue('');
    if (text.length < 1) {
      this.suggestions_item.set([]);
      return;
    }
    this.itemControllerApi.getCompleteService({ query: text }).subscribe({
      next: (list) => this.suggestions_item.set(list ?? []),
      error: (error: unknown) => console.error('completeService', error),
    });
  }

  protected pick_item(suggestion: Record<string, string>): void {
    this.label_item.set(suggestion['label']);
    this.form.get('item')?.setValue(suggestion['value']);
    this.suggestions_item.set([]);
  }

  protected blur_item(): void {
    this.suggestions_item.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('item')?.value === '') {
      this.label_item.set('');
    }
  }
}
