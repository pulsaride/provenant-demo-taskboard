import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ReportsControllerApi } from '../api/reports-controller.api';

@Component({
  selector: 'app-collection-center-bill-wise-detail-report-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): template_not_carried:template_not_captured -->
      <!-- TODO(ui_text): define_without_template -->
      <span>{{ reportsController.reportType }}</span>
      <button type="button" routerLink="/collection-center-bill-wise-detail-report">collection-center-bill-wise-detail-report</button>
    </form>
  `,
})
export class CollectionCenterBillWiseDetailReportPrintComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportsController: { reportType: string | null } = { reportType: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportsControllerApi: ReportsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportsControllerApi.getReportType().subscribe({
      next: (value) => { this.reportsController.reportType = value;  },
      error: (error: unknown) => { console.error('reportsController.reportType', error); },
    });
  }
}
