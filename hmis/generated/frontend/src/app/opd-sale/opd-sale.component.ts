import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PharmacyReportControllerApi } from '../api/pharmacy-report-controller.api';
import { ReportControllerApi } from '../api/report-controller.api';
import { DepartmentType, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-opd-sale',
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
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to selectedDepartmentTypes not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">All</option>
        @for (item of paymentMethodsForPharmacyBillingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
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
      <button type="button" (click)="navigateToCostOfGoodsSold()" [disabled]="submitting()">Back </button>
      <button type="button" (click)="processSaleCreditCard()" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): call bound to pharmacyReportController.exportBillsToExcel not emitted: endpoint_not_available -->
      <button type="button" (click)="exportPharmacySalesToPdf()" [disabled]="submitting()">PDF </button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      @for (depTypeSel of pharmacyReportController.selectedDepartmentTypes; track $index) {
        <!-- TODO(ui_text): text_expression_not_carried -->
      }
      <!-- TODO(widget): p:dataTable bound to pharmacyReportController.cogsBillDtos not emitted: table_attributes_unsupported (column:class, column:sortBy, columnGroup) -->
      <!-- TODO(p:ajax event= process=phmIns update=phmDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=phmSite update=phmDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button- mx-1 event=action onclick=printAllCogsSale()) bound to offset:12781: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button- mx-1 event=action onclick=printAllCogsSale()) bound to offset:12781: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class OpdSaleComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForPharmacyBillingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected pharmacyReportController: { fromDate: string | null; toDate: string | null; selectedDepartmentTypes: DepartmentType[]; availableDepartmentTypes: DepartmentType[]; paymentMethod: PaymentMethod | null; totalCostValue: number | null; totalPurchaseValue: number | null; netTotal: number | null } = { fromDate: null, toDate: null, selectedDepartmentTypes: [], availableDepartmentTypes: [], paymentMethod: null, totalCostValue: null, totalPurchaseValue: null, netTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly pharmacyReportControllerApi: PharmacyReportControllerApi,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('pharmacyReportController.fromDate', error); },
    });
    this.pharmacyReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('pharmacyReportController.toDate', error); },
    });
    this.pharmacyReportControllerApi.getSelectedDepartmentTypes().subscribe({
      next: (value) => { this.pharmacyReportController.selectedDepartmentTypes = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.selectedDepartmentTypes', error); },
    });
    this.pharmacyReportControllerApi.getAvailableDepartmentTypes().subscribe({
      next: (value) => { this.pharmacyReportController.availableDepartmentTypes = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.availableDepartmentTypes', error); },
    });
    this.pharmacyReportControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.pharmacyReportController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.paymentMethod', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.pharmacyReportControllerApi.getTotalCostValue().subscribe({
      next: (value) => { this.pharmacyReportController.totalCostValue = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.totalCostValue', error); },
    });
    this.pharmacyReportControllerApi.getTotalPurchaseValue().subscribe({
      next: (value) => { this.pharmacyReportController.totalPurchaseValue = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.totalPurchaseValue', error); },
    });
    this.pharmacyReportControllerApi.getNetTotal().subscribe({
      next: (value) => { this.pharmacyReportController.netTotal = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.netTotal', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPharmacyBilling$1().subscribe({
      next: (value) => { this.paymentMethodsForPharmacyBillingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPharmacyBilling~1 items', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  protected navigateToCostOfGoodsSold(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportControllerApi.navigateToCostOfGoodsSold().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cost-of-goods-sold');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCostOfGoodsSold', error);
        this.submitting.set(false);
      },
    });
  }

  protected processSaleCreditCard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: pharmacyReportController.processSaleCreditCard
    // business logic not yet extracted for processSaleCreditCard — see eir::uir's module docs
    console.warn("processSaleCreditCard: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportPharmacySalesToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: pharmacyReportController.exportPharmacySalesToPdf
    // business logic not yet extracted for exportPharmacySalesToPdf — see eir::uir's module docs
    console.warn("exportPharmacySalesToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
