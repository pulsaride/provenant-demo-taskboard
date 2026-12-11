import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConversationContext } from '../api/conversation';
import { EnumControllerApi } from '../api/enum-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerCurrentPreferenceView, SessionControllerFillCurrentPreferencesRequest, SessionControllerGenerateOpdBillTemplateRequest } from '../api/models';

@Component({
  selector: 'app-admin-mange-department-preferences',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All</option>
        @for (item of loggableDepartmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, placeholder -->
      <button type="button" (click)="saveUserPreferences()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="fillCurrentPreferences()" [disabled]="submitting()">List preferences</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="pharmacyWholesaleBillTemplate" formControlName="pharmacyWholesaleBillTemplate"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="pharmacyBillPaperType" formControlName="pharmacyBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): p:selectBooleanButton bound to partialPaymentOfPharmacyBillsAllowed not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to grnBillDetailed not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to depNumGenFromToDepartment not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to tranferNetTotalbyRetailRate not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to pharmayPurchaseWithLastRate not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to pharmacyBillWithOutItem not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to opdSettleWithoutPatientPhoneNumber not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to opdSettleWithoutReferralDetails not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to canSettleOpdBillWithInvestigationsWithoutReferringDoctor not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to opdSettleWithoutPatientArea not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to opdSettleWithoutCashTendered not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="opdItemListingStrategy" formControlName="opdItemListingStrategy">
        @for (item of itemListingStrategysOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to opdItemListingStrategy not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="ccItemListingStrategy" formControlName="ccItemListingStrategy">
        @for (item of ccItemListingStrategysOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to ccItemListingStrategy not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="opdBillPaperType" formControlName="opdBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        <!-- TODO(options): not emitted: enum_options_not_proven:item_value_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to opdBillPaperType not reproduced: class -->
      <!-- TODO(widget): p:selectBooleanButton bound to partialPaymentOfOpdBillsAllowed not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to partialPaymentOfOpdPreBillsAllowed not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to fiveFivePaperWithHeadings not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to printBarcodeInOpdBill not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="numberOfOPDBillCopies" type="text" formControlName="numberOfOPDBillCopies" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="numberOfCCBillCopies" type="text" formControlName="numberOfCCBillCopies" />
      <!-- TODO(widget): p:selectBooleanButton bound to genarateOpdTokenNumbersToCounterWise not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="inwardServiceBillPaperType" formControlName="inwardServiceBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        <!-- TODO(options): not emitted: enum_options_not_proven:item_value_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to inwardServiceBillPaperType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="inwardDepositPaymentBillPaper" formControlName="inwardDepositPaymentBillPaper">
        <option [ngValue]="null">Please Select Paper Type</option>
        <!-- TODO(options): not emitted: enum_options_not_proven:item_value_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to inwardDepositPaymentBillPaper not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="inwardItemListingStrategy" formControlName="inwardItemListingStrategy">
        @for (item of inwardItemListingStrategysOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to inwardItemListingStrategy not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="inpatientFinalBillPrintHeader" formControlName="inpatientFinalBillPrintHeader" class="w-100" rows="20"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="inwardDepositBillTemplate" formControlName="inwardDepositBillTemplate" class="w-100" rows="20"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="inwardDepositCancelBillTemplate" formControlName="inwardDepositCancelBillTemplate" class="w-100" rows="20"></textarea>
      <!-- TODO(widget): p:selectBooleanButton bound to paymentMethodAllowedInInwardMatrix not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to inwardAddServiceBillTimeCheck not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to bhtNumberWithYear not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to bhtNumberWithOutAdmissionType not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to inwardMoChargeCalculateInitialTime not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to inwardChangeAdmissionFee not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): call bound to sessionController.acceptOnlineBookingForAllSessions not emitted: endpoint_needs_form_body -->
      <!-- TODO(widget): call bound to sessionController.acceptOnlineBookingForAllSessions not emitted: endpoint_needs_form_body -->
      <!-- TODO(widget): p:selectBooleanButton bound to sendSmsOnChannelBooking not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to sendSmsOnChannelBookingCancellation not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to sendSmsOnChannelDoctorArrival not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to sendSmsOnChannelBookingCompletion not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to sendSmsOnChannelBookingNoShow not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to sendSmsOnChannelBookingDocterPayment not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="smsTemplateForChannelBooking" formControlName="smsTemplateForChannelBooking" class="w-100"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="smsTemplateForChannelBookingCancellation" formControlName="smsTemplateForChannelBookingCancellation" class="w-100"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="smsTemplateForChannelDoctorArrival" formControlName="smsTemplateForChannelDoctorArrival" class="w-100"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="smsTemplateForChannelBookingCompletion" formControlName="smsTemplateForChannelBookingCompletion" class="w-100"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="smsTemplateForChannelBookingNoShow" formControlName="smsTemplateForChannelBookingNoShow" class="w-100"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="smsTemplateForChannelBookingDoctorPayment" formControlName="smsTemplateForChannelBookingDoctorPayment" class="w-100"></textarea>
      <!-- TODO(widget): p:selectBooleanButton bound to showBarCodeInChannelBookingBill not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="channelBillPaperType" formControlName="channelBillPaperType">
        <option [ngValue]="null">Paper Type</option>
        @for (item of paperTypesOptions2(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="channelingBillHeaderTemplate" formControlName="channelingBillHeaderTemplate" class="w-100"></textarea>
      <!-- TODO(widget): p:selectBooleanButton bound to channelBillDouble not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to channelWithOutReferenceNumber not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to showOnlyMarkedDoctors not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to channelSettleWithoutPatientPhoneNumber not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="channellingPaymentMethod" formControlName="channellingPaymentMethod">
        @for (item of paymentMethodsForChannelOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="numberOfChannellingBillCopies" type="text" formControlName="numberOfChannellingBillCopies" />
      <!-- TODO(widget): p:selectBooleanButton bound to sentEmailWithInvestigationReportApproval not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to sentSmsWithInvestigationRequestApproval not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to sentDailySmsSummeryForReferringDoctors not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="microBiologyFont" type="text" formControlName="microBiologyFont" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="needPhoneNumberForPatientRegistration" type="checkbox" formControlName="needPhoneNumberForPatientRegistration" />
      @if (form.get('needPhoneNumberForPatientRegistration')?.value) {<label for="needPhoneNumberForPatientRegistration">Yes</label>} @else {<label for="needPhoneNumberForPatientRegistration">No</label>}
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="needNicForPatientRegistration" type="checkbox" formControlName="needNicForPatientRegistration" />
      @if (form.get('needNicForPatientRegistration')?.value) {<label for="needNicForPatientRegistration">Yes</label>} @else {<label for="needNicForPatientRegistration">No</label>}
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="needAreaForPatientRegistration" type="checkbox" formControlName="needAreaForPatientRegistration" />
      @if (form.get('needAreaForPatientRegistration')?.value) {<label for="needAreaForPatientRegistration">Yes</label>} @else {<label for="needAreaForPatientRegistration">No</label>}
      <button type="button" (click)="generateOpdBillTemplate()" [disabled]="submitting()">Generate Default</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="opdBillTemplate" formControlName="opdBillTemplate" class="form-control w-100"></textarea>
      <!-- TODO(widget): p:selectBooleanButton bound to familyMembership not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to membershipExpires not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="applicationInstitution" formControlName="applicationInstitution">
        <option [ngValue]="null">Select Institution</option>
        <!-- TODO(options): not emitted: enum_options_not_proven:item_value_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to applicationInstitution not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="logoName" type="text" formControlName="logoName" class="w-100" placeholder="Eg- /abc.jpg" />
      <!-- TODO(widget): p:selectBooleanButton bound to pharmacyBillPrabodha not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to checkPaymentSchemeValidation not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to showBillWiseDetails not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-danger event=action update=msg) bound to sessionController.acceptOnlineBookingForAllSessions: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class AdminMangeDepartmentPreferencesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly loggableDepartmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly itemListingStrategysOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly ccItemListingStrategysOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly inwardItemListingStrategysOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paperTypesOptions2 = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentMethodsForChannelOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    pharmacyWholesaleBillTemplate: [''],
    pharmacyBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    opdItemListingStrategy: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    ccItemListingStrategy: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    opdBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    numberOfOPDBillCopies: [0],
    numberOfCCBillCopies: [0],
    inwardServiceBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    inwardDepositPaymentBillPaper: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    inwardItemListingStrategy: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    inpatientFinalBillPrintHeader: [''],
    inwardDepositBillTemplate: [''],
    inwardDepositCancelBillTemplate: [''],
    smsTemplateForChannelBooking: [''],
    smsTemplateForChannelBookingCancellation: [''],
    smsTemplateForChannelDoctorArrival: [''],
    smsTemplateForChannelBookingCompletion: [''],
    smsTemplateForChannelBookingNoShow: [''],
    smsTemplateForChannelBookingDoctorPayment: [''],
    channelBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    channelingBillHeaderTemplate: [''],
    channellingPaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    numberOfChannellingBillCopies: [0],
    microBiologyFont: [''],
    needPhoneNumberForPatientRegistration: [false],
    needNicForPatientRegistration: [false],
    needAreaForPatientRegistration: [false],
    opdBillTemplate: [''],
    applicationInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    logoName: [''],
  });


  protected enumController: { itemListingStrategys: Record<string, string>[]; ccItemListingStrategys: Record<string, string>[]; inwardItemListingStrategys: Record<string, string>[]; applicationInstitutions: Record<string, string>[] } = { itemListingStrategys: [], ccItemListingStrategys: [], inwardItemListingStrategys: [], applicationInstitutions: [] };

  protected sessionController: { loggableDepartments: Record<string, string>[]; currentPreference: SessionControllerCurrentPreferenceView | null } = { loggableDepartments: [], currentPreference: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.sessionControllerApi.getLoggableDepartments().subscribe({
      next: (value) => { this.sessionController.loggableDepartments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('sessionController.loggableDepartments', error); },
    });
    this.sessionControllerApi.getCurrentPreference().subscribe({
      next: (value) => { this.sessionController.currentPreference = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('sessionController.currentPreference', error); },
    });
    this.enumControllerApi.getItemListingStrategys().subscribe({
      next: (value) => { this.enumController.itemListingStrategys = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.itemListingStrategys', error); },
    });
    this.enumControllerApi.getCcItemListingStrategys().subscribe({
      next: (value) => { this.enumController.ccItemListingStrategys = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.ccItemListingStrategys', error); },
    });
    this.enumControllerApi.getInwardItemListingStrategys().subscribe({
      next: (value) => { this.enumController.inwardItemListingStrategys = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.inwardItemListingStrategys', error); },
    });
    this.enumControllerApi.getApplicationInstitutions().subscribe({
      next: (value) => { this.enumController.applicationInstitutions = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.applicationInstitutions', error); },
    });
    this.sessionControllerApi.getLoggableDepartments().subscribe({
      next: (value) => { this.loggableDepartmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('sessionController.loggableDepartments items', error); },
    });
    this.enumControllerApi.getPaperTypes$1().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paperTypes~1 items', error); },
    });
    this.enumControllerApi.getItemListingStrategys().subscribe({
      next: (value) => { this.itemListingStrategysOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.itemListingStrategys items', error); },
    });
    this.enumControllerApi.getCcItemListingStrategys().subscribe({
      next: (value) => { this.ccItemListingStrategysOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.ccItemListingStrategys items', error); },
    });
    this.enumControllerApi.getInwardItemListingStrategys().subscribe({
      next: (value) => { this.inwardItemListingStrategysOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.inwardItemListingStrategys items', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions2.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannel$1().subscribe({
      next: (value) => { this.paymentMethodsForChannelOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannel~1 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('opdItemListingStrategy', this.itemListingStrategysOptions(), (item) => item.value);
    this.defaultFirstOption('ccItemListingStrategy', this.ccItemListingStrategysOptions(), (item) => item.value);
    this.defaultFirstOption('inwardItemListingStrategy', this.inwardItemListingStrategysOptions(), (item) => item.value);
    this.defaultFirstOption('channellingPaymentMethod', this.paymentMethodsForChannelOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected saveUserPreferences(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.sessionControllerApi.saveUserPreferences().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('saveUserPreferences', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillCurrentPreferences(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: sessionController.fillCurrentPreferences
    // business logic not yet extracted for fillCurrentPreferences — see eir::uir's module docs
    console.warn("fillCurrentPreferences: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected generateOpdBillTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: sessionController.generateOpdBillTemplate
    // business logic not yet extracted for generateOpdBillTemplate — see eir::uir's module docs
    console.warn("generateOpdBillTemplate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
