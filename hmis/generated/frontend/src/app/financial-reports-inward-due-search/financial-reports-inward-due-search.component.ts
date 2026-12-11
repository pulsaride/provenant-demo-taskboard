import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CreditCompanyDueControllerApi } from '../api/credit-company-due-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-financial-reports-inward-due-search',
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
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">All BHT Types</option>
        @for (item of paymentMethodForAdmissionOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institutionOfDepartment" formControlName="institutionOfDepartment">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institutionOfDepartment not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">All Admission Type</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass -->
      <button type="button" (click)="createInwardCashDueData()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="exportInwardCashDueToExcel()" [disabled]="submitting()">Excel </button>
      <button type="button" (click)="exportInwardCashDueToPdf()" [disabled]="submitting()">PDF </button>
      <!-- TODO(widget): ui:repeat bound to creditCompanyDueController.institutionBillPatientEncounterMap.entrySet not emitted: repeat_source_unproven -->
      <span>{{ displayValues.billed }}</span>
      <span>{{ displayValues.payableByPatient }}</span>
      <span>{{ displayValues.paidByPatient }}</span>
      <span>{{ displayValues.paidByCompany }}</span>
      <!-- TODO(f:ajax event=itemSelect process=&#64;this) bound to institution: ajax_event_unsupported:itemSelect -->
    </form>
  `,
})
export class FinancialReportsInwardDueSearchComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { billed: number; payableByPatient: number; paidByPatient: number; paidByCompany: number } = { billed: 0, payableByPatient: 0, paidByPatient: 0, paidByCompany: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institutionOfDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [''],
  });


  protected creditCompanyDueController: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; billed: number | null; payableByPatient: number | null; paidByPatient: number | null; paidByCompany: number | null } = { fromDate: null, toDate: null, paymentMethod: null, billed: null, payableByPatient: null, paidByPatient: null, paidByCompany: null };

  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly creditCompanyDueControllerApi: CreditCompanyDueControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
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
    this.creditCompanyDueControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.creditCompanyDueController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('creditCompanyDueController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.creditCompanyDueControllerApi.getBilled().subscribe({
      next: (value) => { this.creditCompanyDueController.billed = value;  },
      error: (error: unknown) => { console.error('creditCompanyDueController.billed', error); },
    });
    this.creditCompanyDueControllerApi.getPayableByPatient().subscribe({
      next: (value) => { this.creditCompanyDueController.payableByPatient = value;  },
      error: (error: unknown) => { console.error('creditCompanyDueController.payableByPatient', error); },
    });
    this.creditCompanyDueControllerApi.getPaidByPatient().subscribe({
      next: (value) => { this.creditCompanyDueController.paidByPatient = value;  },
      error: (error: unknown) => { console.error('creditCompanyDueController.paidByPatient', error); },
    });
    this.creditCompanyDueControllerApi.getPaidByCompany().subscribe({
      next: (value) => { this.creditCompanyDueController.paidByCompany = value;  },
      error: (error: unknown) => { console.error('creditCompanyDueController.paidByCompany', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
    });
  }

  protected createInwardCashDueData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: creditCompanyDueController.createInwardCashDueData
    // business logic not yet extracted for createInwardCashDueData — see eir::uir's module docs
    console.warn("createInwardCashDueData: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportInwardCashDueToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: creditCompanyDueController.exportInwardCashDueToExcel
    // business logic not yet extracted for exportInwardCashDueToExcel — see eir::uir's module docs
    console.warn("exportInwardCashDueToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportInwardCashDueToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: creditCompanyDueController.exportInwardCashDueToPdf
    // business logic not yet extracted for exportInwardCashDueToPdf — see eir::uir's module docs
    console.warn("exportInwardCashDueToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
