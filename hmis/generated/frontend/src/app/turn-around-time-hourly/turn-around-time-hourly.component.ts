import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { TatHourlyReportApi } from '../api/tat-hourly-report.api';
import { TatHourlyReportReportDataView } from '../api/models';

@Component({
  selector: 'app-turn-around-time-hourly',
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (hideOnDateTimeSelect, inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (hideOnDateTimeSelect, inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <label for="institution">Institution</label>
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Select Institution to filter</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter, title -->
      <label for="site">Site</label>
      <select id="site" formControlName="site">
        <option [ngValue]="null">Select the Site</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter, title -->
      <label for="department">Department</label>
      <select id="department" formControlName="department">
        <option [ngValue]="null">Select the Department</option>
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, title -->
      <label for="collectingCentre">CC Name</label>
      <select id="collectingCentre" formControlName="collectingCentre">
        <option [ngValue]="null">Select CC Name</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to collectingCentre not reproduced: filter, title -->
      <label for="route">CC Route</label>
      <select id="route" formControlName="route">
        <option [ngValue]="null">Select CC Route</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to route not reproduced: filter, title -->
      <label for="investigation">Investigation</label>
      <select id="investigation" formControlName="investigation">
        <option [ngValue]="null">Select Investigation</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to investigation not reproduced: filter, title -->
      <label for="laboratoryDepartment">Lab Department</label>
      <select id="laboratoryDepartment" formControlName="laboratoryDepartment">
        <option [ngValue]="null">Select Laboratory Department</option>
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to laboratoryDepartment not reproduced: filter, title -->
      <label for="referingDoctor">Doctor Name</label>
      <select id="referingDoctor" formControlName="referingDoctor">
        <option [ngValue]="null">Select referring doctor</option>
        @for (item of itemsOptions2(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to referingDoctor not reproduced: filter, title -->
      <label for="resultStatus">Result Status</label>
      <select id="resultStatus" formControlName="resultStatus">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="Results Pending">Results Pending</option>
        <option value="Result Certified">Results Certified</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to resultStatus not reproduced: filter, title -->
      <label for="visitType">Visiting Type</label>
      <select id="visitType" formControlName="visitType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="All">All</option>
        <option value="OP">Out Patients (OP)</option>
        <option value="IP">In Patients (IP)</option>
        <option value="CC">Collecting Centre (CC)</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to visitType not reproduced: filter, title -->
      <button type="button" (click)="process()" [disabled]="submitting()">Process</button>
      <button type="button" class="ui-button-success my-4 mx-2" (click)="exportExcel()" [disabled]="submitting()">Excel</button>
      <button type="button" class="ui-button-danger my-4 mx-2" (click)="exportPdf()" [disabled]="submitting()">PDF</button>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to tatHourlyReport.reportData not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(p:ajax event= process=&#64;this update=cmdDepartment) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-warning my-4 mx-2 event=action process=&#64;form update=:growl reportPanel) bound to tatHourlyReport.process: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action onclick=printTatHourlyReport(); return false;) bound to offset:18245: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=printTatHourlyReport(); return false;) bound to offset:18245: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class TurnAroundTimeHourlyComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Doctor>); not extracted yet
  protected readonly itemsOptions2 = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string } = { name: '', fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    collectingCentre: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    route: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    investigation: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    laboratoryDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    referingDoctor: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    resultStatus: [''],
    visitType: [''],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected tatHourlyReport: { fromDate: string | null; toDate: string | null; resultStatus: string | null; visitType: string | null; currentDate: string | null; reportData: TatHourlyReportReportDataView[] } = { fromDate: null, toDate: null, resultStatus: null, visitType: null, currentDate: null, reportData: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly tatHourlyReportApi: TatHourlyReportApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.tatHourlyReportApi.getFromDate().subscribe({
      next: (value) => { this.tatHourlyReport.fromDate = value; /* TODO(read): scalar_control_not_proven: tatHourlyReport.fromDate */ },
      error: (error: unknown) => { console.error('tatHourlyReport.fromDate', error); },
    });
    this.tatHourlyReportApi.getToDate().subscribe({
      next: (value) => { this.tatHourlyReport.toDate = value; /* TODO(read): scalar_control_not_proven: tatHourlyReport.toDate */ },
      error: (error: unknown) => { console.error('tatHourlyReport.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.tatHourlyReportApi.getResultStatus().subscribe({
      next: (value) => { this.tatHourlyReport.resultStatus = value; if (value != null) { this.form.patchValue({ resultStatus: value }); } },
      error: (error: unknown) => { console.error('tatHourlyReport.resultStatus', error); },
    });
    this.tatHourlyReportApi.getVisitType().subscribe({
      next: (value) => { this.tatHourlyReport.visitType = value; if (value != null) { this.form.patchValue({ visitType: value }); } },
      error: (error: unknown) => { console.error('tatHourlyReport.visitType', error); },
    });
    this.tatHourlyReportApi.getCurrentDate().subscribe({
      next: (value) => { this.tatHourlyReport.currentDate = value;  },
      error: (error: unknown) => { console.error('tatHourlyReport.currentDate', error); },
    });
    this.tatHourlyReportApi.getReportData().subscribe({
      next: (value) => { this.tatHourlyReport.reportData = value;  },
      error: (error: unknown) => { console.error('tatHourlyReport.reportData', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  protected process(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: tatHourlyReport.process
    // business logic not yet extracted for process — see eir::uir's module docs
    console.warn("process: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: tatHourlyReport.exportExcel
    // business logic not yet extracted for exportExcel — see eir::uir's module docs
    console.warn("exportExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: tatHourlyReport.exportPdf
    // business logic not yet extracted for exportPdf — see eir::uir's module docs
    console.warn("exportPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
