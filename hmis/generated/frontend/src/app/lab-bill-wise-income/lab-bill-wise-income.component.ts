import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { LabBillWiseIncomeReportControllerApi } from '../api/lab-bill-wise-income-report-controller.api';
import { LabBillWiseIncomeReportControllerGrandTotalsView } from '../api/models';

@Component({
  selector: 'app-lab-bill-wise-income',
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
      <label for="fromDate">From</label>
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <label for="toDate">To</label>
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
      <label for="institution">Institution</label>
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <label for="visitType">Visit Type</label>
      <select id="visitType" formControlName="visitType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="OP">Out Patients (OP)</option>
        <option value="IP">In Patients (IP)</option>
        <option value="CC">Collecting Centre (CC)</option>
      </select>
      <button type="button" class="ui-button-success m-1" (click)="processReport()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="clearFilters()" [disabled]="submitting()">Clear</button>
      <!-- TODO(widget): output bound to sessionController.loggedUser.institution.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <span>{{ labBillWiseIncomeReportController.grandTotals?.billCount }}</span>
      <span>{{ labBillWiseIncomeReportController.grandTotals?.gross }}</span>
      <span>{{ labBillWiseIncomeReportController.grandTotals?.testCount }}</span>
      <span>{{ labBillWiseIncomeReportController.grandTotals?.discount }}</span>
      <span>{{ labBillWiseIncomeReportController.grandTotals?.cancelledBillCount }}</span>
      <span>{{ labBillWiseIncomeReportController.grandTotals?.net }}</span>
      <span>{{ labBillWiseIncomeReportController.grandTotals?.refundedTestCount }}</span>
      <span>{{ labBillWiseIncomeReportController.grandTotals?.cancelledNet }}</span>
      <span>{{ labBillWiseIncomeReportController.grandTotals?.refundedNet }}</span>
      <span>{{ labBillWiseIncomeReportController.grandTotals?.netIncome }}</span>
      <!-- TODO(widget): ui:repeat bound to labBillWiseIncomeReportController.paymentMethodSummary not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to labBillWiseIncomeReportController.visitTypeSummary not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to labBillWiseIncomeReportController.days not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class LabBillWiseIncomeComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    visitType: [''],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected labBillWiseIncomeReportController: { fromDate: string | null; toDate: string | null; visitType: string | null; grandTotals: LabBillWiseIncomeReportControllerGrandTotalsView | null } = { fromDate: null, toDate: null, visitType: null, grandTotals: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly labBillWiseIncomeReportControllerApi: LabBillWiseIncomeReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.labBillWiseIncomeReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.labBillWiseIncomeReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('labBillWiseIncomeReportController.fromDate', error); },
    });
    this.labBillWiseIncomeReportControllerApi.getToDate().subscribe({
      next: (value) => { this.labBillWiseIncomeReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('labBillWiseIncomeReportController.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.labBillWiseIncomeReportControllerApi.getVisitType().subscribe({
      next: (value) => { this.labBillWiseIncomeReportController.visitType = value; if (value != null) { this.form.patchValue({ visitType: value }); } },
      error: (error: unknown) => { console.error('labBillWiseIncomeReportController.visitType', error); },
    });
    this.labBillWiseIncomeReportControllerApi.getGrandTotals().subscribe({
      next: (value) => { this.labBillWiseIncomeReportController.grandTotals = value;  },
      error: (error: unknown) => { console.error('labBillWiseIncomeReportController.grandTotals', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  protected processReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: labBillWiseIncomeReportController.processReport
    // business logic not yet extracted for processReport — see eir::uir's module docs
    console.warn("processReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearFilters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: labBillWiseIncomeReportController.clearFilters
    // business logic not yet extracted for clearFilters — see eir::uir's module docs
    console.warn("clearFilters: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
