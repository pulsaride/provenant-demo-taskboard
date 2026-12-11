import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';
import { PatientInvestigationStatus, Priority, SearchDateType } from '../api/models';

@Component({
  selector: 'app-generate-barcode-p',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <label class="w-100">Date Range for</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="searchDateType" formControlName="searchDateType">
        @for (item of searchDateTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to searchDateType not reproduced: class, filter, filterMatchMode -->
      <label class="w-100">From Date</label>
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <label class="w-100">To Date</label>
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <label class="w-100">Status</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="patientInvestigationStatus" formControlName="patientInvestigationStatus">
        <option [ngValue]="null">Any</option>
        @for (item of patientInvestigationStatusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to patientInvestigationStatus not reproduced: class, filter, filterMatchMode -->
      <label class="w-100">Referring Doctor</label>
      <!-- TODO(widget): p:autoComplete bound to referringDoctor not emitted: entity_converter_not_proven:force_selection_absent -->
      <label class="w-100">External Doctor</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="externalDoctor" type="text" formControlName="externalDoctor" class="w-100" />
      <label class="w-100">Equipment</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="equipment" formControlName="equipment">
        <option [ngValue]="null">Any</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to equipment not reproduced: class, filter, filterMatchMode -->
      <label class="w-100">Investigation</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="investigationName" type="text" formControlName="investigationName" class="w-100" />
      <label class="w-100">Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="type" formControlName="type">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="OP">Out Patients (OP)</option>
        <option value="IP">In Patients (IP)</option>
        <option value="CC">Collecting Centre (CC)</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to type not reproduced: class -->
      <label class="w-100">Sample Id</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sampleId" type="text" formControlName="sampleId" class="w-100" />
      <label class="w-100">Patient Name</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="patientName" type="text" formControlName="patientName" class="w-100" />
      <label class="w-100">Specimen</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="specimen" formControlName="specimen">
        <option [ngValue]="null">Any</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to specimen not reproduced: class, filter, filterMatchMode -->
      <label class="w-100">Priority</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="priority" formControlName="priority">
        <option [ngValue]="null">Any</option>
        @for (item of prioritiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to priority not reproduced: class, filter, filterMatchMode -->
      <label class="w-100">By Route</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="route" formControlName="route">
        <option [ngValue]="null">Any</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to route not reproduced: class, filter, filterMatchMode -->
      <label class="w-100">By Collection Center</label>
      <!-- TODO(widget): p:autoComplete bound to collectionCenter not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
      <label class="w-100">Ordered Institution</label>
      <!-- TODO(widget): p:autoComplete bound to orderedInstitution not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
      <label class="w-100">Ordered Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="orderedDepartment" formControlName="orderedDepartment">
        <option [ngValue]="null">Any</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to orderedDepartment not reproduced: class, filter, filterMatchMode -->
      <label class="w-100">Performing Institution</label>
      <!-- TODO(widget): p:autoComplete bound to performingInstitution not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
      <label class="w-100">Performing Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="performingDepartment" formControlName="performingDepartment">
        <option [ngValue]="null">Any</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to performingDepartment not reproduced: class, filter, filterMatchMode -->
      <button type="button" (click)="searchBills()" [disabled]="submitting()">Bills</button>
      <button type="button" (click)="searchPatientInvestigations()" [disabled]="submitting()">Investigations</button>
      <button type="button" (click)="clearAlternativeReportData()" [disabled]="submitting()">Investigations</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sampleSearchStrategy" formControlName="sampleSearchStrategy">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="INTERNAL_ONLY">Internal Samples Only</option>
        <option value="EXTERNAL_ONLY">Outsource Samples Only</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to sampleSearchStrategy not reproduced: class -->
      <button type="button" (click)="searchPatientSamples()" [disabled]="submitting()">Samples</button>
      <button type="button" (click)="searchPatientReports()" [disabled]="submitting()">Reports</button>
      <button type="button" (click)="clearFilters()" [disabled]="submitting()">Clear</button>
      <button type="button" (click)="reGenerateSampleForRejectSamples()" [disabled]="submitting()">Re-Generate Samples</button>
      <button type="button" (click)="collectSamples()" [disabled]="submitting()">Collect Samples</button>
      <button type="button" (click)="navigateToSampleSeparate()" [disabled]="submitting()">Separate Sample</button>
      <!-- TODO(widget): p:autoComplete bound to sampleTransportedToLabByStaff not emitted: entity_converter_not_proven:force_selection_absent (disabled, maxResults, panelStyleClass) -->
      <!-- TODO(widget): call bound to patientInvestigationController.sendSamplesToLab not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:inputText bound to comments not emitted: widget_attributes_unsupported (disabled) -->
      <button type="button" (click)="retrievingTheSentSampleToLab()" [disabled]="submitting()">Retrieving the sent sample</button>
      <button type="button" (click)="receiveSamplesAtLab()" [disabled]="submitting()">Received Samples</button>
      <button type="button" (click)="collectAndReceiveSamplesAtLab()" [disabled]="submitting()">Collect &amp; Received Samples</button>
      <!-- TODO(widget): p:inputText bound to sampleRejectionComment not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(widget): p:toggleSwitch bound to requestReCollected not emitted: widget_not_proven -->
      <label>Request Re-Collect Sample</label>
      <button type="button" (click)="rejectSamples()" [disabled]="submitting()">Reject Samples</button>
      <!-- TODO(widget): p:inputText bound to sampleCollectionCancelReason not emitted: widget_attributes_unsupported (disabled) -->
      <button type="button" (click)="cancelSampleCollection()" [disabled]="submitting()">Cancel Sample Collection</button>
      <button type="button" (click)="generateSampleCodesSamples()" [disabled]="submitting()">Check Analyzer Test Codes</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="testDetails" formControlName="testDetails" class="w-100"></textarea>
      <dialog id="dlg_dlg2">
        <header>Send Out Lab Sample</header>
        <!-- TODO(widget): p:autoComplete bound to outLabInstitution not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="outLabDepartment" formControlName="outLabDepartment">
          <option [ngValue]="null">Select To Department</option>
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to outLabDepartment not reproduced: child:p:column, class, filter, filterMatchMode, var -->
        <!-- TODO(widget): p:autoComplete bound to sampleTransportedToLabByStaff not emitted: entity_converter_not_proven:force_selection_absent (maxResults, panelStyleClass) -->
        <button type="button" (click)="sendToOutLabSample()" [disabled]="submitting()">Send Samples</button>
        <button type="button" (click)="hide_dlg2()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:minHeight -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:ajax event= process=acOins update=gpOdept) bound to patientInvestigationController.orderedInstitution: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=acPIns update=gpPDept) bound to patientInvestigationController.performingInstitution: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlg2&#39;).show()) bound to offset:24091: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=sendSampleIns update=sendSampleDept) bound to patientInvestigationController.outLabInstitution: ajax_owner_not_emitted -->
    </form>
  `,
})
export class GenerateBarcodePComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly searchDateTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly patientInvestigationStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly prioritiesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    searchDateType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    patientInvestigationStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    externalDoctor: [''],
    equipment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    investigationName: [''],
    type: [''],
    sampleId: [0],
    patientName: [''],
    specimen: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    priority: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    route: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    orderedDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    performingDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sampleSearchStrategy: [''],
    testDetails: [''],
    outLabDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { searchDateTypes: Record<string, string>[]; patientInvestigationStatuses: Record<string, string>[] } = { searchDateTypes: [], patientInvestigationStatuses: [] };

  protected patientInvestigationController: { searchDateType: SearchDateType | null; fromDate: string | null; toDate: string | null; patientInvestigationStatus: PatientInvestigationStatus | null; externalDoctor: string | null; investigationName: string | null; type: string | null; sampleId: number | null; patientName: string | null; priority: Priority | null; sampleSearchStrategy: string | null; comments: string | null; sampleRejectionComment: string | null; requestReCollected: boolean | null; sampleCollectionCancelReason: string | null; testDetails: string | null } = { searchDateType: null, fromDate: null, toDate: null, patientInvestigationStatus: null, externalDoctor: null, investigationName: null, type: null, sampleId: null, patientName: null, priority: null, sampleSearchStrategy: null, comments: null, sampleRejectionComment: null, requestReCollected: null, sampleCollectionCancelReason: null, testDetails: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-generate-barcode-p-xhtml');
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
    this.patientInvestigationControllerApi.getExternalDoctor().subscribe({
      next: (value) => { this.patientInvestigationController.externalDoctor = value; if (value != null) { this.form.patchValue({ externalDoctor: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.externalDoctor', error); },
    });
    this.patientInvestigationControllerApi.getInvestigationName().subscribe({
      next: (value) => { this.patientInvestigationController.investigationName = value; if (value != null) { this.form.patchValue({ investigationName: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.investigationName', error); },
    });
    this.patientInvestigationControllerApi.getType().subscribe({
      next: (value) => { this.patientInvestigationController.type = value; if (value != null) { this.form.patchValue({ type: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.type', error); },
    });
    this.patientInvestigationControllerApi.getSampleId().subscribe({
      next: (value) => { this.patientInvestigationController.sampleId = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.sampleId */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.sampleId', error); },
    });
    this.patientInvestigationControllerApi.getPatientName().subscribe({
      next: (value) => { this.patientInvestigationController.patientName = value; if (value != null) { this.form.patchValue({ patientName: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.patientName', error); },
    });
    this.patientInvestigationControllerApi.getPriority().subscribe({
      next: (value) => { this.patientInvestigationController.priority = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.priority', error); },
    });
    this.patientInvestigationControllerApi.getSampleSearchStrategy().subscribe({
      next: (value) => { this.patientInvestigationController.sampleSearchStrategy = value; if (value != null) { this.form.patchValue({ sampleSearchStrategy: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.sampleSearchStrategy', error); },
    });
    this.patientInvestigationControllerApi.getComments().subscribe({
      next: (value) => { this.patientInvestigationController.comments = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.comments */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.comments', error); },
    });
    this.patientInvestigationControllerApi.getSampleRejectionComment().subscribe({
      next: (value) => { this.patientInvestigationController.sampleRejectionComment = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.sampleRejectionComment */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.sampleRejectionComment', error); },
    });
    this.patientInvestigationControllerApi.getRequestReCollected().subscribe({
      next: (value) => { this.patientInvestigationController.requestReCollected = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.requestReCollected', error); },
    });
    this.patientInvestigationControllerApi.getSampleCollectionCancelReason().subscribe({
      next: (value) => { this.patientInvestigationController.sampleCollectionCancelReason = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.sampleCollectionCancelReason */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.sampleCollectionCancelReason', error); },
    });
    this.patientInvestigationControllerApi.getTestDetails().subscribe({
      next: (value) => { this.patientInvestigationController.testDetails = value; if (value != null) { this.form.patchValue({ testDetails: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientInvestigationController.testDetails', error); },
    });
    this.enumControllerApi.getSearchDateTypes().subscribe({
      next: (value) => { this.searchDateTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.searchDateTypes items', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.patientInvestigationStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses items', error); },
    });
    this.enumControllerApi.getPriorities$1().subscribe({
      next: (value) => { this.prioritiesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.priorities~1 items', error); },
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

  protected searchBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientInvestigationController.searchBills
    // business logic not yet extracted for searchBills — see eir::uir's module docs
    console.warn("searchBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchPatientInvestigations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientInvestigationController.searchPatientInvestigations
    // business logic not yet extracted for searchPatientInvestigations — see eir::uir's module docs
    console.warn("searchPatientInvestigations: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearAlternativeReportData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientInvestigationController.clearAlternativeReportData
    // business logic not yet extracted for clearAlternativeReportData — see eir::uir's module docs
    console.warn("clearAlternativeReportData: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchPatientSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientInvestigationController.searchPatientSamples
    // business logic not yet extracted for searchPatientSamples — see eir::uir's module docs
    console.warn("searchPatientSamples: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchPatientReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientInvestigationController.searchPatientReports
    // business logic not yet extracted for searchPatientReports — see eir::uir's module docs
    console.warn("searchPatientReports: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearFilters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: patientInvestigationController.clearFilters
    // business logic not yet extracted for clearFilters — see eir::uir's module docs
    console.warn("clearFilters: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected reGenerateSampleForRejectSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientInvestigationController.reGenerateSampleForRejectSamples
    // business logic not yet extracted for reGenerateSampleForRejectSamples — see eir::uir's module docs
    console.warn("reGenerateSampleForRejectSamples: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected collectSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientInvestigationController.collectSamples
    // business logic not yet extracted for collectSamples — see eir::uir's module docs
    console.warn("collectSamples: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToSampleSeparate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientInvestigationController.navigateToSampleSeparate
    // business logic not yet extracted for navigateToSampleSeparate — see eir::uir's module docs
    console.warn("navigateToSampleSeparate: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/lab/generate_barcode_p.xhtml)
    this.submitting.set(false);
  }

  protected retrievingTheSentSampleToLab(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientInvestigationController.retrievingTheSentSampleToLab
    // business logic not yet extracted for retrievingTheSentSampleToLab — see eir::uir's module docs
    console.warn("retrievingTheSentSampleToLab: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected receiveSamplesAtLab(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientInvestigationController.receiveSamplesAtLab
    // business logic not yet extracted for receiveSamplesAtLab — see eir::uir's module docs
    console.warn("receiveSamplesAtLab: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected collectAndReceiveSamplesAtLab(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientInvestigationController.collectAndReceiveSamplesAtLab
    // business logic not yet extracted for collectAndReceiveSamplesAtLab — see eir::uir's module docs
    console.warn("collectAndReceiveSamplesAtLab: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected rejectSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientInvestigationController.rejectSamples
    // business logic not yet extracted for rejectSamples — see eir::uir's module docs
    console.warn("rejectSamples: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancelSampleCollection(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientInvestigationController.cancelSampleCollection
    // business logic not yet extracted for cancelSampleCollection — see eir::uir's module docs
    console.warn("cancelSampleCollection: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected generateSampleCodesSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientInvestigationController.generateSampleCodesSamples
    // business logic not yet extracted for generateSampleCodesSamples — see eir::uir's module docs
    console.warn("generateSampleCodesSamples: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected sendToOutLabSample(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientInvestigationController.sendToOutLabSample
    // business logic not yet extracted for sendToOutLabSample — see eir::uir's module docs
    console.warn("sendToOutLabSample: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_dlg2(): void {
    (document.getElementById('dlg_dlg2') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlg2(): void {
    (document.getElementById('dlg_dlg2') as HTMLDialogElement | null)?.close();
  }
}
