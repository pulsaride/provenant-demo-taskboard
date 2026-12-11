import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-recent-reports-ordered-by-mysqlf',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): template_not_carried:template_not_captured -->
      <!-- TODO(ui_text): define_without_template -->
      <!-- TODO(widget): p:dataTable bound to patientReportController.recentReportsOrderedByDoctor not emitted: table_attributes_unsupported (column:sortBy) -->
      <button type="button" routerLink="/report-values">report-values</button>
    </form>
  `,
})
export class RecentReportsOrderedByMysqlfComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome "dl" unresolved: target_view_not_captured (source: src/main/webapp/mobile/recent_reports_ordered_by_mysqlf.xhtml@590)
}
