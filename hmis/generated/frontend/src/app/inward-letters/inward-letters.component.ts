import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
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

@Component({
  selector: 'app-inward-letters',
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
      <div class="ui-growl ui-widget" id="msgLetter">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Back to Inpatient Dashboard <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to parentAdmission not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToEncounterClinicalData()" [disabled]="submitting()">Clinical Data </button>
      <!-- TODO(widget): output bound to inpatientClinicalDataController.parentAdmission.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inpatientClinicalDataController.parentAdmission.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inpatientClinicalDataController.parentAdmission.dateOfAdmission not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inpatientClinicalDataController.parentAdmission.department.name not emitted: endpoint_not_available -->
      <label class="form-label fw-bold">Credit Company</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="selectedEncounterCreditCompanyId" formControlName="selectedEncounterCreditCompanyId">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_mapping_unresolved -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="selectedDocumentTemplate" formControlName="selectedDocumentTemplate">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        @for (item of letterTemplatesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <button type="button" (click)="refreshLetterTemplates()" [disabled]="submitting()">refreshLetterTemplates</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="generateAndAddDocumentFromTemplate()" [disabled]="submitting()">Generate from Template </button>
      <!-- TODO(widget): p:command bound to generateLetterWithAi not emitted: command_script_not_carried:onstart -->
      <!-- TODO(widget): p:selectOneListbox bound to encounterReferral not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to inpatientClinicalDataController.encounterReferral.stringValue not emitted: endpoint_not_available -->
      <button type="button" (click)="toggleEditingDiagnosisCard()" [disabled]="submitting()">toggleEditingDiagnosisCard</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="saveEncounterReferral()" [disabled]="submitting()">Save </button>
      <!-- TODO(widget): p:command bound to removeEncounterReferral not emitted: command_script_not_carried:onclick -->
      <button type="button" (click)="prepareDocumentEmailDialog()" [disabled]="submitting()">prepareDocumentEmailDialog</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): output bound to inpatientClinicalDataController.encounterReferral.lobValue not emitted: endpoint_not_available -->
      <input id="lobValue" type="hidden" formControlName="lobValue" />
      <dialog id="dlg_emailLetterDialog">
        <header>Send Letter by Email</header>
        <div class="p-3">
          <div class="mb-3">
            <label>Document: </label>
            <span>{{ displayValues.stringValue }}</span>
          </div>
          <div class="mb-3">
            <label for="emailRecipient" class="form-label">Email Address:</label>
            <input id="emailRecipient" type="text" formControlName="emailRecipient" class="w-100" placeholder="Enter email address" />
            <!-- TODO(widget-attributes): attributes bound to emailRecipient not reproduced: validation_message:requiredMessage -->
          </div>
          <div class="d-flex justify-content-end gap-2">
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
            <button type="button" (click)="sendDocumentEmail()" [disabled]="submitting()">Send Email</button>
          </div>
        </div>
        <button type="button" (click)="hide_emailLetterDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton class=ui-button-info event=action process=btnRefreshTemplates update=somLetterTemplates) bound to inpatientClinicalDataController.refreshLetterTemplates: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary w-100 event=action process=btnGenerateFromTemplate somLetterTemplates #&#123;not empty inpatientClinicalDataController.encounterCreditCompanies ? &#39;somCreditCompany&#39; : &#39;&#39;&#125; update=lstSavedLetters gpLetterDoc msgLetter) bound to inpatientClinicalDataController.generateAndAddDocumentFromTemplate: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info w-100 event=action oncomplete=PF(&#39;aiLetterBlockUI&#39;).hide(); onstart=PF(&#39;aiLetterBlockUI&#39;).show(); process=btnGenerateAi somLetterTemplates #&#123;not empty inpatientClinicalDataController.encounterCreditCompanies ? &#39;somCreditCompany&#39; : &#39;&#39;&#125; update=lstSavedLetters gpLetterDoc msgLetter) bound to inpatientClinicalDataController.generateLetterWithAi: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info w-100 event=action oncomplete=PF(&#39;aiLetterBlockUI&#39;).hide(); onstart=PF(&#39;aiLetterBlockUI&#39;).show(); process=btnGenerateAi somLetterTemplates #&#123;not empty inpatientClinicalDataController.encounterCreditCompanies ? &#39;somCreditCompany&#39; : &#39;&#39;&#125; update=lstSavedLetters gpLetterDoc msgLetter) bound to inpatientClinicalDataController.generateLetterWithAi: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event= process=lstSavedLetters update=gpLetterDoc) bound to inpatientClinicalDataController.encounterReferral: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action process=&#64;this update=gpLetterDoc) bound to inpatientClinicalDataController.toggleEditingDiagnosisCard: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=btnSaveLetter txeLetterEdit update=lstSavedLetters gpLetterDoc msgLetter) bound to inpatientClinicalDataController.saveEncounterReferral: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action onclick=if(!confirm(&#39;Are you sure you want to delete this letter?&#39;)) return false; process=btnDeleteLetter update=lstSavedLetters gpLetterDoc msgLetter) bound to inpatientClinicalDataController.removeEncounterReferral: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action oncomplete=PF(&#39;emailLetterDialog&#39;).show(); process=&#64;this update=:emailLetterDialogForm) bound to inpatientClinicalDataController.prepareDocumentEmailDialog: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;emailLetterDialog&#39;).hide();) bound to offset:24758: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardLettersComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<DocumentTemplate>); not extracted yet
  protected readonly letterTemplatesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { stringValue: string } = { stringValue: '' };
  protected readonly form = this.fb.nonNullable.group({
    selectedEncounterCreditCompanyId: [0],
    selectedDocumentTemplate: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    lobValue: [''],
    emailRecipient: ['', [Validators.required]],
  });


  protected inpatientClinicalDataController: { selectedEncounterCreditCompanyId: number | null; emailRecipient: string | null } = { selectedEncounterCreditCompanyId: null, emailRecipient: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly inpatientClinicalDataControllerApi: InpatientClinicalDataControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-letters-xhtml');
    this.inpatientClinicalDataControllerApi.getSelectedEncounterCreditCompanyId().subscribe({
      next: (value) => { this.inpatientClinicalDataController.selectedEncounterCreditCompanyId = value; /* TODO(read): scalar_control_not_proven: inpatientClinicalDataController.selectedEncounterCreditCompanyId */ },
      error: (error: unknown) => { console.error('inpatientClinicalDataController.selectedEncounterCreditCompanyId', error); },
    });
    this.inpatientClinicalDataControllerApi.getEmailRecipient().subscribe({
      next: (value) => { this.inpatientClinicalDataController.emailRecipient = value; if (value != null) { this.form.patchValue({ emailRecipient: value }); } },
      error: (error: unknown) => { console.error('inpatientClinicalDataController.emailRecipient', error); },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_letters.xhtml)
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

  protected navigateToEncounterClinicalData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:as_object_shape: inpatientClinicalDataController.navigateToEncounterClinicalData
    // business logic not yet extracted for navigateToEncounterClinicalData — see eir::uir's module docs
    console.warn("navigateToEncounterClinicalData: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_letters.xhtml)
    this.submitting.set(false);
  }

  protected refreshLetterTemplates(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:as_object_shape: inpatientClinicalDataController.refreshLetterTemplates
    // business logic not yet extracted for refreshLetterTemplates — see eir::uir's module docs
    console.warn("refreshLetterTemplates: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected generateAndAddDocumentFromTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnGenerateNewDocument: inpatientClinicalDataController.generateAndAddDocumentFromTemplate
    // business logic not yet extracted for generateAndAddDocumentFromTemplate — see eir::uir's module docs
    console.warn("generateAndAddDocumentFromTemplate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected toggleEditingDiagnosisCard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:as_object_shape: inpatientClinicalDataController.toggleEditingDiagnosisCard
    // business logic not yet extracted for toggleEditingDiagnosisCard — see eir::uir's module docs
    console.warn("toggleEditingDiagnosisCard: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveEncounterReferral(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnSaveDoc: inpatientClinicalDataController.saveEncounterReferral
    // business logic not yet extracted for saveEncounterReferral — see eir::uir's module docs
    console.warn("saveEncounterReferral: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareDocumentEmailDialog(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:as_object_shape: inpatientClinicalDataController.prepareDocumentEmailDialog
    // business logic not yet extracted for prepareDocumentEmailDialog — see eir::uir's module docs
    console.warn("prepareDocumentEmailDialog: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected sendDocumentEmail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().emailRecipient;
    this.inpatientClinicalDataControllerApi.sendDocumentEmail(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('sendDocumentEmail', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_emailLetterDialog(): void {
    (document.getElementById('dlg_emailLetterDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_emailLetterDialog(): void {
    (document.getElementById('dlg_emailLetterDialog') as HTMLDialogElement | null)?.close();
  }
}
