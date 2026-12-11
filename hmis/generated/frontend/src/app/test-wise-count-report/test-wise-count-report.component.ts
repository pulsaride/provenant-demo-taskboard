import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ReportControllerApi } from '../api/report-controller.api';

@Component({
  selector: 'app-test-wise-count-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter, filterMatchMode -->
      <button type="button" (click)="processLabTestWiseCountReport()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="exportTestWiseCountReportToPDF()" [disabled]="submitting()">PDF</button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to reportController.testWiseCounts not emitted: table_attributes_unsupported (column:rendered) -->
      <button type="button" routerLink="/test-wise-count-report-view">test-wise-count-report-view</button>
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=dept) bound to institution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=dept) bound to site: ajax_event_unsupported:itemSelect -->
    </form>
  `,
})
export class TestWiseCountReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected reportController: { fromDate: string | null; toDate: string | null; totalCount: number | null; totalHosFee: number | null; totalProFee: number | null; totalReagentFee: number | null; totalCCFee: number | null; totalAdditionalFee: number | null; totalNetHosFee: number | null; totalDiscount: number | null; totalNetTotal: number | null } = { fromDate: null, toDate: null, totalCount: null, totalHosFee: null, totalProFee: null, totalReagentFee: null, totalCCFee: null, totalAdditionalFee: null, totalNetHosFee: null, totalDiscount: null, totalNetTotal: null };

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
    this.reportControllerApi.getTotalCount().subscribe({
      next: (value) => { this.reportController.totalCount = value;  },
      error: (error: unknown) => { console.error('reportController.totalCount', error); },
    });
    this.reportControllerApi.getTotalHosFee().subscribe({
      next: (value) => { this.reportController.totalHosFee = value;  },
      error: (error: unknown) => { console.error('reportController.totalHosFee', error); },
    });
    this.reportControllerApi.getTotalProFee().subscribe({
      next: (value) => { this.reportController.totalProFee = value;  },
      error: (error: unknown) => { console.error('reportController.totalProFee', error); },
    });
    this.reportControllerApi.getTotalReagentFee().subscribe({
      next: (value) => { this.reportController.totalReagentFee = value;  },
      error: (error: unknown) => { console.error('reportController.totalReagentFee', error); },
    });
    this.reportControllerApi.getTotalCCFee().subscribe({
      next: (value) => { this.reportController.totalCCFee = value;  },
      error: (error: unknown) => { console.error('reportController.totalCCFee', error); },
    });
    this.reportControllerApi.getTotalAdditionalFee().subscribe({
      next: (value) => { this.reportController.totalAdditionalFee = value;  },
      error: (error: unknown) => { console.error('reportController.totalAdditionalFee', error); },
    });
    this.reportControllerApi.getTotalNetHosFee().subscribe({
      next: (value) => { this.reportController.totalNetHosFee = value;  },
      error: (error: unknown) => { console.error('reportController.totalNetHosFee', error); },
    });
    this.reportControllerApi.getTotalDiscount().subscribe({
      next: (value) => { this.reportController.totalDiscount = value;  },
      error: (error: unknown) => { console.error('reportController.totalDiscount', error); },
    });
    this.reportControllerApi.getTotalNetTotal().subscribe({
      next: (value) => { this.reportController.totalNetTotal = value;  },
      error: (error: unknown) => { console.error('reportController.totalNetTotal', error); },
    });
  }

  protected processLabTestWiseCountReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.processLabTestWiseCountReport
    // business logic not yet extracted for processLabTestWiseCountReport — see eir::uir's module docs
    console.warn("processLabTestWiseCountReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportTestWiseCountReportToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.exportTestWiseCountReportToPDF
    // business logic not yet extracted for exportTestWiseCountReportToPDF — see eir::uir's module docs
    console.warn("exportTestWiseCountReportToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
