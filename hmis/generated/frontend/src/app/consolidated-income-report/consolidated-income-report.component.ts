import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConsolidatedIncomeReportControllerApi } from '../api/consolidated-income-report-controller.api';
import { ConsolidatedIncomeReportControllerCollectingCentreRowsView, ConsolidatedIncomeReportControllerProcessReportRequest, ConsolidatedIncomeReportControllerServiceRowsView, ConsolidatedIncomeReportControllerWardRowsView } from '../api/models';

@Component({
  selector: 'app-consolidated-income-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processReport()" data-legacy-body>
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
      <label for="fromDate" class="d-block mb-2">From</label>
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <label for="toDate" class="d-block mb-2">To</label>
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, pattern -->
      <button type="submit" class="ui-button-warning" [disabled]="submitting()">Process</button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <span>{{ displayValues.grandTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to consolidatedIncomeReportController.serviceRows not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to consolidatedIncomeReportController.wardRows not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to consolidatedIncomeReportController.collectingCentreRows not emitted: table_attributes_unsupported (columnGroup) -->
    </form>
  `,
})
export class ConsolidatedIncomeReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; grandTotal: number } = { fromDate: '', toDate: '', grandTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected consolidatedIncomeReportController: { fromDate: string | null; toDate: string | null; grandTotal: number | null; serviceTotal: number | null; wardProfessionalTotal: number | null; wardMedicineTotal: number | null; wardOtherTotal: number | null; wardDiscountTotal: number | null; wardNetTotal: number | null; collectingCentreTotal: number | null; serviceRows: ConsolidatedIncomeReportControllerServiceRowsView[]; wardRows: ConsolidatedIncomeReportControllerWardRowsView[]; collectingCentreRows: ConsolidatedIncomeReportControllerCollectingCentreRowsView[] } = { fromDate: null, toDate: null, grandTotal: null, serviceTotal: null, wardProfessionalTotal: null, wardMedicineTotal: null, wardOtherTotal: null, wardDiscountTotal: null, wardNetTotal: null, collectingCentreTotal: null, serviceRows: [], wardRows: [], collectingCentreRows: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly consolidatedIncomeReportControllerApi: ConsolidatedIncomeReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.consolidatedIncomeReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.consolidatedIncomeReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('consolidatedIncomeReportController.fromDate', error); },
    });
    this.consolidatedIncomeReportControllerApi.getToDate().subscribe({
      next: (value) => { this.consolidatedIncomeReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('consolidatedIncomeReportController.toDate', error); },
    });
    this.consolidatedIncomeReportControllerApi.getGrandTotal().subscribe({
      next: (value) => { this.consolidatedIncomeReportController.grandTotal = value;  },
      error: (error: unknown) => { console.error('consolidatedIncomeReportController.grandTotal', error); },
    });
    this.consolidatedIncomeReportControllerApi.getServiceTotal().subscribe({
      next: (value) => { this.consolidatedIncomeReportController.serviceTotal = value;  },
      error: (error: unknown) => { console.error('consolidatedIncomeReportController.serviceTotal', error); },
    });
    this.consolidatedIncomeReportControllerApi.getWardProfessionalTotal().subscribe({
      next: (value) => { this.consolidatedIncomeReportController.wardProfessionalTotal = value;  },
      error: (error: unknown) => { console.error('consolidatedIncomeReportController.wardProfessionalTotal', error); },
    });
    this.consolidatedIncomeReportControllerApi.getWardMedicineTotal().subscribe({
      next: (value) => { this.consolidatedIncomeReportController.wardMedicineTotal = value;  },
      error: (error: unknown) => { console.error('consolidatedIncomeReportController.wardMedicineTotal', error); },
    });
    this.consolidatedIncomeReportControllerApi.getWardOtherTotal().subscribe({
      next: (value) => { this.consolidatedIncomeReportController.wardOtherTotal = value;  },
      error: (error: unknown) => { console.error('consolidatedIncomeReportController.wardOtherTotal', error); },
    });
    this.consolidatedIncomeReportControllerApi.getWardDiscountTotal().subscribe({
      next: (value) => { this.consolidatedIncomeReportController.wardDiscountTotal = value;  },
      error: (error: unknown) => { console.error('consolidatedIncomeReportController.wardDiscountTotal', error); },
    });
    this.consolidatedIncomeReportControllerApi.getWardNetTotal().subscribe({
      next: (value) => { this.consolidatedIncomeReportController.wardNetTotal = value;  },
      error: (error: unknown) => { console.error('consolidatedIncomeReportController.wardNetTotal', error); },
    });
    this.consolidatedIncomeReportControllerApi.getCollectingCentreTotal().subscribe({
      next: (value) => { this.consolidatedIncomeReportController.collectingCentreTotal = value;  },
      error: (error: unknown) => { console.error('consolidatedIncomeReportController.collectingCentreTotal', error); },
    });
    this.consolidatedIncomeReportControllerApi.getServiceRows().subscribe({
      next: (value) => { this.consolidatedIncomeReportController.serviceRows = value;  },
      error: (error: unknown) => { console.error('consolidatedIncomeReportController.serviceRows', error); },
    });
    this.consolidatedIncomeReportControllerApi.getWardRows().subscribe({
      next: (value) => { this.consolidatedIncomeReportController.wardRows = value;  },
      error: (error: unknown) => { console.error('consolidatedIncomeReportController.wardRows', error); },
    });
    this.consolidatedIncomeReportControllerApi.getCollectingCentreRows().subscribe({
      next: (value) => { this.consolidatedIncomeReportController.collectingCentreRows = value;  },
      error: (error: unknown) => { console.error('consolidatedIncomeReportController.collectingCentreRows', error); },
    });
  }

  protected processReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as ConsolidatedIncomeReportControllerProcessReportRequest;
    this.consolidatedIncomeReportControllerApi.processReport(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('processReport', error);
        this.submitting.set(false);
      },
    });
  }
}
