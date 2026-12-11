import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { LaborataryReportControllerApi } from '../api/laboratary-report-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { LaborataryReportControllerTestWiseCountDtosView } from '../api/models';

@Component({
  selector: 'app-test-wise-count-dto',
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="visitType" formControlName="visitType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="OP">Out Patients (OP)</option>
        <option value="IP">In Patients (IP)</option>
        <option value="CC">Collecting Center (CC)</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to visitType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">All Admission Type</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: autoWidth, class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentScheme" formControlName="paymentScheme">
        <option [ngValue]="null">Select</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: autoWidth, class -->
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:force_selection_absent (maxResults, scrollHeight) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toInstitution" type="text" formControlName="toInstitution" />
      <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="toDepartment" formControlName="toDepartment">
        <option [ngValue]="null">Select the Department</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: class, filter, filterMatchMode -->
      <button type="button" (click)="processLabTestWiseCountReportDto()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="resetAllFiltersExceptDateRange()" [disabled]="submitting()">Clear </button>
      <!-- TODO(widget): p:dataTable bound to laborataryReportController.testWiseCountDtos not emitted: table_attributes_unsupported (column:rendered) -->
      <button type="button" routerLink="/test-wise-count-print" [queryParams]="conversation.carried()">test-wise-count-print</button>
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=cmbProIns update=cmbProDept) bound to toInstitution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class TestWiseCountDtoComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    visitType: [''],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toInstitution: [''],
    toDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected laborataryReportController: { fromDate: string | null; toDate: string | null; visitType: string | null; totalCount: number | null; totalHosFee: number | null; totalProFee: number | null; totalReagentFee: number | null; totalCCFee: number | null; totalAdditionalFee: number | null; totalNetHosFee: number | null; totalDiscount: number | null; totalNetTotal: number | null; testWiseCountDtos: LaborataryReportControllerTestWiseCountDtosView[] } = { fromDate: null, toDate: null, visitType: null, totalCount: null, totalHosFee: null, totalProFee: null, totalReagentFee: null, totalCCFee: null, totalAdditionalFee: null, totalNetHosFee: null, totalDiscount: null, totalNetTotal: null, testWiseCountDtos: [] };

  protected paymentSchemeController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly laborataryReportControllerApi: LaborataryReportControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.laborataryReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.laborataryReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('laborataryReportController.fromDate', error); },
    });
    this.laborataryReportControllerApi.getToDate().subscribe({
      next: (value) => { this.laborataryReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('laborataryReportController.toDate', error); },
    });
    this.laborataryReportControllerApi.getVisitType().subscribe({
      next: (value) => { this.laborataryReportController.visitType = value; if (value != null) { this.form.patchValue({ visitType: value }); } },
      error: (error: unknown) => { console.error('laborataryReportController.visitType', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.paymentSchemeControllerApi.getItems().subscribe({
      next: (value) => { this.paymentSchemeController.items = value;  },
      error: (error: unknown) => { console.error('paymentSchemeController.items', error); },
    });
    this.laborataryReportControllerApi.getTotalCount().subscribe({
      next: (value) => { this.laborataryReportController.totalCount = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalCount', error); },
    });
    this.laborataryReportControllerApi.getTotalHosFee().subscribe({
      next: (value) => { this.laborataryReportController.totalHosFee = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalHosFee', error); },
    });
    this.laborataryReportControllerApi.getTotalProFee().subscribe({
      next: (value) => { this.laborataryReportController.totalProFee = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalProFee', error); },
    });
    this.laborataryReportControllerApi.getTotalReagentFee().subscribe({
      next: (value) => { this.laborataryReportController.totalReagentFee = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalReagentFee', error); },
    });
    this.laborataryReportControllerApi.getTotalCCFee().subscribe({
      next: (value) => { this.laborataryReportController.totalCCFee = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalCCFee', error); },
    });
    this.laborataryReportControllerApi.getTotalAdditionalFee().subscribe({
      next: (value) => { this.laborataryReportController.totalAdditionalFee = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalAdditionalFee', error); },
    });
    this.laborataryReportControllerApi.getTotalNetHosFee().subscribe({
      next: (value) => { this.laborataryReportController.totalNetHosFee = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalNetHosFee', error); },
    });
    this.laborataryReportControllerApi.getTotalDiscount().subscribe({
      next: (value) => { this.laborataryReportController.totalDiscount = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalDiscount', error); },
    });
    this.laborataryReportControllerApi.getTotalNetTotal().subscribe({
      next: (value) => { this.laborataryReportController.totalNetTotal = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalNetTotal', error); },
    });
    this.laborataryReportControllerApi.getTestWiseCountDtos().subscribe({
      next: (value) => { this.laborataryReportController.testWiseCountDtos = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.testWiseCountDtos', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  protected processLabTestWiseCountReportDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: laborataryReportController.processLabTestWiseCountReportDto
    // business logic not yet extracted for processLabTestWiseCountReportDto — see eir::uir's module docs
    console.warn("processLabTestWiseCountReportDto: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected resetAllFiltersExceptDateRange(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: laborataryReportController.resetAllFiltersExceptDateRange
    // business logic not yet extracted for resetAllFiltersExceptDateRange — see eir::uir's module docs
    console.warn("resetAllFiltersExceptDateRange: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
