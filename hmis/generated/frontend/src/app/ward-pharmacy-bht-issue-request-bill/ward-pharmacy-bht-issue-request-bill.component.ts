import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PharmacyRequestForBhtControllerApi } from '../api/pharmacy-request-for-bht-controller.api';
import { PharmacyRequestForBhtControllerBillItemForEditView } from '../api/models';

@Component({
  selector: 'app-ward-pharmacy-bht-issue-request-bill',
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
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <label class="text-muted me-1 align-self-center">Recent:</label>
      <!-- TODO(widget): ui:repeat bound to pharmacyRequestForBhtController.recentRequestedPharmacies not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, inputStyleClass -->
      <label>Patient Name or BHT or PHN No</label>
      <!-- TODO(widget): admcc:admission_search bound to patientEncounter not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to pharmacyRequestForBhtController.department.name not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Lookup</button>
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Profile</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToInpatientProfile()" [disabled]="submitting()">Inpatient Dashboard</button>
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <button type="button" (click)="resetAll()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="settleBhtRequest()" [disabled]="submitting()">Settle Request</button>
      <button type="button" (click)="calculateAllRates()" [disabled]="submitting()">Settle Request</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comment" formControlName="comment" class="w-100"></textarea>
      <button type="button" (click)="saveBhtIssueRequestFrompharmacy()" [disabled]="submitting()">Save Draft</button>
      <!-- TODO(widget): p:selectBooleanButton bound to includeVtm not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to includeAtm not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to includeVmp not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to includeAmp not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (accesskey, maxResults) -->
      <label>Dose</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dose" type="text" formControlName="dose" class="w-100" />
      <label>Dose Unit</label>
      <!-- TODO(widget): output bound to pharmacyRequestForBhtController.billItem.prescription.doseUnit.name not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="doseUnit" formControlName="doseUnit">
        <option [ngValue]="null">Select</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to doseUnit not reproduced: class -->
      <label>Frequency</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="frequencyUnit" formControlName="frequencyUnit">
        <option [ngValue]="null">Select</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to frequencyUnit not reproduced: class -->
      <label>Duration</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="duration" type="text" formControlName="duration" class="w-100" />
      <label>Duration Unit</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="durationUnit" formControlName="durationUnit">
        <option [ngValue]="null">Select</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to durationUnit not reproduced: class -->
      <label>Prescribed From</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="prescribedFrom" type="text" formControlName="prescribedFrom" />
      <!-- TODO(widget-attributes): attributes bound to prescribedFrom not reproduced: class, inputStyleClass, pattern -->
      <label>Prescribed To</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="prescribedTo" type="text" formControlName="prescribedTo" />
      <!-- TODO(widget-attributes): attributes bound to prescribedTo not reproduced: class, inputStyleClass, pattern -->
      <label>Comment</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comment" formControlName="comment" class="w-100"></textarea>
      <button type="button" (click)="generateDispenseFromPrescription()" [disabled]="submitting()">Generate</button>
      <button type="button" (click)="calculateAndAddBillItem()" [disabled]="submitting()">Calculate &amp; Add</button>
      <button type="button" (click)="addBillItemDispenseOnly()" [disabled]="submitting()">Add Dispense Only</button>
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (accesskey, maxResults, queryDelay) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="qty" type="text" formControlName="qty" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to qty not reproduced: accesskey, autocomplete -->
      <label>Comment</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="instructions" formControlName="instructions" class="w-100"></textarea>
      <!-- TODO(widget): p:dataTable bound to pharmacyRequestForBhtController.preBill.billItems not emitted: table_attributes_unsupported (editable, sortBy) -->
      <dialog id="dlg_editBillItemDialog">
        <header>Edit / Substitute Item</header>
        <span>{{ pharmacyRequestForBhtController.billItemForEdit?.item?.name }}</span>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="selectedSubstituteAmp" formControlName="selectedSubstituteAmp">
          @for (item of substituteAmpsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to selectedSubstituteAmp not reproduced: filter, filterMatchMode -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="editQty" type="text" formControlName="editQty" />
        <!-- TODO(widget-attributes): attributes bound to editQty not reproduced: autocomplete -->
        <button type="button" (click)="saveEditedBillItem()" [disabled]="submitting()">Save</button>
        <button type="button" (click)="hide_editBillItemDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:fitViewport -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Lookup</button>
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <button type="button" (click)="resetAll()" [disabled]="submitting()">New Medicine Request for BHT</button>
      <!-- TODO(p:commandButton event=action process=&#64;this update=&#64;form) bound to pharmacyRequestForBhtController.selectRequestedPharmacy: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=&#64;form) bound to department: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event= process=&#64;this update=acMedicine) bound to pharmacyRequestForBhtController.includeVtm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=acMedicine) bound to pharmacyRequestForBhtController.includeAtm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=acMedicine) bound to pharmacyRequestForBhtController.includeVmp: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=acMedicine) bound to pharmacyRequestForBhtController.includeAmp: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=focus process=acMedicine) bound to pharmacyRequestForBhtController.billItem.prescription.item: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=query process=acMedicine) bound to pharmacyRequestForBhtController.billItem.prescription.item: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacyRequestForBhtController.handleMedicineSelect&#125; update=focusQty doseUnitPanel) bound to pharmacyRequestForBhtController.billItem.prescription.item: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacyRequestForBhtController.calculateItemAndQuantityFromPrescription&#125; process=&#64;this txtDose doseUnitPanel cmbFrequency txtDuration cmbDuration prescribedFrom prescribedTo update=acItem txtQty) bound to pharmacyRequestForBhtController.billItem.prescription.item: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;pharmacyRequestForBhtController.calculateToDateFromDuration&#125; process=&#64;this prescribedFrom txtDuration cmbDuration update=prescribedTo) bound to dose: ajax_process_search_expression:&#64;this prescribedFrom txtDuration cmbDuration -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacyRequestForBhtController.calculateItemAndQuantityFromPrescription&#125; process=acMedicine &#64;this doseUnitPanel cmbFrequency txtDuration cmbDuration prescribedFrom prescribedTo update=acItem txtQty) bound to dose: ajax_process_target_unresolved:acMedicine -->
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacyRequestForBhtController.calculateItemAndQuantityFromPrescription&#125; process=acMedicine txtDose doseUnitPanel cmbFrequency txtDuration cmbDuration prescribedFrom prescribedTo update=acItem txtQty) bound to doseUnit: ajax_process_target_unresolved:acMedicine -->
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacyRequestForBhtController.calculateToDateFromDuration&#125; process=&#64;this prescribedFrom txtDuration cmbDuration update=prescribedTo) bound to frequencyUnit: ajax_process_search_expression:&#64;this prescribedFrom txtDuration cmbDuration -->
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacyRequestForBhtController.calculateItemAndQuantityFromPrescription&#125; process=acMedicine txtDose doseUnitPanel &#64;this txtDuration cmbDuration prescribedFrom prescribedTo update=acItem txtQty) bound to frequencyUnit: ajax_process_target_unresolved:acMedicine -->
      <!-- TODO(p:ajax event=blur listener=#&#123;pharmacyRequestForBhtController.calculateToDateFromDuration&#125; process=&#64;this prescribedFrom cmbDuration update=prescribedTo) bound to duration: ajax_process_search_expression:&#64;this prescribedFrom cmbDuration -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacyRequestForBhtController.calculateItemAndQuantityFromPrescription&#125; process=acMedicine txtDose doseUnitPanel cmbFrequency &#64;this cmbDuration prescribedFrom prescribedTo update=acItem txtQty) bound to duration: ajax_process_target_unresolved:acMedicine -->
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacyRequestForBhtController.calculateToDateFromDuration&#125; process=&#64;this prescribedFrom txtDuration update=prescribedTo) bound to durationUnit: ajax_process_search_expression:&#64;this prescribedFrom txtDuration -->
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacyRequestForBhtController.calculateItemAndQuantityFromPrescription&#125; process=acMedicine txtDose doseUnitPanel cmbFrequency txtDuration &#64;this prescribedFrom prescribedTo update=acItem txtQty) bound to durationUnit: ajax_process_target_unresolved:acMedicine -->
      <!-- TODO(p:ajax event=dateSelect listener=#&#123;pharmacyRequestForBhtController.calculateDurationFromDates&#125; process=&#64;this prescribedTo txtDuration cmbDuration update=txtDuration prescribedTo) bound to prescribedFrom: ajax_process_search_expression:&#64;this prescribedTo txtDuration cmbDuration -->
      <!-- TODO(p:ajax event=dateSelect listener=#&#123;pharmacyRequestForBhtController.calculateItemAndQuantityFromPrescription&#125; process=acMedicine txtDose doseUnitPanel cmbFrequency txtDuration cmbDuration &#64;this prescribedTo update=acItem txtQty) bound to prescribedFrom: ajax_process_target_unresolved:acMedicine -->
      <!-- TODO(p:ajax event=dateSelect listener=#&#123;pharmacyRequestForBhtController.calculateDurationFromDates&#125; process=&#64;this prescribedFrom txtDuration cmbDuration update=txtDuration prescribedFrom) bound to prescribedTo: ajax_process_search_expression:&#64;this prescribedFrom txtDuration cmbDuration -->
      <!-- TODO(p:ajax event=dateSelect listener=#&#123;pharmacyRequestForBhtController.calculateItemAndQuantityFromPrescription&#125; process=acMedicine txtDose doseUnitPanel cmbFrequency txtDuration cmbDuration prescribedFrom &#64;this update=acItem txtQty) bound to prescribedTo: ajax_process_target_unresolved:acMedicine -->
      <!-- TODO(p:commandButton class=ui-button-secondary ui-button-outlined event=action process=&#64;this acMedicine txtDose doseUnitPanel cmbFrequency txtDuration cmbDuration prescribedFrom prescribedTo update=growl acItem txtQty focusItem) bound to pharmacyRequestForBhtController.generateDispenseFromPrescription: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton accesskey=a class=ui-button-success event=action process=&#64;this acMedicine acItem txtQty txtDose doseUnitPanel cmbFrequency txtDuration cmbDuration prescribedFrom prescribedTo txtComments txtDrugOrderComments update=growl :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; acMedicine acItem focusItem txtQty txtDose doseUnitPanel cmbFrequency txtDuration cmbDuration prescribedFrom prescribedTo txtComments txtDrugOrderComments) bound to pharmacyRequestForBhtController.calculateAndAddBillItem: ajax_attribute_unsupported:accesskey -->
      <!-- TODO(p:commandButton accesskey=d class=ui-button-info event=action process=&#64;this acItem txtQty txtDrugOrderComments update=growl :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; acMedicine acItem focusItem txtQty txtDose doseUnitPanel cmbFrequency txtDuration cmbDuration prescribedFrom prescribedTo txtComments txtDrugOrderComments) bound to pharmacyRequestForBhtController.addBillItemDispenseOnly: ajax_attribute_unsupported:accesskey -->
      <!-- TODO(p:ajax event=focus process=acItem) bound to pharmacyRequestForBhtController.billItem.item: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=query process=acItem) bound to pharmacyRequestForBhtController.billItem.item: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacyRequestForBhtController.handleSelect&#125; update=focusQty) bound to pharmacyRequestForBhtController.billItem.item: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacyRequestForBhtController.calculateBillItemListner&#125; process=acItem txtQty) bound to qty: ajax_process_target_unresolved:acItem -->
      <!-- TODO(p:ajax event=blur listener=#&#123;pharmacyRequestForBhtController.calculateBillItemListner&#125; process=acItem txtQty) bound to qty: ajax_process_target_unresolved:acItem -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action oncomplete=PF(&#39;editBillItemDialog&#39;).show(); process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;editBillItemDlg&#39;,view).clientId&#125;) bound to pharmacyRequestForBhtController.prepareEditBillItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action oncomplete=if (args &amp;&amp; args.editSaved) &#123; PF(&#39;editBillItemDialog&#39;).hide(); &#125; process=&#64;this cmbSubstitute txtEditQty update=:#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;growl&#39;,view).clientId&#125;) bound to pharmacyRequestForBhtController.saveEditedBillItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action oncomplete=if (args &amp;&amp; args.editSaved) &#123; PF(&#39;editBillItemDialog&#39;).hide(); &#125; process=&#64;this cmbSubstitute txtEditQty update=:#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;growl&#39;,view).clientId&#125;) bound to pharmacyRequestForBhtController.saveEditedBillItem: ajax_script_not_carried:oncomplete -->
    </form>
  `,
})
export class WardPharmacyBhtIssueRequestBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly substituteAmpsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    department: [''],
    comment: [''],
    dose: [0],
    doseUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    frequencyUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    duration: [0],
    durationUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    prescribedFrom: [null as string | null],
    prescribedTo: [null as string | null],
    qty: [0],
    instructions: [''],
    selectedSubstituteAmp: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    editQty: [0],
  });


  protected pharmacyRequestForBhtController: { comment: string | null; includeVtm: boolean | null; includeAtm: boolean | null; includeVmp: boolean | null; includeAmp: boolean | null; qty: number | null; billItemForEdit: PharmacyRequestForBhtControllerBillItemForEditView | null; substituteAmps: Record<string, string>[]; editQty: number | null } = { comment: null, includeVtm: null, includeAtm: null, includeVmp: null, includeAmp: null, qty: null, billItemForEdit: null, substituteAmps: [], editQty: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly pharmacyRequestForBhtControllerApi: PharmacyRequestForBhtControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/ward/ward_pharmacy_bht_issue_request_bill.xhtml@1763)
  // TODO(nav): outcome "pharmacy_bill_issue_bht?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/ward/ward_pharmacy_bht_issue_request_bill.xhtml@17598)
  // TODO(nav): outcome "pharmacy_bill_issue_request?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/ward/ward_pharmacy_bht_issue_request_bill.xhtml@65326)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-ward-ward-pharmacy-bht-issue-request-bill-xhtml');
    this.pharmacyRequestForBhtControllerApi.getComment().subscribe({
      next: (value) => { this.pharmacyRequestForBhtController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyRequestForBhtController.comment', error); },
    });
    this.pharmacyRequestForBhtControllerApi.getIncludeVtm().subscribe({
      next: (value) => { this.pharmacyRequestForBhtController.includeVtm = value; /* TODO(read): scalar_control_not_proven: pharmacyRequestForBhtController.includeVtm */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyRequestForBhtController.includeVtm', error); },
    });
    this.pharmacyRequestForBhtControllerApi.getIncludeAtm().subscribe({
      next: (value) => { this.pharmacyRequestForBhtController.includeAtm = value; /* TODO(read): scalar_control_not_proven: pharmacyRequestForBhtController.includeAtm */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyRequestForBhtController.includeAtm', error); },
    });
    this.pharmacyRequestForBhtControllerApi.getIncludeVmp().subscribe({
      next: (value) => { this.pharmacyRequestForBhtController.includeVmp = value; /* TODO(read): scalar_control_not_proven: pharmacyRequestForBhtController.includeVmp */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyRequestForBhtController.includeVmp', error); },
    });
    this.pharmacyRequestForBhtControllerApi.getIncludeAmp().subscribe({
      next: (value) => { this.pharmacyRequestForBhtController.includeAmp = value; /* TODO(read): scalar_control_not_proven: pharmacyRequestForBhtController.includeAmp */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyRequestForBhtController.includeAmp', error); },
    });
    this.pharmacyRequestForBhtControllerApi.getQty().subscribe({
      next: (value) => { this.pharmacyRequestForBhtController.qty = value; /* TODO(read): scalar_control_not_proven: pharmacyRequestForBhtController.qty */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyRequestForBhtController.qty', error); },
    });
    this.pharmacyRequestForBhtControllerApi.getBillItemForEdit().subscribe({
      next: (value) => { this.pharmacyRequestForBhtController.billItemForEdit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyRequestForBhtController.billItemForEdit', error); },
    });
    this.pharmacyRequestForBhtControllerApi.getSubstituteAmps().subscribe({
      next: (value) => { this.pharmacyRequestForBhtController.substituteAmps = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyRequestForBhtController.substituteAmps', error); },
    });
    this.pharmacyRequestForBhtControllerApi.getEditQty().subscribe({
      next: (value) => { this.pharmacyRequestForBhtController.editQty = value; /* TODO(read): scalar_control_not_proven: pharmacyRequestForBhtController.editQty */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyRequestForBhtController.editQty', error); },
    });
    this.pharmacyRequestForBhtControllerApi.getSubstituteAmps().subscribe({
      next: (value) => { this.substituteAmpsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyRequestForBhtController.substituteAmps items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('selectedSubstituteAmp', this.substituteAmpsOptions(), (item) => item.value);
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/ward/ward_pharmacy_bht_issue_request_bill.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBackNursingWorkBench(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.nursingWorkBenchControllerApi.navigateToBackNursingWorkBench().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-nurse-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBackNursingWorkBench', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchPatients().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-patient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSearchPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/ward/ward_pharmacy_bht_issue_request_bill.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/ward/ward_pharmacy_bht_issue_request_bill.xhtml)
    this.bhtSummeryControllerApi.navigateToInpatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInpatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyRequestForBhtController.resetAll
    // business logic not yet extracted for resetAll — see eir::uir's module docs
    console.warn("resetAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleBhtRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyRequestForBhtController.settleBhtRequest
    // business logic not yet extracted for settleBhtRequest — see eir::uir's module docs
    console.warn("settleBhtRequest: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected calculateAllRates(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyRequestForBhtController.calculateAllRates
    // business logic not yet extracted for calculateAllRates — see eir::uir's module docs
    console.warn("calculateAllRates: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveBhtIssueRequestFrompharmacy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyRequestForBhtController.saveBhtIssueRequestFrompharmacy
    // business logic not yet extracted for saveBhtIssueRequestFrompharmacy — see eir::uir's module docs
    console.warn("saveBhtIssueRequestFrompharmacy: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected generateDispenseFromPrescription(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyRequestForBhtController.generateDispenseFromPrescription
    // business logic not yet extracted for generateDispenseFromPrescription — see eir::uir's module docs
    console.warn("generateDispenseFromPrescription: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected calculateAndAddBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyRequestForBhtController.calculateAndAddBillItem
    // business logic not yet extracted for calculateAndAddBillItem — see eir::uir's module docs
    console.warn("calculateAndAddBillItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addBillItemDispenseOnly(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyRequestForBhtController.addBillItemDispenseOnly
    // business logic not yet extracted for addBillItemDispenseOnly — see eir::uir's module docs
    console.warn("addBillItemDispenseOnly: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveEditedBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyRequestForBhtController.saveEditedBillItem
    // business logic not yet extracted for saveEditedBillItem — see eir::uir's module docs
    console.warn("saveEditedBillItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_qty_blur_2(): void {
    if (this.form.controls['qty'].invalid) {
      this.form.controls['qty'].markAsTouched();
      return;
    }
  }

  protected show_editBillItemDialog(): void {
    (document.getElementById('dlg_editBillItemDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_editBillItemDialog(): void {
    (document.getElementById('dlg_editBillItemDialog') as HTMLDialogElement | null)?.close();
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDeptPharmacy({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDeptPharmacy', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }
}
