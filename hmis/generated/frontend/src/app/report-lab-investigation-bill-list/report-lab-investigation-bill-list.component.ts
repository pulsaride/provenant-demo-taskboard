import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InvestigationMonthSummeryOwnControllerSessionApi } from '../api/investigation-month-summery-own-controller-session.api';
import { BillType, InvestigationMonthSummeryOwnControllerSessionBilllistTotalView } from '../api/models';

@Component({
  selector: 'app-report-lab-investigation-bill-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createInvestigationTable()" data-legacy-body>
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
      <select id="billType" formControlName="billType">
        <option [ngValue]="null">Select BillType</option>
        @for (item of billTypeByInvestigationOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to billType not reproduced: autoWidth, class -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to investigationMonthSummeryOwnControllerSession.billedBills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to investigationMonthSummeryOwnControllerSession.cancelledBills not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to investigationMonthSummeryOwnControllerSession.refundedBills not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class ReportLabInvestigationBillListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly billTypeByInvestigationOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected investigationMonthSummeryOwnControllerSession: { fromDate: string | null; toDate: string | null; billType: BillType | null; billTypeByInvestigation: Record<string, string>[]; billlistTotal: InvestigationMonthSummeryOwnControllerSessionBilllistTotalView | null } = { fromDate: null, toDate: null, billType: null, billTypeByInvestigation: [], billlistTotal: null };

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
    this.investigationMonthSummeryOwnControllerSessionApi.getBillType().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnControllerSession.billType = value;  },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnControllerSession.billType', error); },
    });
    this.investigationMonthSummeryOwnControllerSessionApi.getBillTypeByInvestigation().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnControllerSession.billTypeByInvestigation = value;  },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnControllerSession.billTypeByInvestigation', error); },
    });
    this.investigationMonthSummeryOwnControllerSessionApi.getBilllistTotal().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnControllerSession.billlistTotal = value;  },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnControllerSession.billlistTotal', error); },
    });
    this.investigationMonthSummeryOwnControllerSessionApi.getBillTypeByInvestigation().subscribe({
      next: (value) => { this.billTypeByInvestigationOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnControllerSession.billTypeByInvestigation items', error); },
    });
  }

  protected createInvestigationTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationMonthSummeryOwnControllerSessionApi.createInvestigationTable().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createInvestigationTable', error);
        this.submitting.set(false);
      },
    });
  }
}
