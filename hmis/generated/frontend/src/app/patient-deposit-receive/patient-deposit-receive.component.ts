import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { AreaControllerApi } from '../api/area-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { OpdBillControllerApi } from '../api/opd-bill-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientDepositControllerApi } from '../api/patient-deposit-controller.api';

@Component({
  selector: 'app-patient-deposit-receive',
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
      <button type="button" (click)="settlePatientDeposit()" [disabled]="submitting()">Receive Patient Deposit</button>
      <button type="button" (click)="navigateToAddNewPatientDeposit()" [disabled]="submitting()">Clear for New Deposit</button>
      <!-- TODO(widget): p:selectBooleanButton bound to patientDetailsEditable not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): call bound to patientController.saveSelected not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="quickSearchPhoneNumber" type="text" formControlName="quickSearchPhoneNumber" class="form-control-sm mx-1" placeholder="Phone Number" />
      <!-- TODO(widget-attributes): attributes bound to quickSearchPhoneNumber not reproduced: autocomplete, onfocus -->
      <button type="button" (click)="getPatientDepositOnPatientDepositAdding()" [disabled]="submitting()">getPatientDepositOnPatientDepositAdding</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): call bound to patientController.quickSearchNewPatient not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to patientController.quickSearchPatientList not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="title" formControlName="title">
        <option [ngValue]="null">Select Title</option>
        @for (item of titleOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to title not reproduced: class, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="form-control" placeholder="Enter the Name of the patient" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete, child:c:if, validation_message:requiredMessage, validation_message:validatorMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sex" formControlName="sex">
        <option [ngValue]="null">Select Gender</option>
        @for (item of sexOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to sex not reproduced: class, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ageYearsComponent" type="text" formControlName="ageYearsComponent" class="form-control" placeholder="Years" />
      <!-- TODO(widget-attributes): attributes bound to ageYearsComponent not reproduced: autocomplete, onfocus -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ageMonthsComponent" type="text" formControlName="ageMonthsComponent" class="form-control" placeholder="Months" />
      <!-- TODO(widget-attributes): attributes bound to ageMonthsComponent not reproduced: autocomplete, onfocus -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ageDaysComponent" type="text" formControlName="ageDaysComponent" class="form-control" placeholder="Days" />
      <!-- TODO(widget-attributes): attributes bound to ageDaysComponent not reproduced: autocomplete, onfocus -->
      <!-- TODO(widget): p:datePicker bound to dob not emitted: widget_type_unproven (inputStyleClass, monthNavigator, placeholder, yearNavigator) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="mobileNumberStringTransient" type="text" formControlName="mobileNumberStringTransient" class="form-control" placeholder="Mobile Number" />
      <!-- TODO(widget-attributes): attributes bound to mobileNumberStringTransient not reproduced: autocomplete, child:c:if, validation_message:requiredMessage, validation_message:validatorMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phoneNumberStringTransient" type="text" formControlName="phoneNumberStringTransient" class="form-control" placeholder="Phone Number" />
      <!-- TODO(widget-attributes): attributes bound to phoneNumberStringTransient not reproduced: autocomplete, child:c:if, validation_message:requiredMessage, validation_message:validatorMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" class="form-control" placeholder="Enter Email here" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete, child:c:if, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="nic" type="text" formControlName="nic" class="form-control" placeholder="National ID Number" />
      <!-- TODO(widget-attributes): attributes bound to nic not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="address" type="text" formControlName="address" class="form-control" placeholder="Address" />
      <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="foreigner" type="checkbox" formControlName="foreigner" />
      @if (form.get('foreigner')?.value) {<label for="foreigner">Patient is Forigner</label>} @else {<label for="foreigner">Patient is Local</label>}
      <!-- TODO(widget-attributes): attributes bound to foreigner not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="area" type="text" autocomplete="off" placeholder="Search &amp; Select Area" [value]="label_area()" (input)="suggest_area($any($event.target).value)" (blur)="blur_area()" />
      <ul role="listbox" [hidden]="suggestions_area().length === 0">@for (suggestion of suggestions_area(); track suggestion['value']) {<li role="option" (mousedown)="pick_area(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to area not reproduced: class, inputStyleClass, validation_message:requiredMessage -->
      <label class="mx-3">Name </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to patientDepositController.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <label class="mx-3">Gender </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to patientDepositController.patient.person.sex not emitted: endpoint_not_available -->
      <label class="mx-3">Date of Birth </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to patientDepositController.patient.person.dob not emitted: endpoint_not_available -->
      <label class="mx-3">Age </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to patientDepositController.patient.person.ageAsString not emitted: endpoint_not_available -->
      <label class="mx-3">Mobile No. </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to patientDepositController.patient.person.mobile not emitted: endpoint_not_available -->
      <label class="mx-3">Phone No. </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to patientDepositController.patient.person.phone not emitted: endpoint_not_available -->
      <label class="mx-3">Email </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to patientDepositController.patient.person.email not emitted: endpoint_not_available -->
      <label class="mx-3">National ID No. </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to patientDepositController.patient.person.nic not emitted: endpoint_not_available -->
      <label class="mx-3">Address </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to patientDepositController.patient.person.address not emitted: endpoint_not_available -->
      <label class="mx-3">Area </label>
      <label class="mx-3"> : </label>
      <!-- TODO(widget): output bound to patientDepositController.patient.person.area.name not emitted: endpoint_not_available -->
      <label>Patient Deposit ID</label>
      <label>:</label>
      <span>{{ displayValues.id }}</span>
      <label>Patient Deposit Balance</label>
      <label>:</label>
      <span>{{ displayValues.balance }}</span>
      <label>Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" class="mx-1" />
      <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: onfocus -->
      <label>Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comments" type="text" formControlName="comments" class="w-100" placeholder="Enter a Comment" />
      <label>Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): output bound to patientDepositController.bill.deptId not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToAddNewPatientDeposit()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Profile</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <dialog id="dlg_patientDepositConfigDialog">
        <header>Patient Deposit Printer Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header"> Patient Deposit Receipt Paper Settings </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="patientDepositPosPaper" class="ms-2">POS/5.5 inch Paper Format</label>
                  <input id="patientDepositPosPaper" type="checkbox" formControlName="patientDepositPosPaper" />
                  <small class="form-text text-muted d-block">Standard 5.5 inch thermal receipt format (Default)</small>
                </div>
                <div class="mb-3">
                  <label for="patientDepositA4Paper" class="ms-2">A4 Paper Format</label>
                  <input id="patientDepositA4Paper" type="checkbox" formControlName="patientDepositA4Paper" />
                  <small class="form-text text-muted d-block">A4 size paper format for detailed receipts</small>
                </div>
                <div class="mb-3">
                  <label for="patientDepositCustomPaper" class="ms-2">Custom Paper Format</label>
                  <input id="patientDepositCustomPaper" type="checkbox" formControlName="patientDepositCustomPaper" />
                  <small class="form-text text-muted d-block">Custom format for special printing requirements</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="patientDepositConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <button type="button" (click)="savePatientDepositConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_patientDepositConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:ajax event= process=&#64;this update=viewPatient editPatient btnDone edit) bound to patientController.patientDetailsEditable: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton alt=Save Patient Details class=ui-button-success event=action update=:#&#123;p:resolveFirstComponentWithId(&#39;ptImp&#39;,view).clientId&#125; ) bound to patientController.saveSelected: ajax_attribute_unsupported:alt -->
      <!-- TODO(p:commandButton event=action process=btnAddNewPatient update=ptImp selectPatient editPatient viewPatient) bound to patientController.quickSearchNewPatient: ajax_process_target_unresolved:btnAddNewPatient -->
      <!-- TODO(p:commandButton event=action process=btnSelectPt tblPatients update=:#&#123;p:resolveFirstComponentWithId(&#39;ptImp&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;paymentDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;payment&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;details&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lateTr&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lateDp&#39;,view).clientId&#125;) bound to patientDepositController.getPatientDepositOnPatientDepositAddingMulti: ajax_process_target_unresolved:btnSelectPt -->
      <!-- TODO(p:ajax event=change process=cmbTitle update=cmbSex) bound to title: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to ageYearsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to ageMonthsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=dpDob) bound to ageDaysComponent: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=dateSelect process=&#64;this update=year month day) bound to patientDepositController.patient.person.dob: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=cmbPs update=gpPaymentDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;patientDepositConfigDialog&#39;).show();) bound to offset:43549: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=patientDepositConfigForm) bound to offset:47997: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;patientDepositConfigDialog&#39;).hide(); return false;) bound to offset:51984: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;patientDepositConfigDialog&#39;).hide(); return false;) bound to offset:51984: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PatientDepositReceiveComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly sexOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { id: number; balance: number } = { id: 0, balance: 0 };
  protected readonly form = this.fb.nonNullable.group({
    quickSearchPhoneNumber: [''],
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    ageYearsComponent: [0],
    ageMonthsComponent: [0],
    ageDaysComponent: [0],
    mobileNumberStringTransient: [''],
    phoneNumberStringTransient: [''],
    email: [''],
    nic: [''],
    address: [''],
    foreigner: [false],
    area: [''],
    netTotal: [0],
    comments: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    patientDepositPosPaper: [false],
    patientDepositA4Paper: [false],
    patientDepositCustomPaper: [false],
  });


  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  protected opdBillController: { title: Record<string, string>[]; sex: Record<string, string>[] } = { title: [], sex: [] };

  protected patientController: { patientDetailsEditable: boolean | null; quickSearchPhoneNumber: string | null } = { patientDetailsEditable: null, quickSearchPhoneNumber: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    private readonly areaControllerApi: AreaControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly opdBillControllerApi: OpdBillControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly patientDepositControllerApi: PatientDepositControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_return_type_not_string; action method saveSelected(path): argument binding unproven, no call emitted (source: src/main/webapp/patient_deposit/receive.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientControllerApi.getPatientDetailsEditable().subscribe({
      next: (value) => { this.patientController.patientDetailsEditable = value; /* TODO(read): scalar_control_not_proven: patientController.patientDetailsEditable */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.patientDetailsEditable', error); },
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
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.opdBillControllerApi.getTitle().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.title items', error); },
    });
    this.opdBillControllerApi.getSex().subscribe({
      next: (value) => { this.sexOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdBillController.sex items', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.paymentMethodsWithoutCreditOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsWithoutCreditOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected settlePatientDeposit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:patient.person.dob:widget_type_unproven: patientDepositController.settlePatientDeposit
    // business logic not yet extracted for settlePatientDeposit — see eir::uir's module docs
    console.warn("settlePatientDeposit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToAddNewPatientDeposit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/patient_deposit/receive.xhtml)
    // TODO(nav): outcome "/patient_deposit/receive?faces-redirect=true" -> /patient-deposit-receive; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/patient_deposit/receive.xhtml)
    this.patientDepositControllerApi.navigateToAddNewPatientDeposit().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAddNewPatientDeposit', error);
        this.submitting.set(false);
      },
    });
  }

  protected getPatientDepositOnPatientDepositAdding(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnSearchbyPhoneNo: patientDepositController.getPatientDepositOnPatientDepositAdding
    // business logic not yet extracted for getPatientDepositOnPatientDepositAdding — see eir::uir's module docs
    console.warn("getPatientDepositOnPatientDepositAdding: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchPatients().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/opd-patient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/patient_deposit/receive.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToOpdPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected savePatientDepositConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.savePatientDepositConfig
    // business logic not yet extracted for savePatientDepositConfig — see eir::uir's module docs
    console.warn("savePatientDepositConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_patientDepositConfigDialog(): void {
    (document.getElementById('dlg_patientDepositConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_patientDepositConfigDialog(): void {
    (document.getElementById('dlg_patientDepositConfigDialog') as HTMLDialogElement | null)?.close();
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
