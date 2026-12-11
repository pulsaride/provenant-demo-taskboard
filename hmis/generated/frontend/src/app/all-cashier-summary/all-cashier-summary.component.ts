import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { SearchControllerGenerateAllCashierSummaryRequest } from '../api/models';

@Component({
  selector: 'app-all-cashier-summary',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:force_selection_absent (scrollHeight) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Institution</option>
        @for (item of loggableInstitutionsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: class, filter -->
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
      <button type="button" (click)="generateAllCashierSummary()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="exportAllCashierSummaryToPDF()" [disabled]="submitting()">PDF </button>
      <!-- TODO(widget): p:dataTable bound to searchController.bundle.reportTemplateRows not emitted: table_attributes_unsupported (column:class, column:rendered, column:sortBy) -->
      <span>{{ searchController.allCashierCollectionIncludedLabels }}</span>
      <span>{{ searchController.allCashierCollectionExcludedLabels }}</span>
      <button type="button" routerLink="/all-cashier-summary-print" [queryParams]="conversation.carried()">all-cashier-summary-print</button>
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=cmbDept) bound to institution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=cmbDept) bound to site: ajax_event_unsupported:itemSelect -->
    </form>
  `,
})
export class AllCashierSummaryComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly loggableInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected searchController: { fromDate: string | null; toDate: string | null; allCashierCollectionIncludedLabels: string | null; allCashierCollectionExcludedLabels: string | null } = { fromDate: null, toDate: null, allCashierCollectionIncludedLabels: null, allCashierCollectionExcludedLabels: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "/reports/cashier_reports/cashier_detailed?faces-redirect=true" -> /cashier-detailed; action method navigateToSelectedCashierDetails(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/reports/cashier_reports/all_cashier_summary.xhtml)
  // TODO(nav): outcome "/reports/cashier_reports/cashier_summary?faces-redirect=true" -> /cashier-reports-cashier-summary; action method navigateToSelectedCashierSummary(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/reports/cashier_reports/all_cashier_summary.xhtml)
  // TODO(nav): outcome "/analytics/bills?faces-redirect=true" -> /webapp-analytics-bills; action method navigateToUserBillList(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/reports/cashier_reports/all_cashier_summary.xhtml)
  // TODO(nav): outcome "/analytics/payments?faces-redirect=true" -> /analytics-payments; action method navigateToUserBillPaymentList(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/reports/cashier_reports/all_cashier_summary.xhtml)
  // TODO(nav): outcome "/analytics/bill_types?faces-redirect=true" -> /bill-types; action method navigateToUserBillTypeList(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/reports/cashier_reports/all_cashier_summary.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.searchControllerApi.getAllCashierCollectionIncludedLabels().subscribe({
      next: (value) => { this.searchController.allCashierCollectionIncludedLabels = value;  },
      error: (error: unknown) => { console.error('searchController.allCashierCollectionIncludedLabels', error); },
    });
    this.searchControllerApi.getAllCashierCollectionExcludedLabels().subscribe({
      next: (value) => { this.searchController.allCashierCollectionExcludedLabels = value;  },
      error: (error: unknown) => { console.error('searchController.allCashierCollectionExcludedLabels', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  protected generateAllCashierSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SearchControllerGenerateAllCashierSummaryRequest;
    this.searchControllerApi.generateAllCashierSummary(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('generateAllCashierSummary', error);
        this.submitting.set(false);
      },
    });
  }

  protected exportAllCashierSummaryToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: searchController.exportAllCashierSummaryToPDF
    // business logic not yet extracted for exportAllCashierSummaryToPDF — see eir::uir's module docs
    console.warn("exportAllCashierSummaryToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
