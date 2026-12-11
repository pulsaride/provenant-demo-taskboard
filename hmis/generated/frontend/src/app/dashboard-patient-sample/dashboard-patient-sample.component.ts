import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { LaboratoryManagementControllerApi } from '../api/laboratory-management-controller.api';
import { PatientInvestigationStatus } from '../api/models';

@Component({
  selector: 'app-dashboard-patient-sample',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <label class="w-100">From Date</label>
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <label class="w-100">To Date</label>
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <label class="w-100">Bill No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billNo" type="text" formControlName="billNo" class="w-100" />
      <label class="w-100">BHT No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bhtNo" type="text" formControlName="bhtNo" class="w-100" />
      <label class="w-100">Patient Name</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="patientName" type="text" formControlName="patientName" class="w-100" />
      <label class="w-100">Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="type" formControlName="type">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="OP">Out Patients (OP)</option>
        <option value="IP">In Patients (IP)</option>
        <option value="CC">Collecting Centre (CC)</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to type not reproduced: class -->
      <label class="w-100">Sample ID</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sampleId" type="text" formControlName="sampleId" class="w-100" />
      <label class="w-100">Status</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="patientInvestigationStatus" formControlName="patientInvestigationStatus">
        <option [ngValue]="null">Any</option>
        @for (item of patientInvestigationStatusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to patientInvestigationStatus not reproduced: class, filter, filterMatchMode -->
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
      <!-- TODO(widget): p:autoComplete bound to orderedInstitution not emitted: entity_converter_not_proven:force_selection_absent -->
      <label class="w-100">Ordered Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="orderedDepartment" formControlName="orderedDepartment">
        <option [ngValue]="null">Any</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to orderedDepartment not reproduced: class -->
      <label class="w-100">Performing Institution</label>
      <!-- TODO(widget): p:autoComplete bound to performingInstitution not emitted: entity_converter_not_proven:force_selection_absent -->
      <label class="w-100">Performing Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="performingDepartment" formControlName="performingDepartment">
        <option [ngValue]="null">Any</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to performingDepartment not reproduced: class -->
      <button type="button" (click)="searchPatientSampleDTOs()" [disabled]="submitting()">Search Samples DTO</button>
      <!-- TODO(widget): p:dataTable bound to laboratoryManagementController.sampleDtos not emitted: table_attributes_unsupported (column:selectionBox, selection, selectionMode) -->
      <button type="button" (click)="nonCollectedSampleDTOList()" [disabled]="submitting()">Not Collected Samples</button>
      <button type="button" (click)="selectAllDTOSamples()" [disabled]="submitting()">Select All</button>
      <button type="button" (click)="unSelectAllDTOSamples()" [disabled]="submitting()">Unselect All</button>
      <button type="button" (click)="collectDTOSamples()" [disabled]="submitting()">Collect</button>
      <button type="button" (click)="pendingSendDTOSampleList()" [disabled]="submitting()">Pending to Send</button>
      <button type="button" (click)="selectAllDTOSamples()" [disabled]="submitting()">Select All</button>
      <button type="button" (click)="unSelectAllDTOSamples()" [disabled]="submitting()">Unselect All</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sampleReceiveFromDepartment" formControlName="sampleReceiveFromDepartment">
        <option [ngValue]="null">Select From Department</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to sampleReceiveFromDepartment not reproduced: class, filter, filterMatchMode -->
      <button type="button" (click)="nonReceivedDTOSampleList()" [disabled]="submitting()">Non Received Samples</button>
      <button type="button" (click)="selectAllDTOSamples()" [disabled]="submitting()">Select All</button>
      <button type="button" (click)="unSelectAllDTOSamples()" [disabled]="submitting()">Unselect All</button>
      <button type="button" (click)="receiveDTOSamplesAtLab()" [disabled]="submitting()">Receive</button>
      <button type="button" (click)="collectAndReceiveSamplesAtLab()" [disabled]="submitting()">Collect &amp; Received Samples</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sampleRejectionComment" type="text" formControlName="sampleRejectionComment" class="w-100 mt-2" />
      <button type="button" (click)="rejectSamples()" [disabled]="submitting()">Reject Samples</button>
      <!-- TODO(widget): p:inputText bound to sampleCollectionCancelReason not emitted: widget_attributes_unsupported (disabled) -->
      <button type="button" (click)="cancelSampleCollection()" [disabled]="submitting()">Cancel Sample Collection</button>
      <dialog id="dlg_dlg2">
        <header>Sent Sample</header>
        <!-- TODO(widget): p:autoComplete bound to sampleTransportedToLabByStaff not emitted: entity_converter_not_proven:force_selection_absent (maxResults, panelStyleClass) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="sampleSendingDepartment" formControlName="sampleSendingDepartment">
          <option [ngValue]="null">Any</option>
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to sampleSendingDepartment not reproduced: class, filter, filterMatchMode -->
        <button type="button" (click)="sendDTOSamplesToLab()" [disabled]="submitting()">Send Samples</button>
        <button type="button" (click)="hide_dlg2()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:ajax event= process=acOinsSample update=gpOdeptSample) bound to laboratoryManagementController.orderedInstitution: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=acPInsSample update=gpPDeptSample) bound to laboratoryManagementController.performingInstitution: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlg2&#39;).show()) bound to offset:27533: ajax_owner_not_emitted -->
    </form>
  `,
})
export class DashboardPatientSampleComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly patientInvestigationStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    billNo: [''],
    bhtNo: [''],
    patientName: [''],
    type: [''],
    sampleId: [''],
    patientInvestigationStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    route: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    orderedDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    performingDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sampleReceiveFromDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sampleRejectionComment: [''],
    sampleSendingDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { patientInvestigationStatuses: Record<string, string>[] } = { patientInvestigationStatuses: [] };

  protected laboratoryManagementController: { fromDate: string | null; toDate: string | null; billNo: string | null; bhtNo: string | null; patientName: string | null; type: string | null; sampleId: string | null; patientInvestigationStatus: PatientInvestigationStatus | null; sampleRejectionComment: string | null; sampleCollectionCancelReason: string | null } = { fromDate: null, toDate: null, billNo: null, bhtNo: null, patientName: null, type: null, sampleId: null, patientInvestigationStatus: null, sampleRejectionComment: null, sampleCollectionCancelReason: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly laboratoryManagementControllerApi: LaboratoryManagementControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.laboratoryManagementControllerApi.getFromDate().subscribe({
      next: (value) => { this.laboratoryManagementController.fromDate = value; /* TODO(read): scalar_control_not_proven: laboratoryManagementController.fromDate */ },
      error: (error: unknown) => { console.error('laboratoryManagementController.fromDate', error); },
    });
    this.laboratoryManagementControllerApi.getToDate().subscribe({
      next: (value) => { this.laboratoryManagementController.toDate = value; /* TODO(read): scalar_control_not_proven: laboratoryManagementController.toDate */ },
      error: (error: unknown) => { console.error('laboratoryManagementController.toDate', error); },
    });
    this.laboratoryManagementControllerApi.getBillNo().subscribe({
      next: (value) => { this.laboratoryManagementController.billNo = value; if (value != null) { this.form.patchValue({ billNo: value }); } },
      error: (error: unknown) => { console.error('laboratoryManagementController.billNo', error); },
    });
    this.laboratoryManagementControllerApi.getBhtNo().subscribe({
      next: (value) => { this.laboratoryManagementController.bhtNo = value; if (value != null) { this.form.patchValue({ bhtNo: value }); } },
      error: (error: unknown) => { console.error('laboratoryManagementController.bhtNo', error); },
    });
    this.laboratoryManagementControllerApi.getPatientName().subscribe({
      next: (value) => { this.laboratoryManagementController.patientName = value; if (value != null) { this.form.patchValue({ patientName: value }); } },
      error: (error: unknown) => { console.error('laboratoryManagementController.patientName', error); },
    });
    this.laboratoryManagementControllerApi.getType().subscribe({
      next: (value) => { this.laboratoryManagementController.type = value; if (value != null) { this.form.patchValue({ type: value }); } },
      error: (error: unknown) => { console.error('laboratoryManagementController.type', error); },
    });
    this.laboratoryManagementControllerApi.getSampleId().subscribe({
      next: (value) => { this.laboratoryManagementController.sampleId = value; if (value != null) { this.form.patchValue({ sampleId: value }); } },
      error: (error: unknown) => { console.error('laboratoryManagementController.sampleId', error); },
    });
    this.laboratoryManagementControllerApi.getPatientInvestigationStatus().subscribe({
      next: (value) => { this.laboratoryManagementController.patientInvestigationStatus = value;  },
      error: (error: unknown) => { console.error('laboratoryManagementController.patientInvestigationStatus', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.enumController.patientInvestigationStatuses = value;  },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses', error); },
    });
    this.laboratoryManagementControllerApi.getSampleRejectionComment().subscribe({
      next: (value) => { this.laboratoryManagementController.sampleRejectionComment = value; if (value != null) { this.form.patchValue({ sampleRejectionComment: value }); } },
      error: (error: unknown) => { console.error('laboratoryManagementController.sampleRejectionComment', error); },
    });
    this.laboratoryManagementControllerApi.getSampleCollectionCancelReason().subscribe({
      next: (value) => { this.laboratoryManagementController.sampleCollectionCancelReason = value; /* TODO(read): scalar_control_not_proven: laboratoryManagementController.sampleCollectionCancelReason */ },
      error: (error: unknown) => { console.error('laboratoryManagementController.sampleCollectionCancelReason', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.patientInvestigationStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses items', error); },
    });
  }

  protected searchPatientSampleDTOs(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: laboratoryManagementController.searchPatientSampleDTOs
    // business logic not yet extracted for searchPatientSampleDTOs — see eir::uir's module docs
    console.warn("searchPatientSampleDTOs: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected nonCollectedSampleDTOList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: laboratoryManagementController.nonCollectedSampleDTOList
    // business logic not yet extracted for nonCollectedSampleDTOList — see eir::uir's module docs
    console.warn("nonCollectedSampleDTOList: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectAllDTOSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: laboratoryManagementController.selectAllDTOSamples
    // business logic not yet extracted for selectAllDTOSamples — see eir::uir's module docs
    console.warn("selectAllDTOSamples: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected unSelectAllDTOSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: laboratoryManagementController.unSelectAllDTOSamples
    // business logic not yet extracted for unSelectAllDTOSamples — see eir::uir's module docs
    console.warn("unSelectAllDTOSamples: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected collectDTOSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: laboratoryManagementController.collectDTOSamples
    // business logic not yet extracted for collectDTOSamples — see eir::uir's module docs
    console.warn("collectDTOSamples: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected pendingSendDTOSampleList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: laboratoryManagementController.pendingSendDTOSampleList
    // business logic not yet extracted for pendingSendDTOSampleList — see eir::uir's module docs
    console.warn("pendingSendDTOSampleList: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected nonReceivedDTOSampleList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: laboratoryManagementController.nonReceivedDTOSampleList
    // business logic not yet extracted for nonReceivedDTOSampleList — see eir::uir's module docs
    console.warn("nonReceivedDTOSampleList: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected receiveDTOSamplesAtLab(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: laboratoryManagementController.receiveDTOSamplesAtLab
    // business logic not yet extracted for receiveDTOSamplesAtLab — see eir::uir's module docs
    console.warn("receiveDTOSamplesAtLab: business logic not yet extracted — see eir::uir's module docs");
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
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: laboratoryManagementController.rejectSamples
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
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: laboratoryManagementController.cancelSampleCollection
    // business logic not yet extracted for cancelSampleCollection — see eir::uir's module docs
    console.warn("cancelSampleCollection: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected sendDTOSamplesToLab(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: laboratoryManagementController.sendDTOSamplesToLab
    // business logic not yet extracted for sendDTOSamplesToLab — see eir::uir's module docs
    console.warn("sendDTOSamplesToLab: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_dlg2(): void {
    (document.getElementById('dlg_dlg2') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlg2(): void {
    (document.getElementById('dlg_dlg2') as HTMLDialogElement | null)?.close();
  }
}
