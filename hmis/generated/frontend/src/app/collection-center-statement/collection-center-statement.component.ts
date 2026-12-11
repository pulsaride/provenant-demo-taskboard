import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ReportControllerApi } from '../api/report-controller.api';
import { ReportControllerReportListView } from '../api/models';

@Component({
  selector: 'app-collection-center-statement',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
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
      <select id="fromInstitution" formControlName="fromInstitution" (change)="ajax_fromInstitution_valueChange()">
        <option [ngValue]="null">All</option>
        @for (item of collectingCentresAndManagedInstitutionsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: class, filter -->
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven -->
      <button type="button" (click)="processLabTestCount()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="downloadLabTestCount()" [disabled]="submitting()">Download </button>
      <!-- TODO(widget): p:dataTable bound to reportController.reportList not emitted: table_attributes_unsupported (subTable) -->
    </form>
  `,
})
export class CollectionCenterStatementComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly collectingCentresAndManagedInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected reportController: { fromDate: string | null; toDate: string | null; reportList: ReportControllerReportListView[] } = { fromDate: null, toDate: null, reportList: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportController.fromDate = value; /* TODO(read): scalar_control_not_proven: reportController.fromDate */ },
      error: (error: unknown) => { console.error('reportController.fromDate', error); },
    });
    this.reportControllerApi.getToDate().subscribe({
      next: (value) => { this.reportController.toDate = value; /* TODO(read): scalar_control_not_proven: reportController.toDate */ },
      error: (error: unknown) => { console.error('reportController.toDate', error); },
    });
    this.reportControllerApi.getReportList().subscribe({
      next: (value) => { this.reportController.reportList = value;  },
      error: (error: unknown) => { console.error('reportController.reportList', error); },
    });
  }

  protected processLabTestCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.processLabTestCount
    // business logic not yet extracted for processLabTestCount — see eir::uir's module docs
    console.warn("processLabTestCount: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadLabTestCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.downloadLabTestCount
    // business logic not yet extracted for downloadLabTestCount — see eir::uir's module docs
    console.warn("downloadLabTestCount: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_fromInstitution_valueChange(): void {
    if (this.form.controls['fromInstitution'].invalid) {
      this.form.controls['fromInstitution'].markAsTouched();
      return;
    }
  }
}
