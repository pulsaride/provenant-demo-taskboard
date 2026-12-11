import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ReportsTransferApi } from '../api/reports-transfer.api';

@Component({
  selector: 'app-report-bht-issue-by-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillItemCountsBht()" data-legacy-body>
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
      <input id="fromDepartment" type="text" autocomplete="off" [value]="label_fromDepartment()" (input)="suggest_fromDepartment($any($event.target).value)" (blur)="blur_fromDepartment()" />
      <ul role="listbox" [hidden]="suggestions_fromDepartment().length === 0">@for (suggestion of suggestions_fromDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_fromDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, navigator, pattern -->
      <button type="submit" [disabled]="submitting()">Fill</button>
      <button type="submit" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to reportsTransfer.itemCounts not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class ReportBhtIssueByItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDepartment: [''],
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected reportsTransfer: { fromDate: string | null; toDate: string | null; totalsValue: number | null; marginValue: number | null; discountsValue: number | null; netTotalValues: number | null } = { fromDate: null, toDate: null, totalsValue: null, marginValue: null, discountsValue: null, netTotalValues: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly reportsTransferApi: ReportsTransferApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/report_bht_issue_by_item.xhtml@2957)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportsTransferApi.getFromDate().subscribe({
      next: (value) => { this.reportsTransfer.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('reportsTransfer.fromDate', error); },
    });
    this.reportsTransferApi.getToDate().subscribe({
      next: (value) => { this.reportsTransfer.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('reportsTransfer.toDate', error); },
    });
    this.reportsTransferApi.getTotalsValue().subscribe({
      next: (value) => { this.reportsTransfer.totalsValue = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.totalsValue', error); },
    });
    this.reportsTransferApi.getMarginValue().subscribe({
      next: (value) => { this.reportsTransfer.marginValue = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.marginValue', error); },
    });
    this.reportsTransferApi.getDiscountsValue().subscribe({
      next: (value) => { this.reportsTransfer.discountsValue = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.discountsValue', error); },
    });
    this.reportsTransferApi.getNetTotalValues().subscribe({
      next: (value) => { this.reportsTransfer.netTotalValues = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.netTotalValues', error); },
    });
  }

  protected fillItemCountsBht(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: reportsTransfer.fillItemCountsBht
    // business logic not yet extracted for fillItemCountsBht — see eir::uir's module docs
    console.warn("fillItemCountsBht: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_fromDepartment = signal<readonly Record<string, string>[]>([]);
  protected readonly label_fromDepartment = signal<string>('');

  protected suggest_fromDepartment(text: string): void {
    this.label_fromDepartment.set(text);
    this.form.get('fromDepartment')?.setValue('');
    if (text.length < 1) {
      this.suggestions_fromDepartment.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_fromDepartment.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_fromDepartment(suggestion: Record<string, string>): void {
    this.label_fromDepartment.set(suggestion['label']);
    this.form.get('fromDepartment')?.setValue(suggestion['value']);
    this.suggestions_fromDepartment.set([]);
  }

  protected blur_fromDepartment(): void {
    this.suggestions_fromDepartment.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('fromDepartment')?.value === '') {
      this.label_fromDepartment.set('');
    }
  }
}
