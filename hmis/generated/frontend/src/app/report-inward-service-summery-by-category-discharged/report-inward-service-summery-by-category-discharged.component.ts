import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { ServiceSummeryApi } from '../api/service-summery.api';

@Component({
  selector: 'app-report-inward-service-summery-by-category-discharged',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createServiceCategorySummeryInwardDischargedDetail()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to category not emitted: entity_converter_not_proven:source_shape -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to serviceSummery.billItemWithFees not emitted: table_attributes_unsupported (column:facet:footer, column:headerText) -->
    </form>
  `,
})
export class ReportInwardServiceSummeryByCategoryDischargedComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected serviceSummery: { fromDate: string | null; toDate: string | null; proFeeTotal: number | null; hosFeeTotal: number | null; hosFeeGrossValueTotal: number | null; hosFeeDisTotal: number | null; hosFeeMarginTotal: number | null; outSideFeeTotoal: number | null } = { fromDate: null, toDate: null, proFeeTotal: null, hosFeeTotal: null, hosFeeGrossValueTotal: null, hosFeeDisTotal: null, hosFeeMarginTotal: null, outSideFeeTotoal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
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
    this.serviceSummeryApi.getProFeeTotal().subscribe({
      next: (value) => { this.serviceSummery.proFeeTotal = value;  },
      error: (error: unknown) => { console.error('serviceSummery.proFeeTotal', error); },
    });
    this.serviceSummeryApi.getHosFeeTotal().subscribe({
      next: (value) => { this.serviceSummery.hosFeeTotal = value;  },
      error: (error: unknown) => { console.error('serviceSummery.hosFeeTotal', error); },
    });
    this.serviceSummeryApi.getHosFeeGrossValueTotal().subscribe({
      next: (value) => { this.serviceSummery.hosFeeGrossValueTotal = value;  },
      error: (error: unknown) => { console.error('serviceSummery.hosFeeGrossValueTotal', error); },
    });
    this.serviceSummeryApi.getHosFeeDisTotal().subscribe({
      next: (value) => { this.serviceSummery.hosFeeDisTotal = value;  },
      error: (error: unknown) => { console.error('serviceSummery.hosFeeDisTotal', error); },
    });
    this.serviceSummeryApi.getHosFeeMarginTotal().subscribe({
      next: (value) => { this.serviceSummery.hosFeeMarginTotal = value;  },
      error: (error: unknown) => { console.error('serviceSummery.hosFeeMarginTotal', error); },
    });
    this.serviceSummeryApi.getOutSideFeeTotoal().subscribe({
      next: (value) => { this.serviceSummery.outSideFeeTotoal = value;  },
      error: (error: unknown) => { console.error('serviceSummery.outSideFeeTotoal', error); },
    });
  }

  protected createServiceCategorySummeryInwardDischargedDetail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: serviceSummery.createServiceCategorySummeryInwardDischargedDetail
    // business logic not yet extracted for createServiceCategorySummeryInwardDischargedDetail — see eir::uir's module docs
    console.warn("createServiceCategorySummeryInwardDischargedDetail: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
