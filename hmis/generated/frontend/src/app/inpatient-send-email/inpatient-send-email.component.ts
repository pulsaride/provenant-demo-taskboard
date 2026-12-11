import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { InpatientEmailComposeControllerApi } from '../api/inpatient-email-compose-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { InpatientEmailComposeControllerCurrentEncounterCreditCompanyView } from '../api/models';

@Component({
  selector: 'app-inpatient-send-email',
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
        <div class="ui-panel shadow-sm">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between align-items-center">
                <div> Send Email </div>
                <div class="d-flex gap-2">
      <!-- TODO(widget): call bound to emailController.navigateToAdmissionSentEmails not emitted: endpoint_not_available -->
                  <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
                  <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-8">
                <div class="ui-panel mb-3">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Recipients</span></div>
                  <div class="ui-panel-content">
                    <div class="mb-3">
                      <span class="fw-bold d-block">To</span>
                      <!-- TODO(widget): p:autoComplete bound to toRecipients not emitted: entity_converter_not_proven:source_shape (converter, multiple) -->
                    </div>
                    <div class="mb-3">
                      <span class="fw-bold d-block">CC</span>
                      <!-- TODO(widget): p:autoComplete bound to ccRecipients not emitted: entity_converter_not_proven:source_shape (converter, multiple) -->
                    </div>
                    <div>
                      <span class="fw-bold d-block">BCC</span>
                      <!-- TODO(widget): p:autoComplete bound to bccRecipients not emitted: entity_converter_not_proven:source_shape (converter, multiple) -->
                    </div>
                  </div>
                </div>
                <div class="ui-panel mb-3">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Message</span></div>
                  <div class="ui-panel-content">
                    <div class="d-flex gap-2 align-items-end mb-3">
                      <div>
                        <span class="d-block">Template</span>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="selectedTemplate" formControlName="selectedTemplate">
                          <!-- TODO(options): not emitted: item_attributes_unsupported -->
                          @for (item of emailTemplatesOptions(); track $index) {
                            <option [ngValue]="item.value">{{ item.label }}</option>
                          }
                        </select>
                        <!-- TODO(widget-attributes): attributes bound to selectedTemplate not reproduced: filter, filterMatchMode -->
                      </div>
                      <button type="button" (click)="generateFromTemplate()" [disabled]="submitting()">Generate</button>
                    </div>
                    <div class="mb-3">
                      <span class="d-block">Email Subject*</span>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="subject" type="text" formControlName="subject" class="w-100" placeholder="Email Subject" />
                    </div>
                    <!-- TODO(widget): p:textEditor bound to emailBody not emitted: widget_not_proven -->
                  </div>
                </div>
                <div class="ui-panel mb-3">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Attachments</span></div>
                  <div class="ui-panel-content">
                    <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                    <!-- TODO(ui_text): label_not_extracted -->
                    <select id="selectedUploads" formControlName="selectedUploads" multiple>
                      @for (item of encounterUploadsOptions(); track $index) {
                        <option [ngValue]="item">{{ item.fileName }}</option>
                      }
                    </select>
                    <!-- TODO(widget-attributes): attributes bound to selectedUploads not reproduced: layout -->
                    <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                    <!-- TODO(ui_text): label_not_extracted -->
                    <select id="selectedLetters" formControlName="selectedLetters" multiple>
                      @for (item of encounterLettersOptions(); track $index) {
                        <option [ngValue]="item">{{ item.stringValue }}</option>
                      }
                    </select>
                    <!-- TODO(widget-attributes): attributes bound to selectedLetters not reproduced: layout -->
                    <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                    <!-- TODO(ui_text): label_not_extracted -->
                    <select id="selectedForms" formControlName="selectedForms" multiple>
                      <!-- TODO(options): not emitted: item_mapping_unresolved -->
                    </select>
                    <!-- TODO(widget-attributes): attributes bound to selectedForms not reproduced: layout -->
                    <div>
                      <span class="fw-bold d-block">Attach a File</span>
                      <!-- TODO(widget): p:fileUpload bound to manualAttachment not emitted: widget_not_proven -->
                    </div>
                  </div>
                </div>
                <div class="d-flex justify-content-end">
                  <button type="button" (click)="sendEmail()" [disabled]="submitting()">Send Mail </button>
                </div>
              </div>
              <div class="col-md-4">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Admission</span></div>
                  <div class="ui-panel-content">
                    <table style="border: none; border-collapse: collapse; width:100%;">
                      <tr>
                        <td style="padding: 4px 12px 4px 0; white-space: nowrap; font-weight: 600;">Patient</td>
                        <td style="padding: 4px 0;"><!-- TODO(widget): output bound to inpatientEmailComposeController.patientEncounter.patient.person.nameWithTitle not emitted: endpoint_not_available --></td>
                      </tr>
                      <tr>
                        <td style="padding: 4px 12px 4px 0; white-space: nowrap; font-weight: 600;">BHT No</td>
                        <td style="padding: 4px 0;"><!-- TODO(widget): output bound to inpatientEmailComposeController.patientEncounter.bhtNo not emitted: endpoint_not_available --></td>
                      </tr>
                      <tr>
                        <td style="padding: 4px 12px 4px 0; white-space: nowrap; font-weight: 600;">Date of Admission</td>
                        <td style="padding: 4px 0;"> <!-- TODO(widget): output bound to inpatientEmailComposeController.patientEncounter.dateOfAdmission not emitted: endpoint_not_available --> </td>
                      </tr>
                      <!-- TODO(ui_text): static_attribute_not_carried:style -->
                      <td style="padding: 4px 12px 4px 0; white-space: nowrap; font-weight: 600;">Credit Company</td>
                      <td style="padding: 4px 0;">{{ inpatientEmailComposeController.currentEncounterCreditCompany?.institution?.name }}</td>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:commandButton event=action process=&#64;this emailTemplate update=&#64;form) bound to inpatientEmailComposeController.generateFromTemplate: ajax_process_search_expression:&#64;this emailTemplate -->
    </form>
  `,
})
export class InpatientSendEmailComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<DocumentTemplate>); not extracted yet
  protected readonly emailTemplatesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Upload>); not extracted yet
  protected readonly encounterUploadsOptions = signal<ReadonlyArray<{ fileName: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<ClinicalFindingValue>); not extracted yet
  protected readonly encounterLettersOptions = signal<ReadonlyArray<{ stringValue: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    selectedTemplate: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    subject: ['', [Validators.required]],
    selectedUploads: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    selectedLetters: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    selectedForms: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected inpatientEmailComposeController: { subject: string | null; emailBody: string | null; currentEncounterCreditCompany: InpatientEmailComposeControllerCurrentEncounterCreditCompanyView | null } = { subject: null, emailBody: null, currentEncounterCreditCompany: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly inpatientEmailComposeControllerApi: InpatientEmailComposeControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToAdmissionSentEmails(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/inpatient_send_email.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inpatient-send-email-xhtml');
    this.inpatientEmailComposeControllerApi.getSubject().subscribe({
      next: (value) => { this.inpatientEmailComposeController.subject = value; if (value != null) { this.form.patchValue({ subject: value }); } },
      error: (error: unknown) => { console.error('inpatientEmailComposeController.subject', error); },
    });
    this.inpatientEmailComposeControllerApi.getEmailBody().subscribe({
      next: (value) => { this.inpatientEmailComposeController.emailBody = value;  },
      error: (error: unknown) => { console.error('inpatientEmailComposeController.emailBody', error); },
    });
    this.inpatientEmailComposeControllerApi.getCurrentEncounterCreditCompany().subscribe({
      next: (value) => { this.inpatientEmailComposeController.currentEncounterCreditCompany = value;  },
      error: (error: unknown) => { console.error('inpatientEmailComposeController.currentEncounterCreditCompany', error); },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inpatient_send_email.xhtml)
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

  protected generateFromTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_search_expression:@this emailTemplate: inpatientEmailComposeController.generateFromTemplate
    // business logic not yet extracted for generateFromTemplate — see eir::uir's module docs
    console.warn("generateFromTemplate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected sendEmail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inpatientEmailComposeController.sendEmail
    // business logic not yet extracted for sendEmail — see eir::uir's module docs
    console.warn("sendEmail: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inpatient_send_email.xhtml)
    this.submitting.set(false);
  }
}
