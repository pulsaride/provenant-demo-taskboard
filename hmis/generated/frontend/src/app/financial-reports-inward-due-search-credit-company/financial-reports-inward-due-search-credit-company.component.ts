import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CreditCompanyDueControllerApi } from '../api/credit-company-due-controller.api';

@Component({
  selector: 'app-financial-reports-inward-due-search-credit-company',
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institutionOfDepartment" formControlName="institutionOfDepartment">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institutionOfDepartment not reproduced: filter -->
      <button type="button" (click)="createInwardCreditDueWithAdditionalFilters()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="exportDueSearchCreditCompanyToExcel()" [disabled]="submitting()">Excel </button>
      <button type="button" (click)="exportDueSearchCreditCompanyToPdf()" [disabled]="submitting()">PDF </button>
      <!-- TODO(widget): p:dataTable bound to creditCompanyDueController.billInstitutionEncounterMap.entrySet not emitted: repeat_source_unproven -->
      <!-- TODO(f:ajax event=dateSelect process=toDate &#64;this update=lst) bound to creditCompanyDueController.fromDate: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect process=&#64;this fromDate update=lst) bound to creditCompanyDueController.toDate: ajax_owner_not_emitted -->
    </form>
  `,
})
export class FinancialReportsInwardDueSearchCreditCompanyComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institutionOfDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected creditCompanyDueController: { fromDate: string | null; toDate: string | null; gopAmount: number | null; paidByCompany: number | null; payableByCompany: number | null } = { fromDate: null, toDate: null, gopAmount: null, paidByCompany: null, payableByCompany: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly creditCompanyDueControllerApi: CreditCompanyDueControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.creditCompanyDueControllerApi.getFromDate().subscribe({
      next: (value) => { this.creditCompanyDueController.fromDate = value; /* TODO(read): scalar_control_not_proven: creditCompanyDueController.fromDate */ },
      error: (error: unknown) => { console.error('creditCompanyDueController.fromDate', error); },
    });
    this.creditCompanyDueControllerApi.getToDate().subscribe({
      next: (value) => { this.creditCompanyDueController.toDate = value; /* TODO(read): scalar_control_not_proven: creditCompanyDueController.toDate */ },
      error: (error: unknown) => { console.error('creditCompanyDueController.toDate', error); },
    });
    this.creditCompanyDueControllerApi.getGopAmount().subscribe({
      next: (value) => { this.creditCompanyDueController.gopAmount = value;  },
      error: (error: unknown) => { console.error('creditCompanyDueController.gopAmount', error); },
    });
    this.creditCompanyDueControllerApi.getPaidByCompany().subscribe({
      next: (value) => { this.creditCompanyDueController.paidByCompany = value;  },
      error: (error: unknown) => { console.error('creditCompanyDueController.paidByCompany', error); },
    });
    this.creditCompanyDueControllerApi.getPayableByCompany().subscribe({
      next: (value) => { this.creditCompanyDueController.payableByCompany = value;  },
      error: (error: unknown) => { console.error('creditCompanyDueController.payableByCompany', error); },
    });
  }

  protected createInwardCreditDueWithAdditionalFilters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: creditCompanyDueController.createInwardCreditDueWithAdditionalFilters
    // business logic not yet extracted for createInwardCreditDueWithAdditionalFilters — see eir::uir's module docs
    console.warn("createInwardCreditDueWithAdditionalFilters: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportDueSearchCreditCompanyToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: creditCompanyDueController.exportDueSearchCreditCompanyToExcel
    // business logic not yet extracted for exportDueSearchCreditCompanyToExcel — see eir::uir's module docs
    console.warn("exportDueSearchCreditCompanyToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportDueSearchCreditCompanyToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: creditCompanyDueController.exportDueSearchCreditCompanyToPdf
    // business logic not yet extracted for exportDueSearchCreditCompanyToPdf — see eir::uir's module docs
    console.warn("exportDueSearchCreditCompanyToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
