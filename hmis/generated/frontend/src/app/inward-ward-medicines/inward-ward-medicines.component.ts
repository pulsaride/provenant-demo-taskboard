import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { InpatientClinicalDataControllerApi } from '../api/inpatient-clinical-data-controller.api';
import { MedicationAdministrationControllerApi } from '../api/medication-administration-controller.api';
import { MedicationAdministrationStockSettlementControllerApi } from '../api/medication-administration-stock-settlement-controller.api';
import { InpatientClinicalDataControllerSelectedWardMedicineToOmitView, MedicationAdministrationControllerAdministeringCfvView, MedicationAdministrationControllerRecordToRetireView, MedicationAdministrationStatus } from '../api/models';

@Component({
  selector: 'app-inward-ward-medicines',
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
      <div class="ui-growl ui-widget" id="growlWardMedicines">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to parentAdmission not emitted: widget_not_proven -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dose" type="text" formControlName="dose" class="flex-grow-1" placeholder="Dose" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="doseUnit" formControlName="doseUnit">
        <option [ngValue]="null">Select</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="frequencyUnit" formControlName="frequencyUnit">
        <option [ngValue]="null">Select</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="duration" type="text" formControlName="duration" class="flex-grow-1" placeholder="Duration" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="durationUnit" formControlName="durationUnit">
        <option [ngValue]="null">Select</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <button type="button" (click)="addAdmissionWardMedicine()" [disabled]="submitting()">Add</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comment" formControlName="comment" class="w-100" placeholder="Optional comment / special instructions" rows="2"></textarea>
      <button type="button" (click)="navigateToSettle()" [disabled]="submitting()">Deduct Administered from Ward Stock</button>
      <button type="button" (click)="requestSelectedWardMedicinesFromPharmacy()" [disabled]="submitting()">Request Selected from Pharmacy</button>
      <!-- TODO(widget): p:dataTable bound to inpatientClinicalDataController.activeWardMedicines not emitted: table_attributes_unsupported (column:selectionBox, selection, selectionMode, selectionPageOnly, size, stripedRows) -->
      <!-- TODO(widget): p:dataTable bound to inpatientClinicalDataController.pastWardMedicines not emitted: table_attributes_unsupported (size, stripedRows) -->
      <dialog id="dlg_dlgOmit">
        <header>Omit Medication</header>
        <span>{{ inpatientClinicalDataController.selectedWardMedicineToOmit?.prescription?.formattedPrescription }}</span>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="omissionReason" formControlName="omissionReason" placeholder="Enter reason for omitting this medication" rows="3"></textarea>
        <button type="button" (click)="omitAdmissionWardMedicine()" [disabled]="submitting()">Omit</button>
        <button type="button" (click)="hide_dlgOmit()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_dlgAdminister">
        <header>Record Medicine Administration</header>
        <span>{{ medicationAdministrationController.administeringCfv?.prescription?.formattedPrescriptionWithoutIndoorOutdoor }}</span>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="administerStatus" formControlName="administerStatus">
          @for (item of administrationStatusesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget): p:selectOneMenu bound to selectedStock not emitted: converter_custom (converter) -->
        <!-- TODO(widget): p:inputNumber bound to administerQty not emitted: widget_not_proven -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="administerComments" formControlName="administerComments" placeholder="Optional notes (e.g. reason for refused/held)" rows="2"></textarea>
        <button type="button" (click)="recordAdministration()" [disabled]="submitting()">Confirm</button>
        <button type="button" (click)="hide_dlgAdminister()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_dlgRetireAdministration">
        <header>Retire Administration Record</header>
        <span>{{ medicationAdministrationController.recordToRetire?.item?.name }}</span>
        <span>{{ medicationAdministrationController.recordToRetire?.administeredAt }}</span>
      <!-- TODO(widget): output bound to medicationAdministrationController.recordToRetire.status.label not emitted: read_property_of_non_record -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="retireReason" formControlName="retireReason" placeholder="e.g. Recorded by mistake" rows="3"></textarea>
        <button type="button" (click)="retireAdministration()" [disabled]="submitting()">Retire</button>
        <button type="button" (click)="hide_dlgRetireAdministration()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_dlgChangeDose">
        <header>Change Dose/Frequency</header>
      <!-- TODO(widget): output bound to inpatientClinicalDataController.selectedWardMedicineToChange.prescription.item.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inpatientClinicalDataController.selectedWardMedicineToChange.prescription.formattedPrescription not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="newDose" type="text" formControlName="newDose" placeholder="Dose" />
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="newDoseUnit" formControlName="newDoseUnit">
          <option [ngValue]="null">Select</option>
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="newFrequencyUnit" formControlName="newFrequencyUnit">
          <option [ngValue]="null">Select</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <button type="button" (click)="changeDoseFrequencyWardMedicine()" [disabled]="submitting()">Apply Change</button>
        <button type="button" (click)="hide_dlgChangeDose()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:ajax event=itemSelect update=cmbDose) bound to pharmaceuticalItemController.completeItem: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=btnAddRx acMedicine txtDose cmbDose cmbFrequency txtDuration cmbDuration txtComment update=growlWardMedicines panelAddMedicine panelActiveMedicines panelPastMedicines) bound to inpatientClinicalDataController.addAdmissionWardMedicine: ajax_process_target_unresolved:btnAddRx -->
      <!-- TODO(p:commandButton class=ui-button-secondary ui-button-sm m-1 event=action oncomplete=PF(&#39;dlgRetireAdministration&#39;).show() process=&#64;this update=:formWardMedicines:panelRetireAdministrationDialog) bound to offset:16673: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success ui-button-sm m-1 event=action oncomplete=PF(&#39;dlgAdminister&#39;).show() process=&#64;this update=:formWardMedicines:growlWardMedicines :formWardMedicines:panelAdministerDialog) bound to offset:17938: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning ui-button-sm m-1 event=action oncomplete=PF(&#39;dlgChangeDose&#39;).show() process=&#64;this update=:formWardMedicines:panelChangeDoseDialog) bound to inpatientClinicalDataController.prepareChangeDoseFrequency: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger ui-button-sm m-1 event=action oncomplete=PF(&#39;dlgOmit&#39;).show() process=&#64;this update=:formWardMedicines:panelOmitDialog) bound to offset:19724: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action onclick=PF(&#39;dlgOmit&#39;).hide()) bound to offset:26841: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger m-1 event=action oncomplete=PF(&#39;dlgOmit&#39;).hide() process=&#64;this txtOmitReason update=:formWardMedicines:growlWardMedicines :formWardMedicines:panelActiveMedicines :formWardMedicines:panelPastMedicines) bound to inpatientClinicalDataController.omitAdmissionWardMedicine: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=&#64;this update=:formWardMedicines:groupGivenFields) bound to administerStatus: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action onclick=PF(&#39;dlgAdminister&#39;).hide()) bound to offset:32615: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success m-1 event=action oncomplete=PF(&#39;dlgAdminister&#39;).hide() process=:formWardMedicines:panelAdministerDialog update=:formWardMedicines:growlWardMedicines :formWardMedicines:panelActiveMedicines) bound to medicationAdministrationController.recordAdministration: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action onclick=PF(&#39;dlgRetireAdministration&#39;).hide()) bound to offset:35964: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger m-1 event=action oncomplete=PF(&#39;dlgRetireAdministration&#39;).hide() process=&#64;this txtRetireReason update=:formWardMedicines:growlWardMedicines :formWardMedicines:panelActiveMedicines) bound to medicationAdministrationController.retireAdministration: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action onclick=PF(&#39;dlgChangeDose&#39;).hide()) bound to offset:40773: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning m-1 event=action oncomplete=PF(&#39;dlgChangeDose&#39;).hide() process=&#64;this txtNewDose cmbNewDoseUnit cmbNewFrequency update=:formWardMedicines:growlWardMedicines :formWardMedicines:panelActiveMedicines :formWardMedicines:panelPastMedicines) bound to inpatientClinicalDataController.changeDoseFrequencyWardMedicine: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InwardWardMedicinesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly administrationStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    dose: [0],
    doseUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    frequencyUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    duration: [0],
    durationUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
    omissionReason: [''],
    administerStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    administerComments: [''],
    retireReason: [''],
    newDose: [0],
    newDoseUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    newFrequencyUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected inpatientClinicalDataController: { selectedWardMedicineToOmit: InpatientClinicalDataControllerSelectedWardMedicineToOmitView | null; omissionReason: string | null; newDose: number | null } = { selectedWardMedicineToOmit: null, omissionReason: null, newDose: null };

  protected medicationAdministrationController: { administeringCfv: MedicationAdministrationControllerAdministeringCfvView | null; administerStatus: MedicationAdministrationStatus | null; administrationStatuses: Record<string, string>[]; administerQty: number | null; administerComments: string | null; recordToRetire: MedicationAdministrationControllerRecordToRetireView | null; retireReason: string | null } = { administeringCfv: null, administerStatus: null, administrationStatuses: [], administerQty: null, administerComments: null, recordToRetire: null, retireReason: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly inpatientClinicalDataControllerApi: InpatientClinicalDataControllerApi,
    private readonly medicationAdministrationControllerApi: MedicationAdministrationControllerApi,
    private readonly medicationAdministrationStockSettlementControllerApi: MedicationAdministrationStockSettlementControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-ward-medicines-xhtml');
    this.inpatientClinicalDataControllerApi.getSelectedWardMedicineToOmit().subscribe({
      next: (value) => { this.inpatientClinicalDataController.selectedWardMedicineToOmit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inpatientClinicalDataController.selectedWardMedicineToOmit', error); },
    });
    this.inpatientClinicalDataControllerApi.getOmissionReason().subscribe({
      next: (value) => { this.inpatientClinicalDataController.omissionReason = value; if (value != null) { this.form.patchValue({ omissionReason: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inpatientClinicalDataController.omissionReason', error); },
    });
    this.medicationAdministrationControllerApi.getAdministeringCfv().subscribe({
      next: (value) => { this.medicationAdministrationController.administeringCfv = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('medicationAdministrationController.administeringCfv', error); },
    });
    this.medicationAdministrationControllerApi.getAdministerStatus().subscribe({
      next: (value) => { this.medicationAdministrationController.administerStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('medicationAdministrationController.administerStatus', error); },
    });
    this.medicationAdministrationControllerApi.getAdministrationStatuses().subscribe({
      next: (value) => { this.medicationAdministrationController.administrationStatuses = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('medicationAdministrationController.administrationStatuses', error); },
    });
    this.medicationAdministrationControllerApi.getAdministerQty().subscribe({
      next: (value) => { this.medicationAdministrationController.administerQty = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('medicationAdministrationController.administerQty', error); },
    });
    this.medicationAdministrationControllerApi.getAdministerComments().subscribe({
      next: (value) => { this.medicationAdministrationController.administerComments = value; if (value != null) { this.form.patchValue({ administerComments: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('medicationAdministrationController.administerComments', error); },
    });
    this.medicationAdministrationControllerApi.getRecordToRetire().subscribe({
      next: (value) => { this.medicationAdministrationController.recordToRetire = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('medicationAdministrationController.recordToRetire', error); },
    });
    this.medicationAdministrationControllerApi.getRetireReason().subscribe({
      next: (value) => { this.medicationAdministrationController.retireReason = value; if (value != null) { this.form.patchValue({ retireReason: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('medicationAdministrationController.retireReason', error); },
    });
    this.inpatientClinicalDataControllerApi.getNewDose().subscribe({
      next: (value) => { this.inpatientClinicalDataController.newDose = value; /* TODO(read): scalar_control_not_proven: inpatientClinicalDataController.newDose */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inpatientClinicalDataController.newDose', error); },
    });
    this.medicationAdministrationControllerApi.getAdministrationStatuses().subscribe({
      next: (value) => { this.administrationStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('medicationAdministrationController.administrationStatuses items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('administerStatus', this.administrationStatusesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_ward_medicines.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected addAdmissionWardMedicine(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnAddRx: inpatientClinicalDataController.addAdmissionWardMedicine
    // business logic not yet extracted for addAdmissionWardMedicine — see eir::uir's module docs
    console.warn("addAdmissionWardMedicine: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToSettle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.medicationAdministrationStockSettlementControllerApi.navigateToSettle().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/ward-medication-administration-settle');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToSettle', error);
        this.submitting.set(false);
      },
    });
  }

  protected requestSelectedWardMedicinesFromPharmacy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: inpatientClinicalDataController.requestSelectedWardMedicinesFromPharmacy
    // business logic not yet extracted for requestSelectedWardMedicinesFromPharmacy — see eir::uir's module docs
    console.warn("requestSelectedWardMedicinesFromPharmacy: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_ward_medicines.xhtml)
    this.submitting.set(false);
  }

  protected omitAdmissionWardMedicine(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: inpatientClinicalDataController.omitAdmissionWardMedicine
    // business logic not yet extracted for omitAdmissionWardMedicine — see eir::uir's module docs
    console.warn("omitAdmissionWardMedicine: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected recordAdministration(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: medicationAdministrationController.recordAdministration
    // business logic not yet extracted for recordAdministration — see eir::uir's module docs
    console.warn("recordAdministration: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected retireAdministration(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: medicationAdministrationController.retireAdministration
    // business logic not yet extracted for retireAdministration — see eir::uir's module docs
    console.warn("retireAdministration: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected changeDoseFrequencyWardMedicine(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: inpatientClinicalDataController.changeDoseFrequencyWardMedicine
    // business logic not yet extracted for changeDoseFrequencyWardMedicine — see eir::uir's module docs
    console.warn("changeDoseFrequencyWardMedicine: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_dlgOmit(): void {
    (document.getElementById('dlg_dlgOmit') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgOmit(): void {
    (document.getElementById('dlg_dlgOmit') as HTMLDialogElement | null)?.close();
  }

  protected show_dlgAdminister(): void {
    (document.getElementById('dlg_dlgAdminister') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgAdminister(): void {
    (document.getElementById('dlg_dlgAdminister') as HTMLDialogElement | null)?.close();
  }

  protected show_dlgRetireAdministration(): void {
    (document.getElementById('dlg_dlgRetireAdministration') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgRetireAdministration(): void {
    (document.getElementById('dlg_dlgRetireAdministration') as HTMLDialogElement | null)?.close();
  }

  protected show_dlgChangeDose(): void {
    (document.getElementById('dlg_dlgChangeDose') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgChangeDose(): void {
    (document.getElementById('dlg_dlgChangeDose') as HTMLDialogElement | null)?.close();
  }
}
