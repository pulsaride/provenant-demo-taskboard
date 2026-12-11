import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { PatientEncounterControllerApi } from '../api/patient-encounter-controller.api';
import { PatientEncounterControllerEncounterImagesView, PatientEncounterControllerEncounterPrescreptionView } from '../api/models';

@Component({
  selector: 'app-emr-opd-visit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:width -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">saveSelected</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="issueItems()" [disabled]="submitting()">issueItems</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="issueServices()" [disabled]="submitting()">issueServices</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="toEmrPatientProfile()" [disabled]="submitting()">Patient Profile</button>
      <!-- TODO(widget): p:inputTextarea bound to comments not emitted: widget_attributes_unsupported (completeMethod, minQueryLength, queryDelay) -->
      <button type="button" (click)="createWtChart()" [disabled]="submitting()">Weight&#160;:&#160;</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="weight" type="text" formControlName="weight" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="height" type="text" formControlName="height" />
      <button type="button" (click)="createBpChart()" [disabled]="submitting()">BP : </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sbp" type="text" formControlName="sbp" />
      <!-- TODO(widget-attributes): attributes bound to sbp not reproduced: maxlength -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dbp" type="text" formControlName="dbp" />
      <!-- TODO(widget-attributes): attributes bound to dbp not reproduced: maxlength -->
      <!-- TODO(widget): p:inputText bound to bmi not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pr" type="text" formControlName="pr" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pfr" type="text" formControlName="pfr" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="saturation" type="text" formControlName="saturation" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="respiratoryRate" type="text" formControlName="respiratoryRate" />
      <!-- TODO(widget): p:autoComplete bound to diagnosis not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="addDx()" [disabled]="submitting()">Add </button>
      <button type="button" (click)="addFavouriteDiagnosis()" [disabled]="submitting()">Add Favourites </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="diagnosisComments" formControlName="diagnosisComments" class="w-100 my-2"></textarea>
      <!-- TODO(widget-attributes): attributes bound to diagnosisComments not reproduced: autoResize -->
      <!-- TODO(widget): p:dataTable bound to patientEncounterController.encounterDiagnoses not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:autoComplete bound to itemValue not emitted: entity_converter_not_proven:source_shape (maxResults, scrollHeight) -->
      <button type="button" (click)="addEncounterInvestigation()" [disabled]="submitting()">Add </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="lobValue" formControlName="lobValue" class="w-100 my-2"></textarea>
      <!-- TODO(widget): p:dataTable bound to patientEncounterController.encounterInvestigations not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to patientEncounterController.fillMedicines not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dose" type="text" formControlName="dose" placeholder="Dose" />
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
      <input id="duration" type="text" formControlName="duration" placeholder="Duration" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="durationUnit" formControlName="durationUnit">
        <option [ngValue]="null">Select</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="indoor" type="checkbox" formControlName="indoor" />
      @if (form.get('indoor')?.value) {<label for="indoor">Indoor</label>} @else {<label for="indoor">Outdoor</label>}
      <button type="button" (click)="addEncounterMedicine()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): call bound to patientEncounterController.addFavouriteMedicines not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to patientEncounterController.encounterMedicines not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to patientEncounterController.issuableSuggestions not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:autoComplete bound to itemValue not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="addEncounterInvestigationResults()" [disabled]="submitting()">Add </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="lobValue" formControlName="lobValue" class="w-100 my-2"></textarea>
      <!-- TODO(widget): p:dataTable bound to patientEncounterController.encounterInvestigationResults not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:autoComplete bound to itemValue not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="addEncounterProcedure()" [disabled]="submitting()">Add </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="lobValue" formControlName="lobValue" class="w-100 my-2"></textarea>
      <!-- TODO(widget-attributes): attributes bound to lobValue not reproduced: autoResize -->
      <!-- TODO(widget): p:dataTable bound to patientEncounterController.encounterProcedures not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:autoComplete bound to itemValue not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="addPlanOfAction()" [disabled]="submitting()">Add </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="lobValue" formControlName="lobValue" class="w-100 my-2"></textarea>
      <!-- TODO(widget-attributes): attributes bound to lobValue not reproduced: autoResize -->
      <!-- TODO(widget): p:dataTable bound to patientEncounterController.encounterPlanOfActions not emitted: endpoint_not_available -->
      <span>{{ displayValues.prescriptionWarningMessage }}</span>
      <button type="button" (click)="refreshPrescription()" [disabled]="submitting()">Refresh</button>
      <!-- TODO(widget): p:textEditor bound to lobValue not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="selectedDocumentTemplate" formControlName="selectedDocumentTemplate">
        <option [ngValue]="null">Select</option>
        @for (item of userDocumentTemplatesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to selectedDocumentTemplate not reproduced: class -->
      <button type="button" (click)="refreshUserDocumentTemplates()" [disabled]="submitting()">Refresh </button>
      <button type="button" (click)="generateAndAddDocumentFromTemplate()" [disabled]="submitting()">Generate </button>
      <!-- TODO(widget): p:calendar bound to medicalCertificateFromDate not emitted: widget_type_unproven (readonlyInput) -->
      <!-- TODO(widget): p:calendar bound to medicalCertificateToDate not emitted: widget_type_unproven (readonlyInput) -->
      <!-- TODO(widget): p:autoComplete bound to referralInstitution not emitted: widget_attributes_unsupported (scrollHeight) -->
      <!-- TODO(widget): p:autoComplete bound to referralDoctor not emitted: entity_converter_not_proven:source_shape (scrollHeight) -->
      <!-- TODO(widget): p:selectOneListbox bound to encounterReferral not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to patientEncounterController.encounterReferral.stringValue not emitted: endpoint_not_available -->
      <button type="button" (click)="saveEncounterReferral()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="removeEncounterReferral()" [disabled]="submitting()">removeEncounterReferral</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <span>{{ displayValues.encounterReferralContentForDisplay }}</span>
      <table>
        <tbody>
          @for (photo of pageOf(patientEncounterController.encounterImages, tablePage1(), tableSize1()); track $index) {
            <tr>
              <td>
                  <div class="position-relative">
      <!-- TODO(widget): p:command bound to removeEncounterImage not emitted: row_command_not_carried:property_action_listener -->
                    <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
      <!-- TODO(widget): p:graphicImage bound to image not emitted: widget_not_proven -->
      <!-- TODO(widget): f:param bound to id not emitted: widget_not_proven -->
                  </div>
              </td>
            </tr>
          }
          @if ((patientEncounterController.encounterImages ?? []).length === 0) {
            <tr>
              <td colspan="1">No visit photos</td>
            </tr>
          }
        </tbody>
      </table>
      <nav class="paginator">
        <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(patientEncounterController.encounterImages, tableSize1()))"></button>
        <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(patientEncounterController.encounterImages, tableSize1()))"></button>
        <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(patientEncounterController.encounterImages, tableSize1()))"></button>
        <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(patientEncounterController.encounterImages, tableSize1()) - 1, pageCount(patientEncounterController.encounterImages, tableSize1()))"></button>
      </nav>
      <!-- TODO(widget): p:command bound to updateEncounterImages not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:fileUpload bound to uploadedFile not emitted: widget_not_proven -->
      <!-- TODO(widget): p:dataTable bound to patientEncounterController.encounters not emitted: table_attributes_unsupported (column:filterMatchMode_without_filterBy, column:headerText, column:sortBy) -->
      <button type="button" (click)="generateBloodPressureChart()" [disabled]="submitting()">Generate</button>
      <!-- TODO(widget): ui:repeat bound to patientEncounterController.bloodPressureData not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to patientEncounterController.bloodPressureData not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to patientEncounterController.bloodPressureData not emitted: repeat_source_unproven -->
      <button type="button" (click)="generateBmiWeightChart()" [disabled]="submitting()">Generate</button>
      <!-- TODO(widget): ui:repeat bound to patientEncounterController.bmiWeightData not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to patientEncounterController.bmiWeightData not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to patientEncounterController.bmiWeightData not emitted: repeat_source_unproven -->
      <!-- TODO(widget): p:autoComplete bound to selectedInvestigationItem not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
      <button type="button" class="ui-button-warning w-100" (click)="generateInvestigationChart()" [disabled]="submitting()">Generate Chart</button>
      <!-- TODO(widget): output bound to patientEncounterController.selectedInvestigationItem.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientEncounterController.investigationChartData not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to patientEncounterController.investigationChartData not emitted: repeat_source_unproven -->
      <dialog id="dlg_dlgOpdVisitSettings">
        <header>OPD Visit Settings</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="p-3">
          <div class="mb-3">
            <label class="fw-bold d-block mb-1">Default Outdoor Pharmacy Department</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="defaultOutdoorPharmacy" formControlName="defaultOutdoorPharmacy">
              <!-- TODO(options): not emitted: literal_value_type_unproven -->
              @for (item of pharmacyDepartmentsOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <button type="button" (click)="saveDefaultOutdoorPharmacy()" [disabled]="submitting()">Save</button>
          </div>
          <div class="mb-3">
            <label class="fw-bold d-block mb-1">Default Indoor Pharmacy Department</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="defaultIndoorPharmacy" formControlName="defaultIndoorPharmacy">
              <!-- TODO(options): not emitted: literal_value_type_unproven -->
              @for (item of pharmacyDepartmentsOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <button type="button" (click)="saveDefaultIndoorPharmacy()" [disabled]="submitting()">Save</button>
          </div>
        </div>
        <button type="button" (click)="hide_dlgOpdVisitSettings()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/emr-opd-visit-print">emr-opd-visit-print</button>
      <button type="button" routerLink="/emr-patient-report">emr-patient-report</button>
      <button type="button" routerLink="/emr-settings-index">emr-settings-index</button>
      <button type="button" routerLink="/lab-patient-report">lab-patient-report</button>
      <!-- TODO(p:commandButton class=p-0 m-1 ui-button-secondary event=action) bound to patientEncounterController.issueServices: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=p-0 m-1 event=action) bound to offset:2320: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=p-0 m-1 ui-button-warning event=action) bound to offset:2654: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=p-0 m-1 ui-button-secondary event=action) bound to offset:2830: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgOpdVisitSettings&#39;).show() process=&#64;this update=pnlSettingsDialog) bound to offset:3936: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=tabChange listener=#&#123;emrController.onTabChange&#125; process=tblView) bound to offset:4607: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup process=&#64;this) bound to patientEncounterController.current.comments: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup process=txtWt update=txtBmi) bound to weight: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=keyup process=txtWt update=txtBmi) bound to weight: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=keyup process=txtHt update=txtBmi) bound to height: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=acDx txtDx btnAddDx update=acDx txtDx gpDx :#&#123;p:resolveFirstComponentWithId(&#39;txtPrescriptionDoc&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to patientEncounterController.addDx: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info event=action process=acDx txtDx btnAddFavDx update=acDx txtDx gpDx tblRxx pnlIssuableSuggestions :#&#123;p:resolveFirstComponentWithId(&#39;txtPrescriptionDoc&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to patientEncounterController.addFavouriteDiagnosis: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=clRemoveDx update=:#&#123;p:resolveFirstComponentWithId(&#39;tblDx&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to patientEncounterController.removeEncounterDiagnoses: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=acIx txtIx btnIx update=acIx txtIx gpIx :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to patientEncounterController.addEncounterInvestigation: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=clRemoveIx update=:#&#123;p:resolveFirstComponentWithId(&#39;gpIx&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to patientEncounterController.removeEncounterInvestigation: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=&#64;this update=#&#123;p:resolveFirstComponentWithId(&#39;medicines&#39;,view).clientId&#125; #&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to patientEncounterController.fillMedicines: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=btnAddRx chkIndoor acMedicine txtDose cmbDose cmbFrequency txtDuration cmbDuration update=tblRxx pnlIssuableSuggestions chkIndoor acMedicine txtDose cmbDose cmbFrequency txtDuration cmbDuration focusItem :#&#123;p:resolveFirstComponentWithId(&#39;txtPrescriptionDoc&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to patientEncounterController.addEncounterMedicine: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=&#64;this acMedicine txtDose cmbDose cmbFrequency txtDuration cmbDuration chkIndoor update=tblRxx pnlIssuableSuggestions chkIndoor acMedicine txtDose cmbDose cmbFrequency txtDuration cmbDuration focusItem :#&#123;p:resolveFirstComponentWithId(&#39;txtPrescriptionDoc&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to patientEncounterController.addFavouriteMedicines: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnRemove update=tblRxx pnlIssuableSuggestions :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to patientEncounterController.removeEncounterMedicine: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=acIxp txtIxp btnIxp update=acIxp txtIxp gpIxp :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to patientEncounterController.addEncounterInvestigationResults: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-danger event=action process=clRemoveIxp update=:#&#123;p:resolveFirstComponentWithId(&#39;gpIxp&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to patientEncounterController.removeEncounterInvestigationResult: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=acSx txtSx btnSx update=acSx txtSx gpSx :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to patientEncounterController.addEncounterProcedure: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnRemoveSx update=tblSx :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to patientEncounterController.removeCfv: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=acPa txtPa btnPr update=acPa hgPa txtPa :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to patientEncounterController.addPlanOfAction: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;hgPa&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to patientEncounterController.removeCfv: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=somTemplates update=medicalCertDatePanel) bound to selectedDocumentTemplate: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-info mx-2 event=action process=btnRefreshTemplates update=somTemplates) bound to patientEncounterController.refreshUserDocumentTemplates: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=btnGenerateNewDocument somTemplates medicalCertDatePanel update=lstEncounterDocs gpReferralDoc) bound to patientEncounterController.generateAndAddDocumentFromTemplate: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=lstEncounterDocs update=gpReferralDoc) bound to patientEncounterController.encounterReferral: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=btnSaveDoc update=lstEncounterDocs) bound to patientEncounterController.saveEncounterReferral: ajax_process_target_unresolved:btnSaveDoc -->
      <!-- TODO(p:commandButton event=action process=btnDeleteDoc update=lstEncounterDocs txeLetterPreview) bound to patientEncounterController.removeEncounterReferral: ajax_process_target_unresolved:btnDeleteDoc -->
      <!-- TODO(p:commandButton class=btn btn-primary h-50 event=action onclick=PF(&#39;pc&#39;).capture(); update=imageSwitcher) bound to patientEncounterController.updateEncounterImages: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=&#64;this update=#&#123;p:resolveFirstComponentWithId(&#39;medicines&#39;,view).clientId&#125;) bound to patientEncounterController.fillMedicinesFromPastVisitHistory: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action update=chartContainer) bound to patientEncounterController.generateBloodPressureChart: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=bmiWeightChartContainer) bound to patientEncounterController.generateBmiWeightChart: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=investigationChartContainer) bound to patientEncounterController.generateInvestigationChart: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success mt-2 event=action process=cmbOutdoorPharmacy &#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pnlIssuableSuggestions&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to patientEncounterController.saveDefaultOutdoorPharmacy: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success mt-2 event=action process=cmbIndoorPharmacy &#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pnlIssuableSuggestions&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;msg&#39;,view).clientId&#125;) bound to patientEncounterController.saveDefaultIndoorPharmacy: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class EmrOpdVisitComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<DocumentTemplate>); not extracted yet
  protected readonly userDocumentTemplatesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly pharmacyDepartmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { prescriptionWarningMessage: string; encounterReferralContentForDisplay: string } = { prescriptionWarningMessage: '', encounterReferralContentForDisplay: '' };
  protected readonly form = this.fb.nonNullable.group({
    weight: [0],
    height: [0],
    sbp: [0],
    dbp: [0],
    pr: [0],
    pfr: [0],
    saturation: [0],
    respiratoryRate: [0],
    diagnosisComments: [''],
    lobValue: [''],
    dose: [0],
    doseUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    frequencyUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    duration: [0],
    durationUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    indoor: [false],
    selectedDocumentTemplate: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    defaultOutdoorPharmacy: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    defaultIndoorPharmacy: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected patientEncounterController: { diagnosisComments: string | null; prescriptionWarningMessage: string | null; encounterPrescreption: PatientEncounterControllerEncounterPrescreptionView | null; medicalCertificateFromDate: string | null; medicalCertificateToDate: string | null; pharmacyDepartments: Record<string, string>[]; encounterImages: PatientEncounterControllerEncounterImagesView[] } = { diagnosisComments: null, prescriptionWarningMessage: null, encounterPrescreption: null, medicalCertificateFromDate: null, medicalCertificateToDate: null, pharmacyDepartments: [], encounterImages: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(1);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly patientEncounterControllerApi: PatientEncounterControllerApi,
  ) {}
  // TODO(nav): outcome "clinical_letter_index" unresolved: target_view_not_captured (source: src/main/webapp/emr/opd_visit.xhtml@2320)
  // TODO(nav): outcome "clinical_patient_for_receptionist" unresolved: target_view_not_captured (source: src/main/webapp/emr/opd_visit.xhtml@2654)
  // TODO(nav): outcome "clinical_queue" unresolved: target_view_not_captured (source: src/main/webapp/emr/opd_visit.xhtml@2830)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-emr-opd-visit-xhtml');
    this.patientEncounterControllerApi.getDiagnosisComments().subscribe({
      next: (value) => { this.patientEncounterController.diagnosisComments = value; if (value != null) { this.form.patchValue({ diagnosisComments: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientEncounterController.diagnosisComments', error); },
    });
    this.patientEncounterControllerApi.getPrescriptionWarningMessage().subscribe({
      next: (value) => { this.patientEncounterController.prescriptionWarningMessage = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientEncounterController.prescriptionWarningMessage', error); },
    });
    this.patientEncounterControllerApi.getEncounterPrescreption().subscribe({
      next: (value) => { this.patientEncounterController.encounterPrescreption = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientEncounterController.encounterPrescreption', error); },
    });
    this.patientEncounterControllerApi.getMedicalCertificateFromDate().subscribe({
      next: (value) => { this.patientEncounterController.medicalCertificateFromDate = value; /* TODO(read): scalar_control_not_proven: patientEncounterController.medicalCertificateFromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientEncounterController.medicalCertificateFromDate', error); },
    });
    this.patientEncounterControllerApi.getMedicalCertificateToDate().subscribe({
      next: (value) => { this.patientEncounterController.medicalCertificateToDate = value; /* TODO(read): scalar_control_not_proven: patientEncounterController.medicalCertificateToDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientEncounterController.medicalCertificateToDate', error); },
    });
    this.patientEncounterControllerApi.getPharmacyDepartments().subscribe({
      next: (value) => { this.patientEncounterController.pharmacyDepartments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientEncounterController.pharmacyDepartments', error); },
    });
    this.patientEncounterControllerApi.getEncounterImages().subscribe({
      next: (value) => { this.patientEncounterController.encounterImages = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientEncounterController.encounterImages', error); },
    });
    this.patientEncounterControllerApi.getPharmacyDepartments().subscribe({
      next: (value) => { this.pharmacyDepartmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientEncounterController.pharmacyDepartments items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('defaultOutdoorPharmacy', this.pharmacyDepartmentsOptions(), (item) => item.value);
    this.defaultFirstOption('defaultIndoorPharmacy', this.pharmacyDepartmentsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientEncounterController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected issueItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientEncounterController.issueItems
    // business logic not yet extracted for issueItems — see eir::uir's module docs
    console.warn("issueItems: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/opd_visit.xhtml)
    this.submitting.set(false);
  }

  protected issueServices(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientEncounterController.issueServices
    // business logic not yet extracted for issueServices — see eir::uir's module docs
    console.warn("issueServices: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/opd_visit.xhtml)
    this.submitting.set(false);
  }

  protected toEmrPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientController.toEmrPatientProfile
    // business logic not yet extracted for toEmrPatientProfile — see eir::uir's module docs
    console.warn("toEmrPatientProfile: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/opd_visit.xhtml)
    this.submitting.set(false);
  }

  protected createWtChart(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientEncounterController.createWtChart
    // business logic not yet extracted for createWtChart — see eir::uir's module docs
    console.warn("createWtChart: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome "/chart" unresolved: target_view_not_captured (source: src/main/webapp/emr/opd_visit.xhtml)
    this.submitting.set(false);
  }

  protected createBpChart(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientEncounterController.createBpChart
    // business logic not yet extracted for createBpChart — see eir::uir's module docs
    console.warn("createBpChart: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome "/chart" unresolved: target_view_not_captured (source: src/main/webapp/emr/opd_visit.xhtml)
    this.submitting.set(false);
  }

  protected addDx(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientEncounterController.addDx
    // business logic not yet extracted for addDx — see eir::uir's module docs
    console.warn("addDx: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addFavouriteDiagnosis(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientEncounterController.addFavouriteDiagnosis
    // business logic not yet extracted for addFavouriteDiagnosis — see eir::uir's module docs
    console.warn("addFavouriteDiagnosis: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addEncounterInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientEncounterController.addEncounterInvestigation
    // business logic not yet extracted for addEncounterInvestigation — see eir::uir's module docs
    console.warn("addEncounterInvestigation: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addEncounterMedicine(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientEncounterController.addEncounterMedicine
    // business logic not yet extracted for addEncounterMedicine — see eir::uir's module docs
    console.warn("addEncounterMedicine: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addEncounterInvestigationResults(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientEncounterController.addEncounterInvestigationResults
    // business logic not yet extracted for addEncounterInvestigationResults — see eir::uir's module docs
    console.warn("addEncounterInvestigationResults: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addEncounterProcedure(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientEncounterController.addEncounterProcedure
    // business logic not yet extracted for addEncounterProcedure — see eir::uir's module docs
    console.warn("addEncounterProcedure: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addPlanOfAction(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientEncounterController.addPlanOfAction
    // business logic not yet extracted for addPlanOfAction — see eir::uir's module docs
    console.warn("addPlanOfAction: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected refreshPrescription(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientEncounterController.refreshPrescription
    // business logic not yet extracted for refreshPrescription — see eir::uir's module docs
    console.warn("refreshPrescription: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected refreshUserDocumentTemplates(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientEncounterController.refreshUserDocumentTemplates
    // business logic not yet extracted for refreshUserDocumentTemplates — see eir::uir's module docs
    console.warn("refreshUserDocumentTemplates: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected generateAndAddDocumentFromTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientEncounterController.generateAndAddDocumentFromTemplate
    // business logic not yet extracted for generateAndAddDocumentFromTemplate — see eir::uir's module docs
    console.warn("generateAndAddDocumentFromTemplate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveEncounterReferral(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnSaveDoc: patientEncounterController.saveEncounterReferral
    // business logic not yet extracted for saveEncounterReferral — see eir::uir's module docs
    console.warn("saveEncounterReferral: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected removeEncounterReferral(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnDeleteDoc: patientEncounterController.removeEncounterReferral
    // business logic not yet extracted for removeEncounterReferral — see eir::uir's module docs
    console.warn("removeEncounterReferral: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected generateBloodPressureChart(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientEncounterController.generateBloodPressureChart
    // business logic not yet extracted for generateBloodPressureChart — see eir::uir's module docs
    console.warn("generateBloodPressureChart: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected generateBmiWeightChart(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientEncounterController.generateBmiWeightChart
    // business logic not yet extracted for generateBmiWeightChart — see eir::uir's module docs
    console.warn("generateBmiWeightChart: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected generateInvestigationChart(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientEncounterController.generateInvestigationChart
    // business logic not yet extracted for generateInvestigationChart — see eir::uir's module docs
    console.warn("generateInvestigationChart: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveDefaultOutdoorPharmacy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientEncounterController.saveDefaultOutdoorPharmacy
    // business logic not yet extracted for saveDefaultOutdoorPharmacy — see eir::uir's module docs
    console.warn("saveDefaultOutdoorPharmacy: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveDefaultIndoorPharmacy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientEncounterController.saveDefaultIndoorPharmacy
    // business logic not yet extracted for saveDefaultIndoorPharmacy — see eir::uir's module docs
    console.warn("saveDefaultIndoorPharmacy: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_dlgOpdVisitSettings(): void {
    (document.getElementById('dlg_dlgOpdVisitSettings') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgOpdVisitSettings(): void {
    (document.getElementById('dlg_dlgOpdVisitSettings') as HTMLDialogElement | null)?.close();
  }

  protected confirmHeader = '';
  protected confirmMessage = '';
  private confirmed = '';

  /** Opens the confirmation of a command; Yes runs the command, No closes. */
  protected ask(dialog: HTMLDialogElement, header: string, message: string, command: string): void {
    this.confirmHeader = header;
    this.confirmMessage = message;
    this.confirmed = command;
    dialog.showModal();
  }

  protected answerConfirm(dialog: HTMLDialogElement, yes: boolean): void {
    dialog.close();
    const command = this.confirmed;
    this.confirmed = '';
    if (!yes) {
      return;
    }
    switch (command) {
      default:
        break;
    }
  }
}
