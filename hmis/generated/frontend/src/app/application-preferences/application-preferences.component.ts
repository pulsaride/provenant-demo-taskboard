import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { EnumControllerApi } from '../api/enum-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';
import { RestAuthenticationType, SessionControllerCurrentPreferenceView } from '../api/models';

@Component({
  selector: 'app-application-preferences',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveUserPreferences()">
      <div class="ui-panel">
        <div class="ui-panel-titlebar">
          <span class="ui-panel-title">
            Application Preferences
            <button type="submit" [disabled]="submitting()">Save</button>
          </span>
        </div>
        <div class="ui-panel-content">
          <!-- TODO(ui_text): static_text_not_carried:inside_component -->
          <label>Website Has a Frontend</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="hasAwebsiteAsFrontEnd" type="checkbox" formControlName="hasAwebsiteAsFrontEnd" />
          <label>Template Name</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="themeName" type="text" formControlName="themeName" />
          <label>Logo URL</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="logoUrl" type="text" formControlName="logoUrl" />
          <label>Logging Header</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="loggingHeader" type="text" formControlName="loggingHeader" />
          <label>Logging Text</label>
          <!-- TODO(widget): p:textEditor bound to loggingText not emitted: widget_not_proven -->
          <!-- TODO(ui_text): static_text_not_carried:inside_component -->
          <label>SMS URL</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="smsUrl" type="text" formControlName="smsUrl" class="w-100" />
          <label>Authentication</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <select id="smsAuthenticationType" formControlName="smsAuthenticationType">
            <!-- TODO(options): not emitted: enum_options_not_proven:label_default_unread -->
          </select>
          <!-- TODO(widget-attributes): attributes bound to smsAuthenticationType not reproduced: class -->
          <label>SMS Username Parameter Name</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="smsUsernameParameterName" type="text" formControlName="smsUsernameParameterName" />
          <label>SMS Username</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="smsUsername" type="text" formControlName="smsUsername" />
          <label>SMS Password Parameter Name</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="smsPasswordParameterName" type="text" formControlName="smsPasswordParameterName" />
          <label>SMS Password</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="smsPassword" type="text" formControlName="smsPassword" />
          <label>SMS User Alias Parameter Name</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="smsUserAliasParameterName" type="text" formControlName="smsUserAliasParameterName" />
          <label>SMS User Alias</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="smsUserAlias" type="text" formControlName="smsUserAlias" />
          <label>Phone Number Parameter Name</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="smsPhoneNumberParameterName" type="text" formControlName="smsPhoneNumberParameterName" />
          <label>Message Parameter Name</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="smsMessageParameterName" type="text" formControlName="smsMessageParameterName" />
          <!-- TODO(ui_text): static_text_not_carried:inside_component -->
          <label>Need Phone number for patient registration</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="needPhoneNumberForPatientRegistration" type="checkbox" formControlName="needPhoneNumberForPatientRegistration" />
      @if (form.get('needPhoneNumberForPatientRegistration')?.value) {<label for="needPhoneNumberForPatientRegistration">Yes</label>} @else {<label for="needPhoneNumberForPatientRegistration">No</label>}
          <label>Need NIC / Passport for patient registration</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="needNicForPatientRegistration" type="checkbox" formControlName="needNicForPatientRegistration" />
      @if (form.get('needNicForPatientRegistration')?.value) {<label for="needNicForPatientRegistration">Yes</label>} @else {<label for="needNicForPatientRegistration">No</label>}
          <label>Need area for patient registration</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="needAreaForPatientRegistration" type="checkbox" formControlName="needAreaForPatientRegistration" />
      @if (form.get('needAreaForPatientRegistration')?.value) {<label for="needAreaForPatientRegistration">Yes</label>} @else {<label for="needAreaForPatientRegistration">No</label>}
          <label>Regex pattern for Patient Name</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="nameRegex" type="text" formControlName="nameRegex" class="form-control" />
          <label>Regex pattern for Patient Mobile</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="mobileRegex" type="text" formControlName="mobileRegex" class="form-control" />
          <label>Regex pattern for Patient Email</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="emailRegex" type="text" formControlName="emailRegex" class="form-control" />
          <label>Regex pattern for Patient NIC / Passport</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="nicRegex" type="text" formControlName="nicRegex" class="form-control" />
          <label class="form-label w-100">Change the case of the patient name  </label>
          <!-- TODO(ui_text): label_not_extracted -->
          <select id="changeTextCasesPatientName" formControlName="changeTextCasesPatientName">
            <!-- TODO(options): not emitted: item_attributes_unsupported -->
            <!-- TODO(options): not emitted: item_attributes_unsupported -->
            <!-- TODO(options): not emitted: item_attributes_unsupported -->
            <!-- TODO(options): not emitted: item_attributes_unsupported -->
          </select>
          <!-- TODO(widget-attributes): attributes bound to changeTextCasesPatientName not reproduced: class -->
          <!-- TODO(ui_text): static_text_not_carried:inside_component -->
          <label>Template for SMS on OPD Bill Settling</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <textarea id="smsTemplateForOpdBillSetting" formControlName="smsTemplateForOpdBillSetting"></textarea>
          <label>OPD Billing Can Be Done After Shift Start</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="opdBillingAftershiftStart" type="checkbox" formControlName="opdBillingAftershiftStart" (change)="ajax_opdBillingAftershiftStart_valueChange()" />
      @if (form.get('opdBillingAftershiftStart')?.value) {<label for="opdBillingAftershiftStart">Yes</label>} @else {<label for="opdBillingAftershiftStart">No</label>}
          <!-- TODO(ui_text): static_text_not_carried:inside_component -->
          <!-- TODO(ui_text): static_text_not_carried:inside_component -->
          <label>Admission Statement in English </label>
          <!-- TODO(ui_text): label_not_extracted -->
          <textarea id="inwardAddmissionStatemenetEnglish" formControlName="inwardAddmissionStatemenetEnglish" class="w-100"></textarea>
          <label>Admission Statement in Sinhala </label>
          <!-- TODO(ui_text): label_not_extracted -->
          <textarea id="inwardAddmissionStatemenetSinhala" formControlName="inwardAddmissionStatemenetSinhala" class="w-100"></textarea>
          <!-- TODO(ui_text): static_text_not_carried:inside_component -->
          <label>Long Date Format</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="longDateFormat" type="text" formControlName="longDateFormat" class="form-control" />
          <label>Short Date Format</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="shortDateFormat" type="text" formControlName="shortDateFormat" class="form-control" />
          <label>Long Date and Time Format</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="longDateTimeFormat" type="text" formControlName="longDateTimeFormat" class="form-control" />
          <label>Short Date and Time Format</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="shortDateTimeFormat" type="text" formControlName="shortDateTimeFormat" class="form-control" />
          <label>Long Time Format</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="longTimeFormat" type="text" formControlName="longTimeFormat" class="form-control" />
          <label>Short Time Format</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="shortTimeFormat" type="text" formControlName="shortTimeFormat" class="form-control" />
          <label>Family Membership</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="familyMembership" type="checkbox" formControlName="familyMembership" />
      @if (form.get('familyMembership')?.value) {<label for="familyMembership">Yes</label>} @else {<label for="familyMembership">No</label>}
          <label>Membership Expires</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="membershipExpires" type="checkbox" formControlName="membershipExpires" />
      @if (form.get('membershipExpires')?.value) {<label for="membershipExpires">Yes</label>} @else {<label for="membershipExpires">No</label>}
          <label>Institution</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <select id="applicationInstitution" formControlName="applicationInstitution">
            <option [ngValue]="null">Select Institution</option>
            @for (item of applicationInstitutionsOptions(); track $index) {
              <option [ngValue]="item.value">{{ item.label }}</option>
            }
          </select>
          <!-- TODO(widget-attributes): attributes bound to applicationInstitution not reproduced: class -->
          <label>Logo Name</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="logoName" type="text" formControlName="logoName" class="form-control" />
          <label>Discount Scheme Validation</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="checkPaymentSchemeValidation" type="checkbox" formControlName="checkPaymentSchemeValidation" />
          <label>Length of OTP Indexes</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="lengthOfOTPIndexes" type="text" formControlName="lengthOfOTPIndexes" class="form-control" />
        </div>
      </div>
    </form>
  `,
})
export class ApplicationPreferencesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly applicationInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    hasAwebsiteAsFrontEnd: [false],
    themeName: [''],
    logoUrl: [''],
    loggingHeader: [''],
    smsUrl: [''],
    smsAuthenticationType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    smsUsernameParameterName: [''],
    smsUsername: [''],
    smsPasswordParameterName: [''],
    smsPassword: [''],
    smsUserAliasParameterName: [''],
    smsUserAlias: [''],
    smsPhoneNumberParameterName: [''],
    smsMessageParameterName: [''],
    needPhoneNumberForPatientRegistration: [false],
    needNicForPatientRegistration: [false],
    needAreaForPatientRegistration: [false],
    nameRegex: [''],
    mobileRegex: [''],
    emailRegex: [''],
    nicRegex: [''],
    changeTextCasesPatientName: [''],
    smsTemplateForOpdBillSetting: [''],
    opdBillingAftershiftStart: [false],
    inwardAddmissionStatemenetEnglish: [''],
    inwardAddmissionStatemenetSinhala: [''],
    longDateFormat: [''],
    shortDateFormat: [''],
    longDateTimeFormat: [''],
    shortDateTimeFormat: [''],
    longTimeFormat: [''],
    shortTimeFormat: [''],
    familyMembership: [false],
    membershipExpires: [false],
    applicationInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    logoName: [''],
    checkPaymentSchemeValidation: [false],
    lengthOfOTPIndexes: [''],
  });


  protected enumController: { restAuthenticationTypes: RestAuthenticationType[]; applicationInstitutions: Record<string, string>[] } = { restAuthenticationTypes: [], applicationInstitutions: [] };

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
      next: (value) => { this.sessionController.currentPreference = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } },
      error: (error: unknown) => { console.error('sessionController.currentPreference', error); },
    });
    this.enumControllerApi.getRestAuthenticationTypes().subscribe({
      next: (value) => { this.enumController.restAuthenticationTypes = value;  },
      error: (error: unknown) => { console.error('enumController.restAuthenticationTypes', error); },
    });
    this.enumControllerApi.getApplicationInstitutions().subscribe({
      next: (value) => { this.enumController.applicationInstitutions = value;  },
      error: (error: unknown) => { console.error('enumController.applicationInstitutions', error); },
    });
    this.enumControllerApi.getApplicationInstitutions().subscribe({
      next: (value) => { this.applicationInstitutionsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.applicationInstitutions items', error); },
    });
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

  protected ajax_opdBillingAftershiftStart_valueChange(): void {
    if (this.form.controls['opdBillingAftershiftStart'].invalid) {
      this.form.controls['opdBillingAftershiftStart'].markAsTouched();
      return;
    }
  }
}
