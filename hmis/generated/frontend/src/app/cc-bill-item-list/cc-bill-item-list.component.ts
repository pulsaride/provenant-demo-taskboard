import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';
import { PatientInvestigationStatus, SearchDateType } from '../api/models';

@Component({
  selector: 'app-cc-bill-item-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="listBillItemsForCcs()" data-legacy-body>
      <!-- TODO(ui_text): template_not_carried:template_not_captured -->
      <!-- TODO(ui_text): define_without_template -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="searchDateType" formControlName="searchDateType">
        @for (item of searchDateTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to searchDateType not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="patientInvestigationStatus" formControlName="patientInvestigationStatus">
        <option [ngValue]="null">Any</option>
        @for (item of patientInvestigationStatusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to patientInvestigationStatus not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="equipment" formControlName="equipment">
        <option [ngValue]="null">Any</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to equipment not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="route" formControlName="route">
        <option [ngValue]="null">Any</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to route not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:autoComplete bound to collectionCenter not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to performingInstitution not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="performingDepartment" formControlName="performingDepartment">
        <option [ngValue]="null">Any</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to performingDepartment not reproduced: class -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to patientInvestigationController.billItems not emitted: table_attributes_unsupported (column:class, column:rendered, column:sortBy) -->
      <!-- TODO(p:ajax event= process=acPIns update=gpPDept) bound to patientInvestigationController.performingInstitution: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CcBillItemListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly searchDateTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly patientInvestigationStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    searchDateType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    patientInvestigationStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    equipment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    route: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    performingDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { searchDateTypes: Record<string, string>[]; patientInvestigationStatuses: Record<string, string>[] } = { searchDateTypes: [], patientInvestigationStatuses: [] };

  protected patientInvestigationController: { searchDateType: SearchDateType | null; fromDate: string | null; toDate: string | null; patientInvestigationStatus: PatientInvestigationStatus | null; hospitalFeeTotal: number | null; ccFeeTotal: number | null; staffFeeTotal: number | null; grossFeeTotal: number | null; discountTotal: number | null; netTotal: number | null } = { searchDateType: null, fromDate: null, toDate: null, patientInvestigationStatus: null, hospitalFeeTotal: null, ccFeeTotal: null, staffFeeTotal: null, grossFeeTotal: null, discountTotal: null, netTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientInvestigationControllerApi.getSearchDateType().subscribe({
      next: (value) => { this.patientInvestigationController.searchDateType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.searchDateType', error); },
    });
    this.enumControllerApi.getSearchDateTypes().subscribe({
      next: (value) => { this.enumController.searchDateTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.searchDateTypes', error); },
    });
    this.patientInvestigationControllerApi.getFromDate().subscribe({
      next: (value) => { this.patientInvestigationController.fromDate = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.fromDate', error); },
    });
    this.patientInvestigationControllerApi.getToDate().subscribe({
      next: (value) => { this.patientInvestigationController.toDate = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.toDate', error); },
    });
    this.patientInvestigationControllerApi.getPatientInvestigationStatus().subscribe({
      next: (value) => { this.patientInvestigationController.patientInvestigationStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.patientInvestigationStatus', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.enumController.patientInvestigationStatuses = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses', error); },
    });
    this.patientInvestigationControllerApi.getHospitalFeeTotal().subscribe({
      next: (value) => { this.patientInvestigationController.hospitalFeeTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.hospitalFeeTotal', error); },
    });
    this.patientInvestigationControllerApi.getCcFeeTotal().subscribe({
      next: (value) => { this.patientInvestigationController.ccFeeTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.ccFeeTotal', error); },
    });
    this.patientInvestigationControllerApi.getStaffFeeTotal().subscribe({
      next: (value) => { this.patientInvestigationController.staffFeeTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.staffFeeTotal', error); },
    });
    this.patientInvestigationControllerApi.getGrossFeeTotal().subscribe({
      next: (value) => { this.patientInvestigationController.grossFeeTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.grossFeeTotal', error); },
    });
    this.patientInvestigationControllerApi.getDiscountTotal().subscribe({
      next: (value) => { this.patientInvestigationController.discountTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.discountTotal', error); },
    });
    this.patientInvestigationControllerApi.getNetTotal().subscribe({
      next: (value) => { this.patientInvestigationController.netTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.netTotal', error); },
    });
    this.enumControllerApi.getSearchDateTypes().subscribe({
      next: (value) => { this.searchDateTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.searchDateTypes items', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.patientInvestigationStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('searchDateType', this.searchDateTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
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
}
