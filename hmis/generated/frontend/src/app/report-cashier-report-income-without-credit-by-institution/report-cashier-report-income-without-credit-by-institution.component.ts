import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InstitutionLabSumeryControllerApi } from '../api/institution-lab-sumery-controller.api';
import { InstitutionLabSumeryControllerString1Value1sView } from '../api/models';

@Component({
  selector: 'app-report-cashier-report-income-without-credit-by-institution',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createLabBillsWithoutOwn()" data-legacy-body>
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
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Select Institution</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autoWidth, class, validation_message:requiredMessage -->
      <!-- TODO(widget): au:department bound to department not emitted: widget_not_proven -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to institutionLabSumeryController.bills not emitted: table_attributes_unsupported (column:headerText, sortBy) -->
      <table>
        <tbody>
          @for (sv of institutionLabSumeryController.string1Value1s; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to institutionLabSumeryController.string1Value1s not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to institutionLabSumeryController.string1Value1s not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
    </form>
  `,
})
export class ReportCashierReportIncomeWithoutCreditByInstitutionComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected institutionLabSumeryController: { fromDate: string | null; toDate: string | null; string1Value1s: InstitutionLabSumeryControllerString1Value1sView[] } = { fromDate: null, toDate: null, string1Value1s: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly institutionLabSumeryControllerApi: InstitutionLabSumeryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.institutionLabSumeryControllerApi.getFromDate().subscribe({
      next: (value) => { this.institutionLabSumeryController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('institutionLabSumeryController.fromDate', error); },
    });
    this.institutionLabSumeryControllerApi.getToDate().subscribe({
      next: (value) => { this.institutionLabSumeryController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('institutionLabSumeryController.toDate', error); },
    });
    this.institutionLabSumeryControllerApi.getString1Value1s().subscribe({
      next: (value) => { this.institutionLabSumeryController.string1Value1s = value;  },
      error: (error: unknown) => { console.error('institutionLabSumeryController.string1Value1s', error); },
    });
  }

  protected createLabBillsWithoutOwn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: institutionLabSumeryController.createLabBillsWithoutOwn
    // business logic not yet extracted for createLabBillsWithoutOwn — see eir::uir's module docs
    console.warn("createLabBillsWithoutOwn: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
