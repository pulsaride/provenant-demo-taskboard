import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ReportControllerApi } from '../api/report-controller.api';

@Component({
  selector: 'app-collection-center-current-balance-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processCurrentCollectionCenterBalance()" data-legacy-body>
      <!-- TODO(ui_text): template_not_carried:template_not_captured -->
      <!-- TODO(ui_text): define_without_template -->
      <button type="submit" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:dataTable bound to reportController.bundle.reportTemplateRows not emitted: table_attributes_unsupported (column:rendered, column:sortBy, sortBy) -->
    </form>
  `,
})
export class CollectionCenterCurrentBalanceReportComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToEditCollectingCentreBalanceEntry(other): argument binding unproven, no call emitted (source: src/main/webapp/reports/collectionCenterReports/collection_center_current_balance_report.xhtml)

  protected processCurrentCollectionCenterBalance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.processCurrentCollectionCenterBalance().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('processCurrentCollectionCenterBalance', error);
        this.submitting.set(false);
      },
    });
  }
}
