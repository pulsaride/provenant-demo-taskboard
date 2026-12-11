import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { RoomCategoryControllerApi } from '../api/room-category-controller.api';
import { RoomOccupancyReportControllerApi } from '../api/room-occupancy-report-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-room-occupancy-report',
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:autoComplete bound to selectedPatient not emitted: entity_converter_not_proven:source_shape (converter, maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to ward not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to roomFacilityCharge not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="roomCategory" formControlName="roomCategory">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportType" formControlName="reportType">
        <option value="Detail">Detail</option>
        <option value="Summary By Room Category">Summary By Room Category</option>
        <option value="Summary By Admission Type">Summary By Admission Type</option>
      </select>
      <button type="submit" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <span>{{ roomOccupancyReportController.reportType }}</span>
      <span>{{ displayValues.currentDate }}</span>
      <span>{{ displayValues.appliedFiltersSummary }}</span>
      <!-- TODO(widget): p:dataTable bound to roomOccupancyReportController.detailDtos not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to roomOccupancyReportController.detailDtos not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to roomOccupancyReportController.summaryDtos not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to roomOccupancyReportController.summaryDtos not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class RoomOccupancyReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { currentDate: string; appliedFiltersSummary: string } = { currentDate: '', appliedFiltersSummary: '' };
  protected readonly form = this.fb.nonNullable.group({
    roomCategory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    reportType: [''],
  });


  protected roomCategoryController: { items: Record<string, string>[] } = { items: [] };

  protected roomOccupancyReportController: { fromDate: string | null; toDate: string | null; reportType: string | null; appliedFiltersSummary: string | null } = { fromDate: null, toDate: null, reportType: null, appliedFiltersSummary: null };

  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly roomCategoryControllerApi: RoomCategoryControllerApi,
    private readonly roomOccupancyReportControllerApi: RoomOccupancyReportControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.roomOccupancyReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.roomOccupancyReportController.fromDate = value; /* TODO(read): scalar_control_not_proven: roomOccupancyReportController.fromDate */ },
      error: (error: unknown) => { console.error('roomOccupancyReportController.fromDate', error); },
    });
    this.roomOccupancyReportControllerApi.getToDate().subscribe({
      next: (value) => { this.roomOccupancyReportController.toDate = value; /* TODO(read): scalar_control_not_proven: roomOccupancyReportController.toDate */ },
      error: (error: unknown) => { console.error('roomOccupancyReportController.toDate', error); },
    });
    this.roomCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.roomCategoryController.items = value;  },
      error: (error: unknown) => { console.error('roomCategoryController.items', error); },
    });
    this.roomOccupancyReportControllerApi.getReportType().subscribe({
      next: (value) => { this.roomOccupancyReportController.reportType = value; if (value != null) { this.form.patchValue({ reportType: value }); } },
      error: (error: unknown) => { console.error('roomOccupancyReportController.reportType', error); },
    });
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
    this.roomOccupancyReportControllerApi.getAppliedFiltersSummary().subscribe({
      next: (value) => { this.roomOccupancyReportController.appliedFiltersSummary = value;  },
      error: (error: unknown) => { console.error('roomOccupancyReportController.appliedFiltersSummary', error); },
    });
  }

  protected processReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: roomOccupancyReportController.processReport
    // business logic not yet extracted for processReport — see eir::uir's module docs
    console.warn("processReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
