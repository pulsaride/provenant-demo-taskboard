import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AppointmentControllerApi } from '../api/appointment-controller.api';
import { AreaControllerApi } from '../api/area-controller.api';
import { ClinicalEntityControllerApi } from '../api/clinical-entity-controller.api';
import { OpdBillControllerApi } from '../api/opd-bill-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-inward-appointment-edit',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <span class="opdPanel">
          <div class="ui-panel">
            <div class="ui-panel-titlebar">
              <span class="ui-panel-title">
                <label class="mt-2">Inward Appointments</label>
                <div class="d-flex gap-3" style="float: right;">
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="comment" type="text" formControlName="comment" placeholder="Reason of the Cancel" />
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="cancelAppointment()" [disabled]="submitting()">Cancel Appointment</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): call bound to appointmentRefundController.navigateToRefundFromAppointmentBill not emitted: endpoint_not_available -->
                  <button type="button" (click)="navigateToSearchAppointmentsListFromViewAppointments()" [disabled]="submitting()">Back </button>
                </div>
              </span>
            </div>
            <div class="ui-panel-content">
              <div class="row">
                <div class="d-flex justify-content-end gap-5">
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="updateChangesReservation()" [disabled]="submitting()">Update Appointment</button>
                </div>
              </div>
              <div class="row mt-3">
                <div class="col-6">
                  <!-- TODO(ui_text): layout_attributes_unsupported:facet -->
                  <div class="ui-growl ui-widget" id="msg">
                    @for (message of facesMessages.list(); track $index) {
                      <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
                        <div class="ui-growl-item">
                          <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
                        </div>
                      </div>
                    }
                  </div>
                  <!-- TODO(widget): p:selectBooleanButton bound to patientDetailsEditable not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): call bound to patientController.saveSelected not emitted: endpoint_not_available -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="quickSearchPhoneNumber" type="text" formControlName="quickSearchPhoneNumber" class="form-control-sm mx-1" placeholder="Phone Number" />
                  <!-- TODO(widget-attributes): attributes bound to quickSearchPhoneNumber not reproduced: onfocus -->
      <!-- TODO(widget): call bound to patientController.quickSearchPatientLongPhoneNumber not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to patientController.quickSearchNewPatient not emitted: endpoint_not_available -->
                  <!-- TODO(ui_text): panel_group_attribute:id -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to patientController.quickSearchPatientList not emitted: endpoint_not_available -->
                  <!-- TODO(ui_text): panel_group_attribute:id -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="title" formControlName="title">
                    <option [ngValue]="null">Select Title</option>
                    @for (item of titleOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to title not reproduced: class -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="name" type="text" formControlName="name" class="form-control" placeholder="Enter the Name of the patient" />
                  <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete, child:c:if, validation_message:validatorMessage -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="sex" formControlName="sex">
                    <option [ngValue]="null">Select Gender</option>
                    @for (item of sexOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to sex not reproduced: class -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="ageYearsComponent" type="text" formControlName="ageYearsComponent" class="form-control" placeholder="Years" />
                  <!-- TODO(widget-attributes): attributes bound to ageYearsComponent not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="ageMonthsComponent" type="text" formControlName="ageMonthsComponent" class="form-control" placeholder="Months" />
                  <!-- TODO(widget-attributes): attributes bound to ageMonthsComponent not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="ageDaysComponent" type="text" formControlName="ageDaysComponent" class="form-control" placeholder="Days" />
                  <!-- TODO(widget-attributes): attributes bound to ageDaysComponent not reproduced: autocomplete -->
                  <!-- TODO(widget): p:datePicker bound to dob not emitted: widget_type_unproven (inputStyleClass, placeholder, showButtonBar, showTime, timeInput) -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="mobile" type="text" formControlName="mobile" class="form-control" placeholder="Mobile Number" />
                  <!-- TODO(widget-attributes): attributes bound to mobile not reproduced: autocomplete, child:c:if, validation_message:validatorMessage -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="phone" type="text" formControlName="phone" class="form-control" placeholder="Phone Number" />
                  <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete, child:c:if, validation_message:validatorMessage -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="email" type="text" formControlName="email" class="form-control" placeholder="Enter Email here" />
                  <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete, child:c:if -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="nic" type="text" formControlName="nic" class="form-control" placeholder="National ID Number" />
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="address" type="text" formControlName="address" class="form-control" placeholder="Address" />
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="area" type="text" autocomplete="off" placeholder="Search &amp; Select Area" [value]="label_area()" (input)="suggest_area($any($event.target).value)" (blur)="blur_area()" />
      <ul role="listbox" [hidden]="suggestions_area().length === 0">@for (suggestion of suggestions_area(); track suggestion['value']) {<li role="option" (mousedown)="pick_area(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                  <!-- TODO(widget-attributes): attributes bound to area not reproduced: class, inputStyleClass -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="religion" formControlName="religion">
                    <option [ngValue]="null">Select Religion</option>
                    @for (item of ehnicityOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to religion not reproduced: class -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="civilStatus" formControlName="civilStatus">
                    <option [ngValue]="null">Civil Status</option>
                    @for (item of civilStatusOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to civilStatus not reproduced: class -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="bloodGroup" formControlName="bloodGroup">
                    <option [ngValue]="null">Blood Group</option>
                    @for (item of bloodGroupOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to bloodGroup not reproduced: class -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="occupation" formControlName="occupation">
                    <option [ngValue]="null">Employment</option>
                    @for (item of occupationOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to occupation not reproduced: class -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="specificStatus" formControlName="specificStatus">
                    @for (item of allPatientSpecificLabelsOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to specificStatus not reproduced: class, title -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="specificStatusComment" type="text" formControlName="specificStatusComment" class="form-control" placeholder="Comment for Patient Specific Status" />
                  <!-- TODO(widget): p:tooltip bound to ageAsString not emitted: widget_not_proven -->
                  <!-- TODO(ui_text): panel_group_attribute:id -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <label class="mx-3">Name </label>
                  <label class="mx-3"> : </label>
                  <!-- TODO(widget): p:badge bound to specificStatus not emitted: widget_not_proven -->
                  <span>{{ displayValues.nameWithTitle }}</span>
                  <label class="mx-3">Gender </label>
                  <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to appointmentController.patient.person.sex not emitted: endpoint_not_available -->
                  <label class="mx-3">Date of Birth </label>
                  <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to appointmentController.patient.person.dob not emitted: endpoint_not_available -->
                  <label class="mx-3">Age </label>
                  <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to appointmentController.patient.person.ageAsString not emitted: endpoint_not_available -->
                  <label class="mx-3">Mobile No. </label>
                  <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to appointmentController.patient.person.mobile not emitted: endpoint_not_available -->
                  <label class="mx-3">Phone No. </label>
                  <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to appointmentController.patient.person.phone not emitted: endpoint_not_available -->
                  <label class="mx-3">Email </label>
                  <label class="mx-3"> : </label>
                  <label class="mx-3">National ID No. </label>
                  <label class="mx-3"> : </label>
                  <label class="mx-3">Address </label>
                  <label class="mx-3"> : </label>
                  <label class="mx-3">Area </label>
                  <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to appointmentController.patient.person.area.name not emitted: endpoint_not_available -->
                  <label class="mx-3">Religion </label>
                  <label class="mx-3"> : </label>
                  <label class="mx-3">Occupation </label>
                  <label class="mx-3"> : </label>
                  <label class="mx-3">Civil Status </label>
                  <label class="mx-3"> : </label>
                  <label class="mx-3">Blood Group</label>
                  <label class="mx-3"> : </label>
                  <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                  <!-- TODO(ui_text): panel_group_attribute:class -->
                  <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                  <label>Room No</label>
                  <label>:</label>
                  <!-- TODO(widget): p:autoComplete bound to reservedRoom not emitted: widget_attributes_unsupported (disabled, maxResults, readonly) -->
                  <label>Reserve From</label>
                  <label>:</label>
                  <!-- TODO(widget): p:datePicker bound to reservedFromDate not emitted: widget_type_unproven (disabled, inputStyleClass, readonly, showButtonBar, showTime, timeInput) -->
                  <label>Reserve To</label>
                  <label>:</label>
                  <!-- TODO(widget): p:datePicker bound to reservedToDate not emitted: widget_type_unproven (disabled, inputStyleClass, readonly, showButtonBar, showTime, timeInput) -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <label>Template</label>
                  <label>:</label>
      <!-- TODO(widget): output bound to appointmentController.currentAppointment.scheduleInstance.template.name not emitted: endpoint_not_available -->
                  <label>Schedule Type</label>
                  <label>:</label>
      <!-- TODO(widget): output bound to appointmentController.currentAppointment.scheduleInstance.template.scheduleType.displayName not emitted: endpoint_not_available -->
                  <label>Instance Date</label>
                  <label>:</label>
      <!-- TODO(widget): output bound to appointmentController.currentAppointment.scheduleInstance.instanceDate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to appointmentController.currentAppointment.scheduleInstance.startTime not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to appointmentController.currentAppointment.scheduleInstance.endTime not emitted: endpoint_not_available -->
                  <label>Capacity</label>
                  <label>:</label>
      <!-- TODO(widget): output bound to appointmentController.currentAppointment.item.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to appointmentController.currentAppointment.opdDoctor.person.nameWithTitle not emitted: endpoint_not_available -->
                  <div class="ui-panel">
                    <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-4">Referring Details</label></span></div>
                    <div class="ui-panel-content">
                      <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                      <label class="form-label">Referring Doctor</label>
                      <!-- TODO(widget): p:autoComplete bound to referredBy not emitted: entity_converter_not_proven:source_shape (disabled, maxResults, readonly) -->
                      <label>Appointment Date</label>
                      <!-- TODO(widget): p:datePicker bound to appointmentDate not emitted: widget_type_unproven (disabled, inputStyleClass, readonly, showButtonBar, showTime, timeInput) -->
                    </div>
                  </div>
                </div>
                <div class="col-6">
                  <div class="ui-panel">
                    <div class="ui-panel-titlebar">
                      <span class="ui-panel-title">
                        <label class="mt-2">Appointment</label>
                        <div class="d-flex gap-2" style="float: right;"><!-- TODO(ui_text): command_text_not_carried --></div>
                      </span>
                    </div>
                    <div class="ui-panel-content"><!-- TODO(ui_text): panel_group_attribute:id --><!-- TODO(ui_text): component_library_not_modelled --></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </span>
      }
      <!-- TODO(p:ajax event= process=&#64;this update=viewPatient editPatient btnDone edit) bound to appointmentController.patientDetailsEditable: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton alt=Save Patient Details class=ui-button-success event=action) bound to patientController.saveSelected: ajax_attribute_unsupported:alt -->
      <!-- TODO(p:commandButton event=action process=btnSearchbyPhoneNo txtQuickSearchPhoneNumber update=ptImp selectPatient editPatient viewPatient) bound to patientController.quickSearchPatientLongPhoneNumber: ajax_process_target_unresolved:btnSearchbyPhoneNo -->
      <!-- TODO(p:commandButton event=action process=btnAddNewPatient update=ptImp selectPatient editPatient viewPatient) bound to patientController.quickSearchNewPatient: ajax_process_target_unresolved:btnAddNewPatient -->
      <!-- TODO(p:commandButton event=action process=btnSelectPt tblPatients update=:#&#123;p:resolveFirstComponentWithId(&#39;ptImp&#39;,view).clientId&#125;) bound to patientController.selectQuickOneFromQuickSearchPatient: ajax_process_target_unresolved:btnSelectPt -->
      <!-- TODO(p:ajax event=change process=cmbTitle update=cmbSex) bound to title: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to ageYearsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to ageMonthsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to ageDaysComponent: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=dateSelect process=&#64;this update=year month day) bound to appointmentController.patient.person.dob: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardAppointmentEditComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly sexOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly ehnicityOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly civilStatusOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly bloodGroupOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly occupationOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly allPatientSpecificLabelsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string } = { nameWithTitle: '' };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
    quickSearchPhoneNumber: [''],
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    ageYearsComponent: [0],
    ageMonthsComponent: [0],
    ageDaysComponent: [0],
    mobile: [''],
    phone: [''],
    email: [''],
    nic: [''],
    address: [''],
    area: [''],
    religion: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    civilStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    bloodGroup: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    occupation: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    specificStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    specificStatusComment: [''],
  });


  protected appointmentController: { comment: string | null; patientDetailsEditable: boolean | null; reservedFromDate: string | null; reservedToDate: string | null } = { comment: null, patientDetailsEditable: null, reservedFromDate: null, reservedToDate: null };

  protected clinicalEntityController: { ehnicity: Record<string, string>[]; civilStatus: Record<string, string>[]; bloodGroup: Record<string, string>[]; occupation: Record<string, string>[] } = { ehnicity: [], civilStatus: [], bloodGroup: [], occupation: [] };

  protected opdBillController: { title: Record<string, string>[]; sex: Record<string, string>[] } = { title: [], sex: [] };

  protected patientController: { quickSearchPhoneNumber: string | null; allPatientSpecificLabels: Record<string, string>[] } = { quickSearchPhoneNumber: null, allPatientSpecificLabels: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly appointmentControllerApi: AppointmentControllerApi,
    private readonly areaControllerApi: AreaControllerApi,
    private readonly clinicalEntityControllerApi: ClinicalEntityControllerApi,
    private readonly opdBillControllerApi: OpdBillControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToRefundFromAppointmentBill(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/inward_appointment_edit.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_return_type_not_string; action method saveSelected(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/inward_appointment_edit.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-appointment-edit-xhtml');
    this.appointmentControllerApi.getComment().subscribe({
      next: (value) => { this.appointmentController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentController.comment', error); },
    });
    this.appointmentControllerApi.getPatientDetailsEditable().subscribe({
      next: (value) => { this.appointmentController.patientDetailsEditable = value; /* TODO(read): scalar_control_not_proven: appointmentController.patientDetailsEditable */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentController.patientDetailsEditable', error); },
    });
    this.patientControllerApi.getQuickSearchPhoneNumber().subscribe({
      next: (value) => { this.patientController.quickSearchPhoneNumber = value; if (value != null) { this.form.patchValue({ quickSearchPhoneNumber: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.quickSearchPhoneNumber', error); },
    });
    this.opdBillControllerApi.getTitle().subscribe({
      next: (value) => { this.opdBillController.title = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.title', error); },
    });
    this.opdBillControllerApi.getSex().subscribe({
      next: (value) => { this.opdBillController.sex = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.sex', error); },
    });
    this.clinicalEntityControllerApi.getEhnicity().subscribe({
      next: (value) => { this.clinicalEntityController.ehnicity = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.ehnicity', error); },
    });
    this.clinicalEntityControllerApi.getCivilStatus().subscribe({
      next: (value) => { this.clinicalEntityController.civilStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.civilStatus', error); },
    });
    this.clinicalEntityControllerApi.getBloodGroup().subscribe({
      next: (value) => { this.clinicalEntityController.bloodGroup = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.bloodGroup', error); },
    });
    this.clinicalEntityControllerApi.getOccupation().subscribe({
      next: (value) => { this.clinicalEntityController.occupation = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.occupation', error); },
    });
    this.patientControllerApi.getAllPatientSpecificLabels().subscribe({
      next: (value) => { this.patientController.allPatientSpecificLabels = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.allPatientSpecificLabels', error); },
    });
    this.appointmentControllerApi.getReservedFromDate().subscribe({
      next: (value) => { this.appointmentController.reservedFromDate = value; /* TODO(read): scalar_control_not_proven: appointmentController.reservedFromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentController.reservedFromDate', error); },
    });
    this.appointmentControllerApi.getReservedToDate().subscribe({
      next: (value) => { this.appointmentController.reservedToDate = value; /* TODO(read): scalar_control_not_proven: appointmentController.reservedToDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentController.reservedToDate', error); },
    });
    this.opdBillControllerApi.getTitle().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.title items', error); },
    });
    this.opdBillControllerApi.getSex().subscribe({
      next: (value) => { this.sexOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.sex items', error); },
    });
    this.clinicalEntityControllerApi.getEhnicity().subscribe({
      next: (value) => { this.ehnicityOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.ehnicity items', error); },
    });
    this.clinicalEntityControllerApi.getCivilStatus().subscribe({
      next: (value) => { this.civilStatusOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.civilStatus items', error); },
    });
    this.clinicalEntityControllerApi.getBloodGroup().subscribe({
      next: (value) => { this.bloodGroupOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.bloodGroup items', error); },
    });
    this.clinicalEntityControllerApi.getOccupation().subscribe({
      next: (value) => { this.occupationOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('clinicalEntityController.occupation items', error); },
    });
    this.patientControllerApi.getAllPatientSpecificLabels().subscribe({
      next: (value) => { this.allPatientSpecificLabelsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.allPatientSpecificLabels items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('specificStatus', this.allPatientSpecificLabelsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected cancelAppointment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currentAppointment.appointmentDate:widget_type_unproven: appointmentController.cancelAppointment
    // business logic not yet extracted for cancelAppointment — see eir::uir's module docs
    console.warn("cancelAppointment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToSearchAppointmentsListFromViewAppointments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currentAppointment.appointmentDate:widget_type_unproven: appointmentController.navigateToSearchAppointmentsListFromViewAppointments
    // business logic not yet extracted for navigateToSearchAppointmentsListFromViewAppointments — see eir::uir's module docs
    console.warn("navigateToSearchAppointmentsListFromViewAppointments: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /view-appointment; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/inward/inward_appointment_edit.xhtml)
    this.submitting.set(false);
  }

  protected updateChangesReservation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currentAppointment.appointmentDate:widget_type_unproven: appointmentController.updateChangesReservation
    // business logic not yet extracted for updateChangesReservation — see eir::uir's module docs
    console.warn("updateChangesReservation: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_area = signal<readonly Record<string, string>[]>([]);
  protected readonly label_area = signal<string>('');

  protected suggest_area(text: string): void {
    this.label_area.set(text);
    this.form.get('area')?.setValue('');
    if (text.length < 1) {
      this.suggestions_area.set([]);
      return;
    }
    this.areaControllerApi.getCompleteArea({ query: text }).subscribe({
      next: (list) => this.suggestions_area.set(list ?? []),
      error: (error: unknown) => console.error('completeArea', error),
    });
  }

  protected pick_area(suggestion: Record<string, string>): void {
    this.label_area.set(suggestion['label']);
    this.form.get('area')?.setValue(suggestion['value']);
    this.suggestions_area.set([]);
  }

  protected blur_area(): void {
    this.suggestions_area.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('area')?.value === '') {
      this.label_area.set('');
    }
  }
}
