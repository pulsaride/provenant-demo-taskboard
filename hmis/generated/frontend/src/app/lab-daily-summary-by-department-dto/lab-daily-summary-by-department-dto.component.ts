import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { OpdReportControllerApi } from '../api/opd-report-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';
import { OpdReportControllerLabDailySummaryDtosView } from '../api/models';

@Component({
  selector: 'app-lab-daily-summary-by-department-dto',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="generateDailyLabSummaryByDepartmentDto()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.institution.address not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.department.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      @for (row of opdReportController.labDailySummaryDtos; track $index) {
        <tr style="font-size: 12px;">
          <td>{{ row.itemName }}</td>
          <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
          </td>
          <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
          </td>
          <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
          </td>
          <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
          </td>
          <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
          </td>
          <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
          </td>
          <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
          </td>
          <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
          </td>
          <td class="text-end">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
          </td>
        </tr>
      }
      <span>{{ displayValues.totalAdditionCashValue }}</span>
      <span>{{ displayValues.totalAdditionCardValue }}</span>
      <span>{{ displayValues.totalAdditionFundTransferValue }}</span>
      <span>{{ displayValues.totalAdditionCreditValue }}</span>
      <span>{{ displayValues.totalAdditionInwardCreditValue }}</span>
      <span>{{ displayValues.totalAdditionOtherValue }}</span>
      <span>{{ displayValues.totalAdditionTotalValue }}</span>
      <span>{{ displayValues.totalAdditionDiscountValue }}</span>
      <span>{{ displayValues.totalAdditionServiceChargeValue }}</span>
      <!-- TODO(widget): ui:repeat bound to opdReportController.bundle.rows not emitted: endpoint_not_available -->
      <span>{{ displayValues.totalDeductionCashValue }}</span>
      <span>{{ displayValues.totalDeductionCardValue }}</span>
      <span>{{ displayValues.totalDeductionFundTransferValue }}</span>
      <span>{{ displayValues.totalDeductionCreditValue }}</span>
      <span>{{ displayValues.totalDeductionInwardCreditValue }}</span>
      <span>{{ displayValues.totalDeductionOtherValue }}</span>
      <span>{{ displayValues.totalDeductionTotalValue }}</span>
      <span>{{ displayValues.totalDeductionDiscountValue }}</span>
      <span>{{ displayValues.totalDeductionServiceChargeValue }}</span>
      <span>{{ displayValues.currentDate }}</span>
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=change process=&#64;this update=&#64;all) bound to department: ajax_update_search_expression:&#64;all -->
    </form>
  `,
})
export class LabDailySummaryByDepartmentDtoComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string; totalAdditionCashValue: number; totalAdditionCardValue: number; totalAdditionFundTransferValue: number; totalAdditionCreditValue: number; totalAdditionInwardCreditValue: number; totalAdditionOtherValue: number; totalAdditionTotalValue: number; totalAdditionDiscountValue: number; totalAdditionServiceChargeValue: number; totalDeductionCashValue: number; totalDeductionCardValue: number; totalDeductionFundTransferValue: number; totalDeductionCreditValue: number; totalDeductionInwardCreditValue: number; totalDeductionOtherValue: number; totalDeductionTotalValue: number; totalDeductionDiscountValue: number; totalDeductionServiceChargeValue: number; currentDate: string } = { name: '', fromDate: '', toDate: '', totalAdditionCashValue: 0, totalAdditionCardValue: 0, totalAdditionFundTransferValue: 0, totalAdditionCreditValue: 0, totalAdditionInwardCreditValue: 0, totalAdditionOtherValue: 0, totalAdditionTotalValue: 0, totalAdditionDiscountValue: 0, totalAdditionServiceChargeValue: 0, totalDeductionCashValue: 0, totalDeductionCardValue: 0, totalDeductionFundTransferValue: 0, totalDeductionCreditValue: 0, totalDeductionInwardCreditValue: 0, totalDeductionOtherValue: 0, totalDeductionTotalValue: 0, totalDeductionDiscountValue: 0, totalDeductionServiceChargeValue: 0, currentDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected opdReportController: { fromDate: string | null; toDate: string | null; totalAdditionCashValue: number | null; totalAdditionCardValue: number | null; totalAdditionFundTransferValue: number | null; totalAdditionCreditValue: number | null; totalAdditionInwardCreditValue: number | null; totalAdditionOtherValue: number | null; totalAdditionTotalValue: number | null; totalAdditionDiscountValue: number | null; totalAdditionServiceChargeValue: number | null; totalDeductionCashValue: number | null; totalDeductionCardValue: number | null; totalDeductionFundTransferValue: number | null; totalDeductionCreditValue: number | null; totalDeductionInwardCreditValue: number | null; totalDeductionOtherValue: number | null; totalDeductionTotalValue: number | null; totalDeductionDiscountValue: number | null; totalDeductionServiceChargeValue: number | null; labDailySummaryDtos: OpdReportControllerLabDailySummaryDtosView[] } = { fromDate: null, toDate: null, totalAdditionCashValue: null, totalAdditionCardValue: null, totalAdditionFundTransferValue: null, totalAdditionCreditValue: null, totalAdditionInwardCreditValue: null, totalAdditionOtherValue: null, totalAdditionTotalValue: null, totalAdditionDiscountValue: null, totalAdditionServiceChargeValue: null, totalDeductionCashValue: null, totalDeductionCardValue: null, totalDeductionFundTransferValue: null, totalDeductionCreditValue: null, totalDeductionInwardCreditValue: null, totalDeductionOtherValue: null, totalDeductionTotalValue: null, totalDeductionDiscountValue: null, totalDeductionServiceChargeValue: null, labDailySummaryDtos: [] };

  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly opdReportControllerApi: OpdReportControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.opdReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.opdReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('opdReportController.fromDate', error); },
    });
    this.opdReportControllerApi.getToDate().subscribe({
      next: (value) => { this.opdReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('opdReportController.toDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.opdReportControllerApi.getTotalAdditionCashValue().subscribe({
      next: (value) => { this.opdReportController.totalAdditionCashValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalAdditionCashValue', error); },
    });
    this.opdReportControllerApi.getTotalAdditionCardValue().subscribe({
      next: (value) => { this.opdReportController.totalAdditionCardValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalAdditionCardValue', error); },
    });
    this.opdReportControllerApi.getTotalAdditionFundTransferValue().subscribe({
      next: (value) => { this.opdReportController.totalAdditionFundTransferValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalAdditionFundTransferValue', error); },
    });
    this.opdReportControllerApi.getTotalAdditionCreditValue().subscribe({
      next: (value) => { this.opdReportController.totalAdditionCreditValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalAdditionCreditValue', error); },
    });
    this.opdReportControllerApi.getTotalAdditionInwardCreditValue().subscribe({
      next: (value) => { this.opdReportController.totalAdditionInwardCreditValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalAdditionInwardCreditValue', error); },
    });
    this.opdReportControllerApi.getTotalAdditionOtherValue().subscribe({
      next: (value) => { this.opdReportController.totalAdditionOtherValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalAdditionOtherValue', error); },
    });
    this.opdReportControllerApi.getTotalAdditionTotalValue().subscribe({
      next: (value) => { this.opdReportController.totalAdditionTotalValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalAdditionTotalValue', error); },
    });
    this.opdReportControllerApi.getTotalAdditionDiscountValue().subscribe({
      next: (value) => { this.opdReportController.totalAdditionDiscountValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalAdditionDiscountValue', error); },
    });
    this.opdReportControllerApi.getTotalAdditionServiceChargeValue().subscribe({
      next: (value) => { this.opdReportController.totalAdditionServiceChargeValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalAdditionServiceChargeValue', error); },
    });
    this.opdReportControllerApi.getTotalDeductionCashValue().subscribe({
      next: (value) => { this.opdReportController.totalDeductionCashValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalDeductionCashValue', error); },
    });
    this.opdReportControllerApi.getTotalDeductionCardValue().subscribe({
      next: (value) => { this.opdReportController.totalDeductionCardValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalDeductionCardValue', error); },
    });
    this.opdReportControllerApi.getTotalDeductionFundTransferValue().subscribe({
      next: (value) => { this.opdReportController.totalDeductionFundTransferValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalDeductionFundTransferValue', error); },
    });
    this.opdReportControllerApi.getTotalDeductionCreditValue().subscribe({
      next: (value) => { this.opdReportController.totalDeductionCreditValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalDeductionCreditValue', error); },
    });
    this.opdReportControllerApi.getTotalDeductionInwardCreditValue().subscribe({
      next: (value) => { this.opdReportController.totalDeductionInwardCreditValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalDeductionInwardCreditValue', error); },
    });
    this.opdReportControllerApi.getTotalDeductionOtherValue().subscribe({
      next: (value) => { this.opdReportController.totalDeductionOtherValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalDeductionOtherValue', error); },
    });
    this.opdReportControllerApi.getTotalDeductionTotalValue().subscribe({
      next: (value) => { this.opdReportController.totalDeductionTotalValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalDeductionTotalValue', error); },
    });
    this.opdReportControllerApi.getTotalDeductionDiscountValue().subscribe({
      next: (value) => { this.opdReportController.totalDeductionDiscountValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalDeductionDiscountValue', error); },
    });
    this.opdReportControllerApi.getTotalDeductionServiceChargeValue().subscribe({
      next: (value) => { this.opdReportController.totalDeductionServiceChargeValue = value;  },
      error: (error: unknown) => { console.error('opdReportController.totalDeductionServiceChargeValue', error); },
    });
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
    this.opdReportControllerApi.getLabDailySummaryDtos().subscribe({
      next: (value) => { this.opdReportController.labDailySummaryDtos = value;  },
      error: (error: unknown) => { console.error('opdReportController.labDailySummaryDtos', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  protected generateDailyLabSummaryByDepartmentDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: opdReportController.generateDailyLabSummaryByDepartmentDto
    // business logic not yet extracted for generateDailyLabSummaryByDepartmentDto — see eir::uir's module docs
    console.warn("generateDailyLabSummaryByDepartmentDto: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
