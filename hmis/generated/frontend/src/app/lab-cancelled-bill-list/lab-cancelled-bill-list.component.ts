import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { LaborataryReportControllerApi } from '../api/laboratary-report-controller.api';
import { LaborataryReportControllerCancelledLabBillsView } from '../api/models';

@Component({
  selector: 'app-lab-cancelled-bill-list',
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
      <span>{{ displayValues.cancelledLabBillsCount }}</span>
      <span>{{ displayValues.cancelledLabBillsTotalAmount }}</span>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <span>{{ displayValues.cancelledLabBillsProcessedBy }}</span>
      <span>{{ displayValues.cancelledLabBillsProcessedAt }}</span>
      <label for="fromDate" class="mx-3">From</label>
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <label for="toDate" class="mx-3">To</label>
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <label for="institution" class="mx-3">Institution</label>
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter -->
      <label for="site" class="mx-3">Site</label>
      <select id="site" formControlName="site">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter -->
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <label for="opdLabBills"> Outpatient</label>
      <input id="opdLabBills" type="checkbox" formControlName="opdLabBills" />
      <label for="inpatientLabBills"> Inpatient</label>
      <input id="inpatientLabBills" type="checkbox" formControlName="inpatientLabBills" />
      <label for="ccLabBills"> Collecting Centre</label>
      <input id="ccLabBills" type="checkbox" formControlName="ccLabBills" />
      <button type="button" class="ui-button-warning" (click)="processLabCancelledBillList()" [disabled]="submitting()">Process </button>
      <button type="button" class="ui-button-success" (click)="downloadCancelledLabBillsExcel()" [disabled]="submitting()">Excel</button>
      <!-- TODO(widget): p:dataTable bound to laborataryReportController.cancelledLabBills not emitted: table_attributes_unsupported (column:class) -->
      <button type="button" routerLink="/lab-cancelled-bill-list-print" [queryParams]="conversation.carried()">lab-cancelled-bill-list-print</button>
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class LabCancelledBillListComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { cancelledLabBillsCount: number; cancelledLabBillsTotalAmount: number; fromDate: string; toDate: string; cancelledLabBillsProcessedBy: string; cancelledLabBillsProcessedAt: string } = { cancelledLabBillsCount: 0, cancelledLabBillsTotalAmount: 0, fromDate: '', toDate: '', cancelledLabBillsProcessedBy: '', cancelledLabBillsProcessedAt: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    opdLabBills: [false],
    inpatientLabBills: [false],
    ccLabBills: [false],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected laborataryReportController: { cancelledLabBillsCount: number | null; cancelledLabBillsTotalAmount: number | null; fromDate: string | null; toDate: string | null; cancelledLabBillsProcessedBy: string | null; cancelledLabBillsProcessedAt: string | null; opdLabBills: boolean | null; inpatientLabBills: boolean | null; ccLabBills: boolean | null; cancelledLabBills: LaborataryReportControllerCancelledLabBillsView[] } = { cancelledLabBillsCount: null, cancelledLabBillsTotalAmount: null, fromDate: null, toDate: null, cancelledLabBillsProcessedBy: null, cancelledLabBillsProcessedAt: null, opdLabBills: null, inpatientLabBills: null, ccLabBills: null, cancelledLabBills: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly laborataryReportControllerApi: LaborataryReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.laborataryReportControllerApi.getCancelledLabBillsCount().subscribe({
      next: (value) => { this.laborataryReportController.cancelledLabBillsCount = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.cancelledLabBillsCount', error); },
    });
    this.laborataryReportControllerApi.getCancelledLabBillsTotalAmount().subscribe({
      next: (value) => { this.laborataryReportController.cancelledLabBillsTotalAmount = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.cancelledLabBillsTotalAmount', error); },
    });
    this.laborataryReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.laborataryReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('laborataryReportController.fromDate', error); },
    });
    this.laborataryReportControllerApi.getToDate().subscribe({
      next: (value) => { this.laborataryReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('laborataryReportController.toDate', error); },
    });
    this.laborataryReportControllerApi.getCancelledLabBillsProcessedBy().subscribe({
      next: (value) => { this.laborataryReportController.cancelledLabBillsProcessedBy = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.cancelledLabBillsProcessedBy', error); },
    });
    this.laborataryReportControllerApi.getCancelledLabBillsProcessedAt().subscribe({
      next: (value) => { this.laborataryReportController.cancelledLabBillsProcessedAt = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.cancelledLabBillsProcessedAt', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.laborataryReportControllerApi.getOpdLabBills().subscribe({
      next: (value) => { this.laborataryReportController.opdLabBills = value; /* TODO(read): scalar_control_not_proven: laborataryReportController.opdLabBills */ },
      error: (error: unknown) => { console.error('laborataryReportController.opdLabBills', error); },
    });
    this.laborataryReportControllerApi.getInpatientLabBills().subscribe({
      next: (value) => { this.laborataryReportController.inpatientLabBills = value; /* TODO(read): scalar_control_not_proven: laborataryReportController.inpatientLabBills */ },
      error: (error: unknown) => { console.error('laborataryReportController.inpatientLabBills', error); },
    });
    this.laborataryReportControllerApi.getCcLabBills().subscribe({
      next: (value) => { this.laborataryReportController.ccLabBills = value; /* TODO(read): scalar_control_not_proven: laborataryReportController.ccLabBills */ },
      error: (error: unknown) => { console.error('laborataryReportController.ccLabBills', error); },
    });
    this.laborataryReportControllerApi.getCancelledLabBills().subscribe({
      next: (value) => { this.laborataryReportController.cancelledLabBills = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.cancelledLabBills', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  protected processLabCancelledBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: laborataryReportController.processLabCancelledBillList
    // business logic not yet extracted for processLabCancelledBillList — see eir::uir's module docs
    console.warn("processLabCancelledBillList: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadCancelledLabBillsExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: laborataryReportController.downloadCancelledLabBillsExcel
    // business logic not yet extracted for downloadCancelledLabBillsExcel — see eir::uir's module docs
    console.warn("downloadCancelledLabBillsExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
