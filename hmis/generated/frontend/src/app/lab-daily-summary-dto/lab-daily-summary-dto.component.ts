import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { LaborataryReportControllerApi } from '../api/laboratary-report-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-lab-daily-summary-dto',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="generateDailyLabSummaryByDepartment()">
      <!-- TODO(ui_text): layout_attributes_unsupported:class -->
      <!-- TODO(ui_text): layout_attributes_unsupported:class -->
      <label>From</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <label>To</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <div class="form-group"><span class="fa mr-2"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Institution</label></div>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter -->
      <div class="form-group"><span class="fa mr-2"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Site</label></div>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter -->
      <div class="form-group"><span class="fa mr-2"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Department</label></div>
      <!-- TODO(ui_text): panel_group_attribute:id -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(widget): p:selectOneMenu bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <button type="submit" [disabled]="submitting()">Process </button>
      <!-- TODO(ui_text): command_text_not_carried -->
      <div class="ui-panel">
        <div class="ui-panel-content">
          <!-- TODO(ui_text): panel_group_attribute:id -->
          <div class="header">
            <div class="d-flex justify-content-center text-5" style="font-weight: 700; font-size: 16px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center text-2" style="font-weight: 700; font-size: 12px;"> <!-- TODO(widget): output bound to sessionController.institution.address not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center text-5" style="font-weight: 400; font-size: 14px;"><!-- TODO(ui_text): text_expression_not_carried --></div>
            <div class="d-flex justify-content-center text-5" style="font-weight: 700; font-size: 14px;"> <!-- TODO(widget): output bound to laborataryReportController.department.name not emitted: endpoint_not_available --> </div>
          </div>
          <!-- TODO(ui_text): layout_attributes_unsupported:class -->
          <label>Department</label>
          <label>:</label>
          <span>{{ displayValues.name }}</span>
          <label>9B Number</label>
          <label>:</label>
          <label>From</label>
          <label>:</label>
          <span>{{ displayValues.fromDate }}</span>
          <label>To</label>
          <label>:</label>
          <span>{{ displayValues.toDate }}</span>
          <table class="table table-hover mt-3" style="font-size: 12px;">
            <thead>
              <tr style="font-size: 12px;">
                <th>(+) Additions</th>
                <th class="text-end"> Cash</th>
                <th class="text-end"> Card</th>
                <th class="text-end"> Online Settlement</th>
                <th class="text-end"> Credit</th>
                <th class="text-end"> Inward Credit</th>
                <th class="text-end"> Other</th>
                <th class="text-end"> Total</th>
                <th class="text-end"> Discount</th>
                <th class="text-end"> Service Charge</th>
              </tr>
            </thead>
            <tbody>
      <!-- TODO(widget): ui:repeat bound to laborataryReportController.bundleReport.reportTemplateRows not emitted: endpoint_not_available -->
              <tr style="font-weight: 700; border-bottom: 1px solid; border-top: 2px solid; font-size: 12px;">
                <td style="">Total Additions</td>
                <td class="text-end">
                  <span>{{ displayValues.totalAdditionCashValue }}</span>
                </td>
                <td class="text-end">
                  <span>{{ displayValues.totalAdditionCardValue }}</span>
                </td>
                <td class="text-end">
                  <span>{{ displayValues.totalAdditionOnlineSettlementValue }}</span>
                </td>
                <td class="text-end">
                  <span>{{ displayValues.totalAdditionCreditValue }}</span>
                </td>
                <td class="text-end">
                  <span>{{ displayValues.totalAdditionInwardCreditValue }}</span>
                </td>
                <td class="text-end">
                  <span>{{ displayValues.totalAdditionOtherValue }}</span>
                </td>
                <td class="text-end">
                  <span>{{ displayValues.totalAdditionTotalValue }}</span>
                </td>
                <td class="text-end">
                  <span>{{ displayValues.totalAdditionDiscountValue }}</span>
                </td>
                <td class="text-end">
                  <span>{{ displayValues.totalAdditionServiceChargeValue }}</span>
                </td>
              </tr>
              <tr style="font-weight: 700; font-size: 12px;">
                <td colspan="10">(-) Deductions</td>
              </tr>
      <!-- TODO(widget): ui:repeat bound to laborataryReportController.bundle.rows not emitted: endpoint_not_available -->
              <tr style="font-weight: 700; border-bottom: 1px solid; border-top: 2px solid; font-size: 12px;">
                <td style="">Total Deductions</td>
                <td class="text-end">
                  <span>{{ displayValues.totalDeductionCashValue }}</span>
                </td>
                <td class="text-end">
                  <span>{{ displayValues.totalDeductionCardValue }}</span>
                </td>
                <td class="text-end">
                  <span>{{ displayValues.totalDeductionOnlineSettlementValue }}</span>
                </td>
                <td class="text-end">
                  <span>{{ displayValues.totalDeductionCreditValue }}</span>
                </td>
                <td class="text-end">
                  <span>{{ displayValues.totalDeductionInwardCreditValue }}</span>
                </td>
                <td class="text-end">
                  <span>{{ displayValues.totalDeductionOtherValue }}</span>
                </td>
                <td class="text-end">
                  <span>{{ displayValues.totalDeductionTotalValue }}</span>
                </td>
                <td class="text-end">
                  <span>{{ displayValues.totalDeductionDiscountValue }}</span>
                </td>
                <td class="text-end">
                  <span>{{ displayValues.totalDeductionServiceChargeValue }}</span>
                </td>
              </tr>
              <tr style="font-weight: 700; border-bottom: 1px double black; font-size: 12px;">
                <td style="">Cash Balance (According to System)</td>
                <td class="text-end"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                <td class="text-end"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                <td class="text-end"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                <td class="text-end"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                <td class="text-end"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                <td class="text-end"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                <td class="text-end"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                <td class="text-end"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                <td class="text-end"><!-- TODO(ui_text): output_label_text_not_carried --></td>
              </tr>
              <tr style="font-weight: 500; font-size: 12px">
                <td style="">Actual Cash in hand</td>
                <td class="text-end"></td>
                <td class="text-end"></td>
                <td class="text-end"></td>
                <td class="text-end"></td>
                <td class="text-end"></td>
                <td class="text-end"></td>
                <td class="text-end"></td>
                <td class="text-end"></td>
                <td class="text-end"></td>
              </tr>
              <tr style="font-weight: 500; font-size: 12px">
                <td style="">Excess/Shortage</td>
                <td class="text-end"></td>
                <td class="text-end"></td>
                <td class="text-end"></td>
                <td class="text-end"></td>
                <td class="text-end"></td>
                <td class="text-end"></td>
                <td class="text-end"></td>
                <td class="text-end"></td>
                <td class="text-end"></td>
              </tr>
            </tbody>
          </table>
          <div class="text-end text-capitalize" style="font-size: 12px">
            Printed &#64;
            <span>{{ displayValues.currentDate }}</span>
            by
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
          </div>
        </div>
      </div>
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class LabDailySummaryDtoComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string; totalAdditionCashValue: number; totalAdditionCardValue: number; totalAdditionOnlineSettlementValue: number; totalAdditionCreditValue: number; totalAdditionInwardCreditValue: number; totalAdditionOtherValue: number; totalAdditionTotalValue: number; totalAdditionDiscountValue: number; totalAdditionServiceChargeValue: number; totalDeductionCashValue: number; totalDeductionCardValue: number; totalDeductionOnlineSettlementValue: number; totalDeductionCreditValue: number; totalDeductionInwardCreditValue: number; totalDeductionOtherValue: number; totalDeductionTotalValue: number; totalDeductionDiscountValue: number; totalDeductionServiceChargeValue: number; currentDate: string } = { name: '', fromDate: '', toDate: '', totalAdditionCashValue: 0, totalAdditionCardValue: 0, totalAdditionOnlineSettlementValue: 0, totalAdditionCreditValue: 0, totalAdditionInwardCreditValue: 0, totalAdditionOtherValue: 0, totalAdditionTotalValue: 0, totalAdditionDiscountValue: 0, totalAdditionServiceChargeValue: 0, totalDeductionCashValue: 0, totalDeductionCardValue: 0, totalDeductionOnlineSettlementValue: 0, totalDeductionCreditValue: 0, totalDeductionInwardCreditValue: 0, totalDeductionOtherValue: 0, totalDeductionTotalValue: 0, totalDeductionDiscountValue: 0, totalDeductionServiceChargeValue: 0, currentDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected laborataryReportController: { fromDate: string | null; toDate: string | null; totalAdditionCashValue: number | null; totalAdditionCardValue: number | null; totalAdditionOnlineSettlementValue: number | null; totalAdditionCreditValue: number | null; totalAdditionInwardCreditValue: number | null; totalAdditionOtherValue: number | null; totalAdditionTotalValue: number | null; totalAdditionDiscountValue: number | null; totalAdditionServiceChargeValue: number | null; totalDeductionCashValue: number | null; totalDeductionCardValue: number | null; totalDeductionOnlineSettlementValue: number | null; totalDeductionCreditValue: number | null; totalDeductionInwardCreditValue: number | null; totalDeductionOtherValue: number | null; totalDeductionTotalValue: number | null; totalDeductionDiscountValue: number | null; totalDeductionServiceChargeValue: number | null } = { fromDate: null, toDate: null, totalAdditionCashValue: null, totalAdditionCardValue: null, totalAdditionOnlineSettlementValue: null, totalAdditionCreditValue: null, totalAdditionInwardCreditValue: null, totalAdditionOtherValue: null, totalAdditionTotalValue: null, totalAdditionDiscountValue: null, totalAdditionServiceChargeValue: null, totalDeductionCashValue: null, totalDeductionCardValue: null, totalDeductionOnlineSettlementValue: null, totalDeductionCreditValue: null, totalDeductionInwardCreditValue: null, totalDeductionOtherValue: null, totalDeductionTotalValue: null, totalDeductionDiscountValue: null, totalDeductionServiceChargeValue: null };

  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly laborataryReportControllerApi: LaborataryReportControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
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
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.laborataryReportControllerApi.getTotalAdditionCashValue().subscribe({
      next: (value) => { this.laborataryReportController.totalAdditionCashValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalAdditionCashValue', error); },
    });
    this.laborataryReportControllerApi.getTotalAdditionCardValue().subscribe({
      next: (value) => { this.laborataryReportController.totalAdditionCardValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalAdditionCardValue', error); },
    });
    this.laborataryReportControllerApi.getTotalAdditionOnlineSettlementValue().subscribe({
      next: (value) => { this.laborataryReportController.totalAdditionOnlineSettlementValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalAdditionOnlineSettlementValue', error); },
    });
    this.laborataryReportControllerApi.getTotalAdditionCreditValue().subscribe({
      next: (value) => { this.laborataryReportController.totalAdditionCreditValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalAdditionCreditValue', error); },
    });
    this.laborataryReportControllerApi.getTotalAdditionInwardCreditValue().subscribe({
      next: (value) => { this.laborataryReportController.totalAdditionInwardCreditValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalAdditionInwardCreditValue', error); },
    });
    this.laborataryReportControllerApi.getTotalAdditionOtherValue().subscribe({
      next: (value) => { this.laborataryReportController.totalAdditionOtherValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalAdditionOtherValue', error); },
    });
    this.laborataryReportControllerApi.getTotalAdditionTotalValue().subscribe({
      next: (value) => { this.laborataryReportController.totalAdditionTotalValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalAdditionTotalValue', error); },
    });
    this.laborataryReportControllerApi.getTotalAdditionDiscountValue().subscribe({
      next: (value) => { this.laborataryReportController.totalAdditionDiscountValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalAdditionDiscountValue', error); },
    });
    this.laborataryReportControllerApi.getTotalAdditionServiceChargeValue().subscribe({
      next: (value) => { this.laborataryReportController.totalAdditionServiceChargeValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalAdditionServiceChargeValue', error); },
    });
    this.laborataryReportControllerApi.getTotalDeductionCashValue().subscribe({
      next: (value) => { this.laborataryReportController.totalDeductionCashValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalDeductionCashValue', error); },
    });
    this.laborataryReportControllerApi.getTotalDeductionCardValue().subscribe({
      next: (value) => { this.laborataryReportController.totalDeductionCardValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalDeductionCardValue', error); },
    });
    this.laborataryReportControllerApi.getTotalDeductionOnlineSettlementValue().subscribe({
      next: (value) => { this.laborataryReportController.totalDeductionOnlineSettlementValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalDeductionOnlineSettlementValue', error); },
    });
    this.laborataryReportControllerApi.getTotalDeductionCreditValue().subscribe({
      next: (value) => { this.laborataryReportController.totalDeductionCreditValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalDeductionCreditValue', error); },
    });
    this.laborataryReportControllerApi.getTotalDeductionInwardCreditValue().subscribe({
      next: (value) => { this.laborataryReportController.totalDeductionInwardCreditValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalDeductionInwardCreditValue', error); },
    });
    this.laborataryReportControllerApi.getTotalDeductionOtherValue().subscribe({
      next: (value) => { this.laborataryReportController.totalDeductionOtherValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalDeductionOtherValue', error); },
    });
    this.laborataryReportControllerApi.getTotalDeductionTotalValue().subscribe({
      next: (value) => { this.laborataryReportController.totalDeductionTotalValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalDeductionTotalValue', error); },
    });
    this.laborataryReportControllerApi.getTotalDeductionDiscountValue().subscribe({
      next: (value) => { this.laborataryReportController.totalDeductionDiscountValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalDeductionDiscountValue', error); },
    });
    this.laborataryReportControllerApi.getTotalDeductionServiceChargeValue().subscribe({
      next: (value) => { this.laborataryReportController.totalDeductionServiceChargeValue = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalDeductionServiceChargeValue', error); },
    });
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
  }

  protected generateDailyLabSummaryByDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: laborataryReportController.generateDailyLabSummaryByDepartment
    // business logic not yet extracted for generateDailyLabSummaryByDepartment — see eir::uir's module docs
    console.warn("generateDailyLabSummaryByDepartment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
