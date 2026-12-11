import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-report-bht-issue-by-bill-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <!-- TODO(widget): p:dataTable bound to mdInwardReportController1.billItem not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class ReportBhtIssueByBillItemComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/report_bht_issue_by_bill_item.xhtml@4374)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
  }
}
