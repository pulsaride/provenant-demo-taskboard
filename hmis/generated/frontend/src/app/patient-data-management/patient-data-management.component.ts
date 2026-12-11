import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientMergeControllerApi } from '../api/patient-merge-controller.api';
import { PatientMergeStatus } from '../api/models';

@Component({
  selector: 'app-patient-data-management',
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
      <div class="ui-growl ui-widget" id="pdmGrowl">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): p:autoComplete bound to primaryPatient not emitted: entity_converter_not_proven:source_shape (dropdown) -->
      <!-- TODO(widget): p:autoComplete bound to secondaryPatient not emitted: entity_converter_not_proven:source_shape (dropdown) -->
      <!-- TODO(widget): output bound to patientMergeController.primaryPatient.person.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientMergeController.primaryPatient.phn not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientMergeController.primaryPatient.code not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientMergeController.primaryPatient.person.nic not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientMergeController.primaryPatient.person.dob not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientMergeController.primaryPatient.person.phone not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientMergeController.secondaryPatient.person.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientMergeController.secondaryPatient.phn not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientMergeController.secondaryPatient.code not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientMergeController.secondaryPatient.person.nic not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientMergeController.secondaryPatient.person.dob not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientMergeController.secondaryPatient.person.phone not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="mergeReason" formControlName="mergeReason" class="w-100" rows="2"></textarea>
      <!-- TODO(widget-attributes): attributes bound to mergeReason not reproduced: autoResize -->
      <button type="button" (click)="executeMerge()" [disabled]="submitting()">Merge</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="detMaxResults" type="text" formControlName="detMaxResults" class="w-100" />
      <button type="button" (click)="scanByNic()" [disabled]="submitting()">Scan by NIC</button>
      <button type="button" (click)="scanByPhn()" [disabled]="submitting()">Scan by PHN</button>
      <button type="button" (click)="scanByMrn()" [disabled]="submitting()">Scan by MRN</button>
      <button type="button" (click)="scanAll()" [disabled]="submitting()">Scan All</button>
      <!-- TODO(widget): p:dataTable bound to patientMergeController.deterministicResults not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="probMaxPairs" type="text" formControlName="probMaxPairs" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="probNameThreshold" type="text" formControlName="probNameThreshold" class="w-100" />
      <button type="button" (click)="runProbabilisticScan()" [disabled]="submitting()">Run Scan</button>
      <!-- TODO(widget): p:dataTable bound to patientMergeController.probabilisticResults not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:datePicker bound to historyFromDate not emitted: widget_type_unproven -->
      <!-- TODO(widget): p:datePicker bound to historyToDate not emitted: widget_type_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="historyStatus" formControlName="historyStatus">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of mergeStatusValuesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to historyStatus not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="historyMergedByUsername" type="text" formControlName="historyMergedByUsername" class="w-100" placeholder="username" />
      <button type="button" (click)="searchHistory()" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to patientMergeController.historyResults not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToInactivePatients()" [disabled]="submitting()">View Inactive Patients</button>
      <!-- TODO(p:ajax event=itemSelect process=acPrimary update=panelPreview) bound to patientMergeController.primaryPatient: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=acSecondary update=panelPreview) bound to patientMergeController.secondaryPatient: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PatientDataManagementComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly mergeStatusValuesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    mergeReason: [''],
    detMaxResults: [0],
    probMaxPairs: [0],
    probNameThreshold: [0],
    historyStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    historyMergedByUsername: [''],
  });


  protected patientMergeController: { mergeReason: string | null; detMaxResults: number | null; probMaxPairs: number | null; probNameThreshold: number | null; historyFromDate: string | null; historyToDate: string | null; historyStatus: PatientMergeStatus | null; mergeStatusValues: Record<string, string>[]; historyMergedByUsername: string | null } = { mergeReason: null, detMaxResults: null, probMaxPairs: null, probNameThreshold: null, historyFromDate: null, historyToDate: null, historyStatus: null, mergeStatusValues: [], historyMergedByUsername: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly patientMergeControllerApi: PatientMergeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientMergeControllerApi.getMergeReason().subscribe({
      next: (value) => { this.patientMergeController.mergeReason = value; if (value != null) { this.form.patchValue({ mergeReason: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientMergeController.mergeReason', error); },
    });
    this.patientMergeControllerApi.getDetMaxResults().subscribe({
      next: (value) => { this.patientMergeController.detMaxResults = value; /* TODO(read): scalar_control_not_proven: patientMergeController.detMaxResults */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientMergeController.detMaxResults', error); },
    });
    this.patientMergeControllerApi.getProbMaxPairs().subscribe({
      next: (value) => { this.patientMergeController.probMaxPairs = value; /* TODO(read): scalar_control_not_proven: patientMergeController.probMaxPairs */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientMergeController.probMaxPairs', error); },
    });
    this.patientMergeControllerApi.getProbNameThreshold().subscribe({
      next: (value) => { this.patientMergeController.probNameThreshold = value; /* TODO(read): scalar_control_not_proven: patientMergeController.probNameThreshold */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientMergeController.probNameThreshold', error); },
    });
    this.patientMergeControllerApi.getHistoryFromDate().subscribe({
      next: (value) => { this.patientMergeController.historyFromDate = value; /* TODO(read): scalar_control_not_proven: patientMergeController.historyFromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientMergeController.historyFromDate', error); },
    });
    this.patientMergeControllerApi.getHistoryToDate().subscribe({
      next: (value) => { this.patientMergeController.historyToDate = value; /* TODO(read): scalar_control_not_proven: patientMergeController.historyToDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientMergeController.historyToDate', error); },
    });
    this.patientMergeControllerApi.getHistoryStatus().subscribe({
      next: (value) => { this.patientMergeController.historyStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientMergeController.historyStatus', error); },
    });
    this.patientMergeControllerApi.getMergeStatusValues().subscribe({
      next: (value) => { this.patientMergeController.mergeStatusValues = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientMergeController.mergeStatusValues', error); },
    });
    this.patientMergeControllerApi.getHistoryMergedByUsername().subscribe({
      next: (value) => { this.patientMergeController.historyMergedByUsername = value; if (value != null) { this.form.patchValue({ historyMergedByUsername: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientMergeController.historyMergedByUsername', error); },
    });
    this.patientMergeControllerApi.getMergeStatusValues().subscribe({
      next: (value) => { this.mergeStatusValuesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientMergeController.mergeStatusValues items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('historyStatus', this.mergeStatusValuesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected executeMerge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientMergeController.executeMerge
    // business logic not yet extracted for executeMerge — see eir::uir's module docs
    console.warn("executeMerge: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected scanByNic(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientMergeController.scanByNic
    // business logic not yet extracted for scanByNic — see eir::uir's module docs
    console.warn("scanByNic: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected scanByPhn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientMergeController.scanByPhn
    // business logic not yet extracted for scanByPhn — see eir::uir's module docs
    console.warn("scanByPhn: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected scanByMrn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientMergeController.scanByMrn
    // business logic not yet extracted for scanByMrn — see eir::uir's module docs
    console.warn("scanByMrn: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected scanAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientMergeController.scanAll
    // business logic not yet extracted for scanAll — see eir::uir's module docs
    console.warn("scanAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected runProbabilisticScan(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientMergeController.runProbabilisticScan
    // business logic not yet extracted for runProbabilisticScan — see eir::uir's module docs
    console.warn("runProbabilisticScan: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchHistory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientMergeController.searchHistory
    // business logic not yet extracted for searchHistory — see eir::uir's module docs
    console.warn("searchHistory: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToInactivePatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/dataAdmin/patient_data_management.xhtml)
    // TODO(nav): outcome "/admin/patients/inactive_patients?faces-redirect=true" -> /inactive-patients; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/dataAdmin/patient_data_management.xhtml)
    this.patientControllerApi.navigateToInactivePatients().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInactivePatients', error);
        this.submitting.set(false);
      },
    });
  }
}
