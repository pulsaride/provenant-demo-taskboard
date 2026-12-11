import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';
import { ReportControllerApi } from '../api/report-controller.api';
import { PatientInvestigationStatus } from '../api/models';

@Component({
  selector: 'app-investigation-month-end-detailed',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="listBillItemsForCcs()" data-legacy-body>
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="fromInstitution" formControlName="fromInstitution" (change)="ajax_fromInstitution_valueChange()">
        <option [ngValue]="null">All</option>
        @for (item of collectingCentresAndManagedInstitutionsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="fromInstitution" formControlName="fromInstitution" (change)="ajax_fromInstitution_valueChange()">
        <option [ngValue]="null">All</option>
        @for (item of collectingCentresAndManagedInstitutionsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="patientInvestigationStatus" formControlName="patientInvestigationStatus">
        <option [ngValue]="null">Any</option>
        @for (item of patientInvestigationStatusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to patientInvestigationStatus not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:selectBooleanButton bound to showPaymentData not emitted: widget_attributes_unsupported (disabled, offIcon, onIcon) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="fromDepartment" formControlName="fromDepartment">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: filter -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(p:ajax event= update=gpDetails) bound to patientInvestigationStatus: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=gpDetails) bound to reportController.showPaymentData: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InvestigationMonthEndDetailedComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly collectingCentresAndManagedInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly patientInvestigationStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    patientInvestigationStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { patientInvestigationStatuses: Record<string, string>[] } = { patientInvestigationStatuses: [] };

  protected patientInvestigationController: { fromDate: string | null; patientInvestigationStatus: PatientInvestigationStatus | null } = { fromDate: null, patientInvestigationStatus: null };

  protected reportController: { showPaymentData: boolean | null } = { showPaymentData: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientInvestigationControllerApi.getFromDate().subscribe({
      next: (value) => { this.patientInvestigationController.fromDate = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.fromDate */ },
      error: (error: unknown) => { console.error('patientInvestigationController.fromDate', error); },
    });
    this.patientInvestigationControllerApi.getPatientInvestigationStatus().subscribe({
      next: (value) => { this.patientInvestigationController.patientInvestigationStatus = value;  },
      error: (error: unknown) => { console.error('patientInvestigationController.patientInvestigationStatus', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.enumController.patientInvestigationStatuses = value;  },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses', error); },
    });
    this.reportControllerApi.getShowPaymentData().subscribe({
      next: (value) => { this.reportController.showPaymentData = value; /* TODO(read): scalar_control_not_proven: reportController.showPaymentData */ },
      error: (error: unknown) => { console.error('reportController.showPaymentData', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.patientInvestigationStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses items', error); },
    });
  }

  protected listBillItemsForCcs(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientInvestigationController.listBillItemsForCcs
    // business logic not yet extracted for listBillItemsForCcs — see eir::uir's module docs
    console.warn("listBillItemsForCcs: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_fromInstitution_valueChange(): void {
    if (this.form.controls['fromInstitution'].invalid) {
      this.form.controls['fromInstitution'].markAsTouched();
      return;
    }
  }

  protected ajax_fromInstitution_valueChange_2(): void {
    if (this.form.controls['fromInstitution'].invalid) {
      this.form.controls['fromInstitution'].markAsTouched();
      return;
    }
  }
}
