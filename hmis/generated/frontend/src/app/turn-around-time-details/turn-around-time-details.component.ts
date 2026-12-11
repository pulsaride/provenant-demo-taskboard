import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { ReportControllerApi } from '../api/report-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-turn-around-time-details',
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <label for="institution">Institution</label>
      <select id="institution" formControlName="institution">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter, title -->
      <label for="site">Site</label>
      <select id="site" formControlName="site">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter, title -->
      <label for="department">Department</label>
      <select id="department" formControlName="department">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, title -->
      <label for="priorityType">Priority Type</label>
      <select id="priorityType" formControlName="priorityType">
        <option value="">All</option>
        <option value="ELECTIVE">Elective</option>
        <option value="EMERGENCY">Emergency</option>
        <option value="IMMEDIATE">Immediate</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to priorityType not reproduced: title -->
      <label for="totalAverage">Show Outliers Over</label>
      <select id="totalAverage" formControlName="totalAverage">
        <option value="">None</option>
        <option value="PERCENTAGE">Percentage</option>
        <option value="MINUTES">Minutes</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to totalAverage not reproduced: title -->
      <label for="phn">Patient MRN</label>
      <input id="phn" type="text" formControlName="phn" class="form-control w-100" placeholder="Enter Patient MRN" />
      <!-- TODO(widget-attributes): attributes bound to phn not reproduced: title -->
      <label for="referingDoctor">Referring Doctor</label>
      <select id="referingDoctor" formControlName="referingDoctor">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to referingDoctor not reproduced: filter, title -->
      <label for="visitType">Visit Type</label>
      <select id="visitType" formControlName="visitType">
        <option value="">All</option>
        <option value="OP">OP</option>
        <option value="IP">IP</option>
        <option value="CC">CC</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to visitType not reproduced: title -->
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): output bound to reportController.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to reportController.site.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.priorityType }}</span>
      <span>{{ displayValues.totalAverage }}</span>
      <span>{{ displayValues.phn }}</span>
      <!-- TODO(widget): output bound to reportController.referingDoctor.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.visitType }}</span>
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.currentDate }}</span>
      <!-- TODO(p:ajax event= process=&#64;this update=cmdSite cmdDepartment) bound to institution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class TurnAroundTimeDetailsComponent implements OnInit {
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; priorityType: string; totalAverage: string; phn: string; visitType: string; currentDate: string } = { fromDate: '', toDate: '', priorityType: '', totalAverage: '', phn: '', visitType: '', currentDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    priorityType: [''],
    totalAverage: [''],
    phn: [''],
    referingDoctor: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    visitType: [''],
  });


  protected reportController: { fromDate: string | null; toDate: string | null; priorityType: string | null; totalAverage: string | null; phn: string | null; visitType: string | null } = { fromDate: null, toDate: null, priorityType: null, totalAverage: null, phn: null, visitType: null };

  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly reportControllerApi: ReportControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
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
    this.reportControllerApi.getPriorityType().subscribe({
      next: (value) => { this.reportController.priorityType = value; if (value != null) { this.form.patchValue({ priorityType: value }); } },
      error: (error: unknown) => { console.error('reportController.priorityType', error); },
    });
    this.reportControllerApi.getTotalAverage().subscribe({
      next: (value) => { this.reportController.totalAverage = value; if (value != null) { this.form.patchValue({ totalAverage: value }); } },
      error: (error: unknown) => { console.error('reportController.totalAverage', error); },
    });
    this.reportControllerApi.getPhn().subscribe({
      next: (value) => { this.reportController.phn = value; if (value != null) { this.form.patchValue({ phn: value }); } },
      error: (error: unknown) => { console.error('reportController.phn', error); },
    });
    this.reportControllerApi.getVisitType().subscribe({
      next: (value) => { this.reportController.visitType = value; if (value != null) { this.form.patchValue({ visitType: value }); } },
      error: (error: unknown) => { console.error('reportController.visitType', error); },
    });
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
  }
}
