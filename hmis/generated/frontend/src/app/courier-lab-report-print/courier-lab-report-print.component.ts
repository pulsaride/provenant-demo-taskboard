import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';
import { PatientInvestigationStatus, SearchDateType } from '../api/models';

@Component({
  selector: 'app-courier-lab-report-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): template_not_carried:template_not_captured -->
      <!-- TODO(ui_text): define_without_template -->
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="patientInvestigationStatus" formControlName="patientInvestigationStatus">
        <option [ngValue]="null">Any</option>
        @for (item of patientInvestigationStatusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to patientInvestigationStatus not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:autoComplete bound to referringDoctor not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="externalDoctor" type="text" formControlName="externalDoctor" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="investigation" type="text" formControlName="investigation" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="patientName" type="text" formControlName="patientName" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="collectionCenter" formControlName="collectionCenter">
        <option [ngValue]="null">All</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to collectionCenter not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="searchDateType" formControlName="searchDateType">
        @for (item of searchDateTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to searchDateType not reproduced: class, filter, filterMatchMode -->
      <button type="button" class="ui-button-success mx-2" (click)="searchBillsForCourier()" [disabled]="submitting()">Bills</button>
      <button type="button" class="ui-button-primary mx-2" (click)="searchPatientInvestigationsForCourier()" [disabled]="submitting()">Investigations</button>
      <button type="button" class="ui-button-warning mx-2" (click)="searchPatientReportsForCourier()" [disabled]="submitting()">Reports</button>
      <!-- TODO(widget): p:dataTable bound to patientInvestigationController.bills not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to patientInvestigationController.items not emitted: table_attributes_unsupported (column:headerText, selection, selectionMode) -->
      <!-- TODO(widget): p:dataTable bound to patientInvestigationController.patientReports not emitted: table_attributes_unsupported (column:headerText, selection, selectionMode) -->
      <button type="button" routerLink="/courier-patient-report-print" [queryParams]="conversation.carried()">courier-patient-report-print</button>
    </form>
  `,
})
export class CourierLabReportPrintComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly patientInvestigationStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly searchDateTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    patientInvestigationStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    externalDoctor: [''],
    investigation: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    patientName: [''],
    collectionCenter: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    searchDateType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { patientInvestigationStatuses: Record<string, string>[]; searchDateTypes: Record<string, string>[] } = { patientInvestigationStatuses: [], searchDateTypes: [] };

  protected patientInvestigationController: { fromDate: string | null; toDate: string | null; patientInvestigationStatus: PatientInvestigationStatus | null; externalDoctor: string | null; patientName: string | null; searchDateType: SearchDateType | null } = { fromDate: null, toDate: null, patientInvestigationStatus: null, externalDoctor: null, patientName: null, searchDateType: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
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
    this.patientInvestigationControllerApi.getExternalDoctor().subscribe({
      next: (value) => { this.patientInvestigationController.externalDoctor = value; if (value != null) { this.form.patchValue({ externalDoctor: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.externalDoctor', error); },
    });
    this.patientInvestigationControllerApi.getPatientName().subscribe({
      next: (value) => { this.patientInvestigationController.patientName = value; if (value != null) { this.form.patchValue({ patientName: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.patientName', error); },
    });
    this.patientInvestigationControllerApi.getSearchDateType().subscribe({
      next: (value) => { this.patientInvestigationController.searchDateType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.searchDateType', error); },
    });
    this.enumControllerApi.getSearchDateTypes().subscribe({
      next: (value) => { this.enumController.searchDateTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.searchDateTypes', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.patientInvestigationStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses items', error); },
    });
    this.enumControllerApi.getSearchDateTypes().subscribe({
      next: (value) => { this.searchDateTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.searchDateTypes items', error); },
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

  protected searchBillsForCourier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientInvestigationController.searchBillsForCourier
    // business logic not yet extracted for searchBillsForCourier — see eir::uir's module docs
    console.warn("searchBillsForCourier: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchPatientInvestigationsForCourier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientInvestigationController.searchPatientInvestigationsForCourier
    // business logic not yet extracted for searchPatientInvestigationsForCourier — see eir::uir's module docs
    console.warn("searchPatientInvestigationsForCourier: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchPatientReportsForCourier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientInvestigationController.searchPatientReportsForCourier
    // business logic not yet extracted for searchPatientReportsForCourier — see eir::uir's module docs
    console.warn("searchPatientReportsForCourier: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
