import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { CommonReportApi } from '../api/common-report.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { CommonReportPharmacyCashBilledBillsView, CommonReportPharmacyCashCancelBillsView, CommonReportPharmacyCashReturnbillView, CommonReportPharmacyCreditBilledBillsView, CommonReportPharmacyCreditCancelBillsView, CommonReportPharmacyCreditReturnbillView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-summery-all',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fetchPharmacySummeryAll()" data-legacy-body>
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ins" type="text" formControlName="ins" />
      <!-- TODO(widget-attributes): attributes bound to ins not reproduced: validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: validation_message:requiredMessage -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <div>
        <label>Cash Bill</label>
        <br>
        <label>From </label>
        &#160;
        <span>{{ displayValues.fromDate }}</span>
        <label>To </label>
        &#160;
        <span>{{ displayValues.toDate }}</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>Bill No</th>
            <th>Created At</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          @for (ca of commonReport.pharmacyCashBilledBills; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCashBilledBills not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCashBilledBills not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCashBilledBills not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
        <tfoot>
          <tr>
            <td></td>
            <td></td>
            <td>
              <span>{{ displayValues.pharmacyCashBilledBillTotals }}</span>
            </td>
          </tr>
        </tfoot>
      </table>
      <div>
        <label>Cash Cancel Bills</label>
      </div>
      <table>
        <thead>
          <tr>
            <th>Bill No</th>
            <th>Created At</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          @for (cac of commonReport.pharmacyCashCancelBills; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCashCancelBills not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCashCancelBills not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCashCancelBills not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
        <tfoot>
          <tr>
            <td></td>
            <td></td>
            <td>
              <span>{{ displayValues.pharmacyCashCancelBillTotals }}</span>
            </td>
          </tr>
        </tfoot>
      </table>
      <div>
        <label>Cash Refund Bills</label>
      </div>
      <table>
        <thead>
          <tr>
            <th>Bill No</th>
            <th>Created At</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          @for (car of commonReport.pharmacyCashReturnbill; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCashReturnbill not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCashReturnbill not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCashReturnbill not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
        <tfoot>
          <tr>
            <td></td>
            <td></td>
            <td>
              <span>{{ displayValues.pharmacyCashReturnbillTotals }}</span>
            </td>
          </tr>
        </tfoot>
      </table>
      <div>
        <label>Credit Bill</label>
      </div>
      <table>
        <thead>
          <tr>
            <th>Bill No</th>
            <th>Created At</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          @for (ce of commonReport.pharmacyCreditBilledBills; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCreditBilledBills not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCreditBilledBills not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCreditBilledBills not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
        <tfoot>
          <tr>
            <td></td>
            <td></td>
            <td>
              <span>{{ displayValues.pharmacyCreditBilledBillTotals }}</span>
            </td>
          </tr>
        </tfoot>
      </table>
      <div>
        <label>Credit Cancel Bills</label>
      </div>
      <table>
        <thead>
          <tr>
            <th>Bill No</th>
            <th>Created At</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          @for (cec of commonReport.pharmacyCreditCancelBills; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCreditCancelBills not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCreditCancelBills not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCreditCancelBills not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
        <tfoot>
          <tr>
            <td></td>
            <td></td>
            <td>
              <span>{{ displayValues.pharmacyCreditCancelBillTotals }}</span>
            </td>
          </tr>
        </tfoot>
      </table>
      <div>
        <label>Credit Refund Bills</label>
      </div>
      <table>
        <thead>
          <tr>
            <th>Bill No</th>
            <th>Created At</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          @for (cer of commonReport.pharmacyCreditReturnbill; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCreditReturnbill not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCreditReturnbill not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.pharmacyCreditReturnbill not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
        <tfoot>
          <tr>
            <td></td>
            <td></td>
            <td>
              <span>{{ displayValues.pharmacyCreditReturnbillTotals }}</span>
            </td>
          </tr>
        </tfoot>
      </table>
      <!-- TODO(widget): p:dataTable bound to commonReport.pharmacyBhtIssueBilledBills not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to commonReport.pharmacyUnitIssueBilledBills not emitted: endpoint_not_available -->
      <span>{{ displayValues.pharmacyBhtIssueBilledBillTotals }}</span>
      <span>{{ displayValues.pharmacyUnitIssueBilledBillTotals }}</span>
    </form>
  `,
})
export class PharmacyReportSummeryAllComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; pharmacyCashBilledBillTotals: number; pharmacyCashCancelBillTotals: number; pharmacyCashReturnbillTotals: number; pharmacyCreditBilledBillTotals: number; pharmacyCreditCancelBillTotals: number; pharmacyCreditReturnbillTotals: number; pharmacyBhtIssueBilledBillTotals: number; pharmacyUnitIssueBilledBillTotals: number } = { fromDate: '', toDate: '', pharmacyCashBilledBillTotals: 0, pharmacyCashCancelBillTotals: 0, pharmacyCashReturnbillTotals: 0, pharmacyCreditBilledBillTotals: 0, pharmacyCreditCancelBillTotals: 0, pharmacyCreditReturnbillTotals: 0, pharmacyBhtIssueBilledBillTotals: 0, pharmacyUnitIssueBilledBillTotals: 0 };
  protected readonly form = this.fb.nonNullable.group({
    ins: ['', [Validators.required]],
    department: ['', [Validators.required]],
  });


  protected commonReport: { fromDate: string | null; toDate: string | null; pharmacyCashBilledBillTotals: number | null; pharmacyCashCancelBillTotals: number | null; pharmacyCashReturnbillTotals: number | null; pharmacyCreditBilledBillTotals: number | null; pharmacyCreditCancelBillTotals: number | null; pharmacyCreditReturnbillTotals: number | null; pharmacyBhtIssueBilledBillTotals: number | null; pharmacyUnitIssueBilledBillTotals: number | null; pharmacyCashBilledBills: CommonReportPharmacyCashBilledBillsView[]; pharmacyCashCancelBills: CommonReportPharmacyCashCancelBillsView[]; pharmacyCashReturnbill: CommonReportPharmacyCashReturnbillView[]; pharmacyCreditBilledBills: CommonReportPharmacyCreditBilledBillsView[]; pharmacyCreditCancelBills: CommonReportPharmacyCreditCancelBillsView[]; pharmacyCreditReturnbill: CommonReportPharmacyCreditReturnbillView[] } = { fromDate: null, toDate: null, pharmacyCashBilledBillTotals: null, pharmacyCashCancelBillTotals: null, pharmacyCashReturnbillTotals: null, pharmacyCreditBilledBillTotals: null, pharmacyCreditCancelBillTotals: null, pharmacyCreditReturnbillTotals: null, pharmacyBhtIssueBilledBillTotals: null, pharmacyUnitIssueBilledBillTotals: null, pharmacyCashBilledBills: [], pharmacyCashCancelBills: [], pharmacyCashReturnbill: [], pharmacyCreditBilledBills: [], pharmacyCreditCancelBills: [], pharmacyCreditReturnbill: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly commonReportApi: CommonReportApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.commonReportApi.getFromDate().subscribe({
      next: (value) => { this.commonReport.fromDate = value; /* TODO(read): scalar_control_not_proven: commonReport.fromDate */ },
      error: (error: unknown) => { console.error('commonReport.fromDate', error); },
    });
    this.commonReportApi.getToDate().subscribe({
      next: (value) => { this.commonReport.toDate = value; /* TODO(read): scalar_control_not_proven: commonReport.toDate */ },
      error: (error: unknown) => { console.error('commonReport.toDate', error); },
    });
    this.commonReportApi.getPharmacyCashBilledBillTotals().subscribe({
      next: (value) => { this.commonReport.pharmacyCashBilledBillTotals = value;  },
      error: (error: unknown) => { console.error('commonReport.pharmacyCashBilledBillTotals', error); },
    });
    this.commonReportApi.getPharmacyCashCancelBillTotals().subscribe({
      next: (value) => { this.commonReport.pharmacyCashCancelBillTotals = value;  },
      error: (error: unknown) => { console.error('commonReport.pharmacyCashCancelBillTotals', error); },
    });
    this.commonReportApi.getPharmacyCashReturnbillTotals().subscribe({
      next: (value) => { this.commonReport.pharmacyCashReturnbillTotals = value;  },
      error: (error: unknown) => { console.error('commonReport.pharmacyCashReturnbillTotals', error); },
    });
    this.commonReportApi.getPharmacyCreditBilledBillTotals().subscribe({
      next: (value) => { this.commonReport.pharmacyCreditBilledBillTotals = value;  },
      error: (error: unknown) => { console.error('commonReport.pharmacyCreditBilledBillTotals', error); },
    });
    this.commonReportApi.getPharmacyCreditCancelBillTotals().subscribe({
      next: (value) => { this.commonReport.pharmacyCreditCancelBillTotals = value;  },
      error: (error: unknown) => { console.error('commonReport.pharmacyCreditCancelBillTotals', error); },
    });
    this.commonReportApi.getPharmacyCreditReturnbillTotals().subscribe({
      next: (value) => { this.commonReport.pharmacyCreditReturnbillTotals = value;  },
      error: (error: unknown) => { console.error('commonReport.pharmacyCreditReturnbillTotals', error); },
    });
    this.commonReportApi.getPharmacyBhtIssueBilledBillTotals().subscribe({
      next: (value) => { this.commonReport.pharmacyBhtIssueBilledBillTotals = value;  },
      error: (error: unknown) => { console.error('commonReport.pharmacyBhtIssueBilledBillTotals', error); },
    });
    this.commonReportApi.getPharmacyUnitIssueBilledBillTotals().subscribe({
      next: (value) => { this.commonReport.pharmacyUnitIssueBilledBillTotals = value;  },
      error: (error: unknown) => { console.error('commonReport.pharmacyUnitIssueBilledBillTotals', error); },
    });
    this.commonReportApi.getPharmacyCashBilledBills().subscribe({
      next: (value) => { this.commonReport.pharmacyCashBilledBills = value;  },
      error: (error: unknown) => { console.error('commonReport.pharmacyCashBilledBills', error); },
    });
    this.commonReportApi.getPharmacyCashCancelBills().subscribe({
      next: (value) => { this.commonReport.pharmacyCashCancelBills = value;  },
      error: (error: unknown) => { console.error('commonReport.pharmacyCashCancelBills', error); },
    });
    this.commonReportApi.getPharmacyCashReturnbill().subscribe({
      next: (value) => { this.commonReport.pharmacyCashReturnbill = value;  },
      error: (error: unknown) => { console.error('commonReport.pharmacyCashReturnbill', error); },
    });
    this.commonReportApi.getPharmacyCreditBilledBills().subscribe({
      next: (value) => { this.commonReport.pharmacyCreditBilledBills = value;  },
      error: (error: unknown) => { console.error('commonReport.pharmacyCreditBilledBills', error); },
    });
    this.commonReportApi.getPharmacyCreditCancelBills().subscribe({
      next: (value) => { this.commonReport.pharmacyCreditCancelBills = value;  },
      error: (error: unknown) => { console.error('commonReport.pharmacyCreditCancelBills', error); },
    });
    this.commonReportApi.getPharmacyCreditReturnbill().subscribe({
      next: (value) => { this.commonReport.pharmacyCreditReturnbill = value;  },
      error: (error: unknown) => { console.error('commonReport.pharmacyCreditReturnbill', error); },
    });
  }

  protected fetchPharmacySummeryAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: commonReport.fetchPharmacySummeryAll
    // business logic not yet extracted for fetchPharmacySummeryAll — see eir::uir's module docs
    console.warn("fetchPharmacySummeryAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }
}
