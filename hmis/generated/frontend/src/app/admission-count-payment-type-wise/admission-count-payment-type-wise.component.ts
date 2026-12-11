import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InwardReportControllerApi } from '../api/inward-report-controller.api';
import { InwardReportControllerPaymentTypeAdmissionCountListView } from '../api/models';

@Component({
  selector: 'app-admission-count-payment-type-wise',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processPaymentTypeWiseAdmissionCountReport()" data-legacy-body>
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
      <!-- TODO(widget): p:datePicker bound to fromYearStartDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to toYearEndDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <span>{{ displayValues.fromYearStartDate }}</span>
      <span>{{ displayValues.toYearEndDate }}</span>
      <table>
        <thead>
          <tr>
            <th>Month</th>
            <th>Cash</th>
            <th>Cash (To Be Claim)</th>
            <th>Credit</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          @for (row of inwardReportController.paymentTypeAdmissionCountList; track $index) {
            <tr>
              <td>
              </td>
              <td>
                  {{ row.cash }}
              </td>
              <td>
                  {{ row.cashToBeClaim }}
              </td>
              <td>
                  {{ row.credit }}
              </td>
              <td>
                  {{ row.total }}
              </td>
            </tr>
          }
        </tbody>
      </table>
      <span>{{ displayValues.fromYearStartDate }}</span>
      <span>{{ displayValues.toYearEndDate }}</span>
      <!-- TODO(widget): p:chart bound to paymentTypeLineChartModel not emitted: widget_not_proven -->
      <!-- TODO(widget): p:chart bound to paymentTypeBarChartModel not emitted: widget_not_proven -->
    </form>
  `,
})
export class AdmissionCountPaymentTypeWiseComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromYearStartDate: string; toYearEndDate: string } = { fromYearStartDate: '', toYearEndDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected inwardReportController: { fromYearStartDate: string | null; toYearEndDate: string | null; paymentTypeLineChartModel: string | null; paymentTypeBarChartModel: string | null; paymentTypeAdmissionCountList: InwardReportControllerPaymentTypeAdmissionCountListView[] } = { fromYearStartDate: null, toYearEndDate: null, paymentTypeLineChartModel: null, paymentTypeBarChartModel: null, paymentTypeAdmissionCountList: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly inwardReportControllerApi: InwardReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardReportControllerApi.getFromYearStartDate().subscribe({
      next: (value) => { this.inwardReportController.fromYearStartDate = value; /* TODO(read): scalar_control_not_proven: inwardReportController.fromYearStartDate */ },
      error: (error: unknown) => { console.error('inwardReportController.fromYearStartDate', error); },
    });
    this.inwardReportControllerApi.getToYearEndDate().subscribe({
      next: (value) => { this.inwardReportController.toYearEndDate = value; /* TODO(read): scalar_control_not_proven: inwardReportController.toYearEndDate */ },
      error: (error: unknown) => { console.error('inwardReportController.toYearEndDate', error); },
    });
    this.inwardReportControllerApi.getPaymentTypeLineChartModel().subscribe({
      next: (value) => { this.inwardReportController.paymentTypeLineChartModel = value;  },
      error: (error: unknown) => { console.error('inwardReportController.paymentTypeLineChartModel', error); },
    });
    this.inwardReportControllerApi.getPaymentTypeBarChartModel().subscribe({
      next: (value) => { this.inwardReportController.paymentTypeBarChartModel = value;  },
      error: (error: unknown) => { console.error('inwardReportController.paymentTypeBarChartModel', error); },
    });
    this.inwardReportControllerApi.getPaymentTypeAdmissionCountList().subscribe({
      next: (value) => { this.inwardReportController.paymentTypeAdmissionCountList = value;  },
      error: (error: unknown) => { console.error('inwardReportController.paymentTypeAdmissionCountList', error); },
    });
  }

  protected processPaymentTypeWiseAdmissionCountReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromYearStartDate:widget_type_unproven: inwardReportController.processPaymentTypeWiseAdmissionCountReport
    // business logic not yet extracted for processPaymentTypeWiseAdmissionCountReport — see eir::uir's module docs
    console.warn("processPaymentTypeWiseAdmissionCountReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
