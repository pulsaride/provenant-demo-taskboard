import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { EnumControllerApi } from '../api/enum-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerCurrentPreferenceView } from '../api/models';

@Component({
  selector: 'app-preferences',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <button type="button" (click)="saveUserPreferences()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="removeInstitutionUserPreferences()" [disabled]="submitting()">Remove Institution Preferences</button>
      <button type="button" (click)="removeDepartmentUserPreferences()" [disabled]="submitting()">Remove Department Preferences</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="hasAwebsiteAsFrontEnd" type="checkbox" formControlName="hasAwebsiteAsFrontEnd" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="themeName" type="text" formControlName="themeName" />
      <!-- TODO(widget): call bound to applicationController.setHasAwebsiteAsFrontEnd not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="pharmacyBillHeader" formControlName="pharmacyBillHeader"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="pharmacyBillFooter" formControlName="pharmacyBillFooter"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="pharmacyBillPaperType" formControlName="pharmacyBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="grnBillDetailed" type="checkbox" formControlName="grnBillDetailed" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="depNumGenFromToDepartment" type="checkbox" formControlName="depNumGenFromToDepartment" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="tranferNetTotalbyRetailRate" type="checkbox" formControlName="tranferNetTotalbyRetailRate" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmayPurchaseWithLastRate" type="checkbox" formControlName="pharmayPurchaseWithLastRate" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyBillWithOutItem" type="checkbox" formControlName="pharmacyBillWithOutItem" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institutionSpecificItems" type="checkbox" formControlName="institutionSpecificItems" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institutionRestrictedBilling" type="checkbox" formControlName="institutionRestrictedBilling" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="opdSettleWithoutReferralDetails" type="checkbox" formControlName="opdSettleWithoutReferralDetails" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="opdBillPaperType" formControlName="opdBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="partialPaymentOfOpdBillsAllowed" type="checkbox" formControlName="partialPaymentOfOpdBillsAllowed" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="partialPaymentOfOpdPreBillsAllowed" type="checkbox" formControlName="partialPaymentOfOpdPreBillsAllowed" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allowtoChangePaymentMethodDuringPayment" type="checkbox" formControlName="allowtoChangePaymentMethodDuringPayment" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="opdSettleWithoutCashTendered" type="checkbox" formControlName="opdSettleWithoutCashTendered" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fiveFivePaperWithHeadings" type="checkbox" formControlName="fiveFivePaperWithHeadings" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="opdSettleWithoutPatientPhoneNumber" type="checkbox" formControlName="opdSettleWithoutPatientPhoneNumber" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="printBarcodeInOpdBill" type="checkbox" formControlName="printBarcodeInOpdBill" />
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="inwardDepositBillTemplate" formControlName="inwardDepositBillTemplate"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="inwardDepositCancelBillTemplate" formControlName="inwardDepositCancelBillTemplate"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paymentMethodAllowedInInwardMatrix" type="checkbox" formControlName="paymentMethodAllowedInInwardMatrix" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardAddServiceBillTimeCheck" type="checkbox" formControlName="inwardAddServiceBillTimeCheck" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bhtNumberWithYear" type="checkbox" formControlName="bhtNumberWithYear" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardMoChargeCalculateInitialTime" type="checkbox" formControlName="inwardMoChargeCalculateInitialTime" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardChangeAdmissionFee" type="checkbox" formControlName="inwardChangeAdmissionFee" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="channelBillPaperType" formControlName="channelBillPaperType">
        <option [ngValue]="null">Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="channelBillDouble" type="checkbox" formControlName="channelBillDouble" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="channelWithOutReferenceNumber" type="checkbox" formControlName="channelWithOutReferenceNumber" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="showOnlyMarkedDoctors" type="checkbox" formControlName="showOnlyMarkedDoctors" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="channelSettleWithoutPatientPhoneNumber" type="checkbox" formControlName="channelSettleWithoutPatientPhoneNumber" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="channelDoctorArivalMsgSend" type="checkbox" formControlName="channelDoctorArivalMsgSend" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="channellingPaymentMethod" formControlName="channellingPaymentMethod">
        @for (item of paymentMethodsForChannelOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sentEmailWithInvestigationReportApproval" type="checkbox" formControlName="sentEmailWithInvestigationReportApproval" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sentSmsWithInvestigationRequestApproval" type="checkbox" formControlName="sentSmsWithInvestigationRequestApproval" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sentDailySmsSummeryForReferringDoctors" type="checkbox" formControlName="sentDailySmsSummeryForReferringDoctors" />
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="familyMembership" type="checkbox" formControlName="familyMembership" />
      @if (form.get('familyMembership')?.value) {<label for="familyMembership">Yes</label>} @else {<label for="familyMembership">No</label>}
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="membershipExpires" type="checkbox" formControlName="membershipExpires" />
      @if (form.get('membershipExpires')?.value) {<label for="membershipExpires">Yes</label>} @else {<label for="membershipExpires">No</label>}
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="applicationInstitution" formControlName="applicationInstitution">
        <option [ngValue]="null">Select Institution</option>
        @for (item of applicationInstitutionsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="logoName" type="text" formControlName="logoName" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyBillPrabodha" type="checkbox" formControlName="pharmacyBillPrabodha" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="checkPaymentSchemeValidation" type="checkbox" formControlName="checkPaymentSchemeValidation" />
    </form>
  `,
})
export class PreferencesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentMethodsForChannelOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly applicationInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    hasAwebsiteAsFrontEnd: [false],
    themeName: [''],
    pharmacyBillHeader: [''],
    pharmacyBillFooter: [''],
    pharmacyBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    grnBillDetailed: [false],
    depNumGenFromToDepartment: [false],
    tranferNetTotalbyRetailRate: [false],
    pharmayPurchaseWithLastRate: [false],
    pharmacyBillWithOutItem: [false],
    institutionSpecificItems: [false],
    institutionRestrictedBilling: [false],
    opdSettleWithoutReferralDetails: [false],
    opdBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    partialPaymentOfOpdBillsAllowed: [false],
    partialPaymentOfOpdPreBillsAllowed: [false],
    allowtoChangePaymentMethodDuringPayment: [false],
    opdSettleWithoutCashTendered: [false],
    fiveFivePaperWithHeadings: [false],
    opdSettleWithoutPatientPhoneNumber: [false],
    printBarcodeInOpdBill: [null as boolean | null],
    inwardDepositBillTemplate: [''],
    inwardDepositCancelBillTemplate: [''],
    paymentMethodAllowedInInwardMatrix: [{ value: false, disabled: true }],
    inwardAddServiceBillTimeCheck: [false],
    bhtNumberWithYear: [false],
    inwardMoChargeCalculateInitialTime: [false],
    inwardChangeAdmissionFee: [false],
    channelBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    channelBillDouble: [false],
    channelWithOutReferenceNumber: [false],
    showOnlyMarkedDoctors: [false],
    channelSettleWithoutPatientPhoneNumber: [false],
    channelDoctorArivalMsgSend: [false],
    channellingPaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sentEmailWithInvestigationReportApproval: [null as boolean | null],
    sentSmsWithInvestigationRequestApproval: [null as boolean | null],
    sentDailySmsSummeryForReferringDoctors: [null as boolean | null],
    microBiologyFont: [''],
    needPhoneNumberForPatientRegistration: [false],
    needNicForPatientRegistration: [false],
    needAreaForPatientRegistration: [false],
    familyMembership: [false],
    membershipExpires: [false],
    applicationInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    logoName: [''],
    pharmacyBillPrabodha: [false],
    checkPaymentSchemeValidation: [false],
  });


  protected enumController: { applicationInstitutions: Record<string, string>[] } = { applicationInstitutions: [] };

  protected sessionController: { currentPreference: SessionControllerCurrentPreferenceView | null } = { currentPreference: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.sessionControllerApi.getCurrentPreference().subscribe({
      next: (value) => { this.sessionController.currentPreference = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('sessionController.currentPreference', error); },
    });
    this.enumControllerApi.getApplicationInstitutions().subscribe({
      next: (value) => { this.enumController.applicationInstitutions = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.applicationInstitutions', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannel$2().subscribe({
      next: (value) => { this.paymentMethodsForChannelOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannel~2 items', error); },
    });
    this.enumControllerApi.getApplicationInstitutions().subscribe({
      next: (value) => { this.applicationInstitutionsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.applicationInstitutions items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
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
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveUserPreferences', error);
        this.submitting.set(false);
      },
    });
  }

  protected removeInstitutionUserPreferences(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: gate_not_proven: sessionController.removeInstitutionUserPreferences
    // business logic not yet extracted for removeInstitutionUserPreferences — see eir::uir's module docs
    console.warn("removeInstitutionUserPreferences: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected removeDepartmentUserPreferences(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: gate_not_proven: sessionController.removeDepartmentUserPreferences
    // business logic not yet extracted for removeDepartmentUserPreferences — see eir::uir's module docs
    console.warn("removeDepartmentUserPreferences: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
