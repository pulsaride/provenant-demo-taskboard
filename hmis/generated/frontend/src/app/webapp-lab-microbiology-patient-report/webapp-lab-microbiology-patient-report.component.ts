import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { LaboratoryManagementControllerApi } from '../api/laboratory-management-controller.api';
import { OpdBillControllerApi } from '../api/opd-bill-controller.api';
import { PatientReportControllerApi } from '../api/patient-report-controller.api';

@Component({
  selector: 'app-webapp-lab-microbiology-patient-report',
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
      <!-- TODO(ui_text): content_outside_define -->
      <!-- TODO(widget): p:selectOneMenu bound to reportFormat not emitted: widget_attributes_unsupported (disabled) -->
      <button type="button" (click)="savePatientReport()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="approvePatientReport()" [disabled]="submitting()">Approve</button>
      <button type="button" (click)="sendSmsForPatientReport()" [disabled]="submitting()">Send SMS</button>
      <button type="button" (click)="reverseApprovalOfPatientReport()" [disabled]="submitting()">Cancel Approval</button>
      <button type="button" (click)="navigateToBackFormPatientReportEditingView()" [disabled]="submitting()">Back</button>
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.priority.displayName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.priority.description not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:autoComplete bound to reportHandoverStaff not emitted: entity_converter_not_proven:force_selection_absent (maxResults, panelStyleClass) -->
      <button type="button" (click)="addIssueHistory()" [disabled]="submitting()">Handover to Ward Staff</button>
      <button type="button" (click)="addIssueHistory()" [disabled]="submitting()">Handover to Patient</button>
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="groupName" type="text" formControlName="groupName" class="flex-grow-1" placeholder="e.g. Escherichia coli" />
      <button type="button" (click)="addPatientReportGroupForMicrobiology()" [disabled]="submitting()">Add Organism</button>
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportGroups not emitted: endpoint_not_available -->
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
      <dialog id="dlg_dlgRenameOrganism">
        <header>Edit Organism Name</header>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="organismNewName" type="text" formControlName="organismNewName" class="w-100 mt-1" />
        <!-- TODO(widget-attributes): attributes bound to organismNewName not reproduced: onkeydown -->
        <button type="button" (click)="renamePatientReportGroupForMicrobiology()" [disabled]="submitting()">Save</button>
        <button type="button" (click)="hide_dlgRenameOrganism()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sampleIDs" type="text" formControlName="sampleIDs" class="w-100" />
      <!-- TODO(widget): p:autoComplete bound to referenceInstitution not emitted: widget_attributes_unsupported (maxResults, scrollHeight) -->
      <!-- TODO(widget): p:autoComplete bound to referredBy not emitted: entity_converter_not_proven:source_shape (maxResults, scrollHeight) -->
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add</button>
      <dialog id="dlg_dlg">
        <header>Add New Doctor</header>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="title" formControlName="title">
          <option [ngValue]="null">Select Title</option>
          @for (item of titleOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to title not reproduced: class -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="name" type="text" formControlName="name" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="mobile" type="text" formControlName="mobile" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to mobile not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="speciality" formControlName="speciality">
          <option [ngValue]="null">Please select a speciality</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to speciality not reproduced: class -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="registration" type="text" formControlName="registration" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to registration not reproduced: autocomplete -->
        <button type="button" (click)="saveSelected()" [disabled]="submitting()">Add New</button>
        <button type="button" (click)="hide_dlg()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:class -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:fitViewport -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): p:calendar bound to createdAt not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sampledAt" type="text" formControlName="sampledAt" />
      <!-- TODO(widget-attributes): attributes bound to sampledAt not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="receivedAt" type="text" formControlName="receivedAt" />
      <!-- TODO(widget-attributes): attributes bound to receivedAt not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="performedAt" type="text" formControlName="performedAt" />
      <!-- TODO(widget-attributes): attributes bound to performedAt not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dataEntryAt" type="text" formControlName="dataEntryAt" />
      <!-- TODO(widget-attributes): attributes bound to dataEntryAt not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="createdAt" type="text" formControlName="createdAt" />
      <!-- TODO(widget-attributes): attributes bound to createdAt not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="approveAt" type="text" formControlName="approveAt" />
      <!-- TODO(widget-attributes): attributes bound to approveAt not reproduced: class, inputStyleClass, pattern -->
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.id }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="printingAt" type="text" formControlName="printingAt" />
      <!-- TODO(widget-attributes): attributes bound to printingAt not reproduced: class, pattern -->
      <!-- TODO(widget): call bound to laboratoryManagementController.navigateToOtherPatientInvestigations not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to laboratoryManagementController.navigateToOtherPatientReport not emitted: endpoint_not_available -->
      <button type="button" (click)="reloadPatientDetailsInReport()" [disabled]="submitting()">Reload Patient Details</button>
      <!-- TODO(widget): p:inputText bound to patientName not emitted: widget_attributes_unsupported (readonly) -->
      <!-- TODO(widget): p:inputText bound to patientAge not emitted: widget_attributes_unsupported (readonly) -->
      <!-- TODO(widget): p:inputText bound to patientGender not emitted: widget_attributes_unsupported (readonly) -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.bill.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.investigation.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:selectBooleanButton bound to showBackground not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <dialog id="dlg_wvDlgEmailForApprovedReport">
        <header>Send Email</header>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="receipientEmail" type="text" formControlName="receipientEmail" class="w-100" />
        <button type="button" (click)="sendEmailForPatientReport()" [disabled]="submitting()">Send</button>
        <button type="button" (click)="hide_wvDlgEmailForApprovedReport()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:fitViewport -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(f:ajax event=change process=mnuCat update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to patientReportController.currentPatientReport.reportFormat: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-secondary event=action oncomplete=PF(&#39;wvDlgEmailForApprovedReport&#39;).show() process=&#64;this update=dlgEmailForApprovedReport) bound to offset:19787: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-info event=action onclick=recordPrintHistory();) bound to offset:24136: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-info event=action onclick=recordPrintHistory();) bound to offset:24136: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-info event=action onclick=recordPrintHistory();) bound to offset:25073: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-info event=action onclick=recordPrintHistory();) bound to offset:25073: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-info event=action onclick=printDraftReport();) bound to offset:26837: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-info event=action onclick=printDraftReport();) bound to offset:26837: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event=change listener=#&#123;patientReportController.savePatientReportItemValues()&#125; process=&#64;this) bound to pvm.lobValue: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=&#64;this txtGroupName update=:#&#123;p:resolveFirstComponentWithId(&#39;panelDataEntryForMicrobiology&#39;,view).clientId&#125;) bound to patientReportController.addPatientReportGroupForMicrobiology: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgRenameOrganism&#39;).show(); process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pnlRenameOrganism&#39;,view).clientId&#125;) bound to patientReportController.prepareRenamePatientReportGroupForMicrobiology: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;pnlRenameOrganism&#39; -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelDataEntryForMicrobiology&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;messages&#39;,view).clientId&#125;) bound to patientReportController.removePatientReportGroupForMicrobiology: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;panelDataEntryForMicrobiology&#39; -->
      <!-- TODO(p:ajax event=blur listener=#&#123;patientReportController.savePatientReportItemValues()&#125; process=&#64;this) bound to pvm.lobValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;patientReportController.savePatientReportItemValues()&#125; process=&#64;this) bound to pvc.lobValue: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgRenameOrganism&#39;).hide();) bound to offset:59622: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action oncomplete=if (args &amp;&amp; args.organismRenamed) &#123; PF(&#39;dlgRenameOrganism&#39;).hide(); &#125; process=&#64;this txtRenameOrganism update=:#&#123;p:resolveFirstComponentWithId(&#39;panelDataEntryForMicrobiology&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;messages&#39;,view).clientId&#125;) bound to patientReportController.renamePatientReportGroupForMicrobiology: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action oncomplete=if (args &amp;&amp; args.organismRenamed) &#123; PF(&#39;dlgRenameOrganism&#39;).hide(); &#125; process=&#64;this txtRenameOrganism update=:#&#123;p:resolveFirstComponentWithId(&#39;panelDataEntryForMicrobiology&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;messages&#39;,view).clientId&#125;) bound to patientReportController.renamePatientReportGroupForMicrobiology: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action oncomplete=PF(&#39;dlg&#39;).show(); process=btnAddNewDoc update=#&#123;p:resolveFirstComponentWithId(&#39;panDoc&#39;,view).clientId&#125;) bound to doctorController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change process=&#64;this update=divPrint) bound to patientReportController.showBackground: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action onclick=PF(&#39;wvDlgEmailForApprovedReport&#39;).hide();                                             return false;) bound to offset:110385: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action onclick=PF(&#39;wvDlgEmailForApprovedReport&#39;).hide();                                             return false;) bound to offset:110385: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class WebappLabMicrobiologyPatientReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; id: number } = { nameWithTitle: '', id: 0 };
  protected readonly form = this.fb.nonNullable.group({
    groupName: [''],
    organismNewName: [''],
    sampleIDs: [''],
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    mobile: [''],
    speciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    registration: [''],
    sampledAt: [null as string | null],
    receivedAt: [null as string | null],
    performedAt: [null as string | null],
    dataEntryAt: [null as string | null],
    createdAt: [null as string | null],
    approveAt: [null as string | null],
    printingAt: [null as string | null],
    receipientEmail: [''],
  });


  protected opdBillController: { title: Record<string, string>[] } = { title: [] };

  protected patientReportController: { groupName: string | null; organismNewName: string | null; showBackground: boolean | null; receipientEmail: string | null } = { groupName: null, organismNewName: null, showBackground: null, receipientEmail: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly laboratoryManagementControllerApi: LaboratoryManagementControllerApi,
    private readonly opdBillControllerApi: OpdBillControllerApi,
    private readonly patientReportControllerApi: PatientReportControllerApi,
  ) {}
  // TODO(nav): outcome "/lab/generate_barcode_p?faces-redirect=true" -> /generate-barcode-p; action method navigateToOtherPatientInvestigations(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/microbiology_patient_report.xhtml)
  // TODO(nav): outcome "/lab/laboratory_doctor_dashboard?faces-redirect=true" -> /laboratory-doctor-dashboard; action method navigateToOtherPatientInvestigations(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/microbiology_patient_report.xhtml)
  // TODO(nav): outcome "/lab/laboratory_management_dashboard?faces-redirect=true" -> /laboratory-management-dashboard; action method navigateToOtherPatientInvestigations(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/microbiology_patient_report.xhtml)
  // TODO(nav): outcome "/lab/generate_barcode_p?faces-redirect=true" -> /generate-barcode-p; action method navigateToOtherPatientReport(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/microbiology_patient_report.xhtml)
  // TODO(nav): outcome "/lab/laboratory_doctor_dashboard?faces-redirect=true" -> /laboratory-doctor-dashboard; action method navigateToOtherPatientReport(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/microbiology_patient_report.xhtml)
  // TODO(nav): outcome "/lab/laboratory_management_dashboard?faces-redirect=true" -> /laboratory-management-dashboard; action method navigateToOtherPatientReport(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/microbiology_patient_report.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-microbiology-patient-report-xhtml');
    this.patientReportControllerApi.getGroupName().subscribe({
      next: (value) => { this.patientReportController.groupName = value; if (value != null) { this.form.patchValue({ groupName: value }); } },
      error: (error: unknown) => { console.error('patientReportController.groupName', error); },
    });
    this.patientReportControllerApi.getOrganismNewName().subscribe({
      next: (value) => { this.patientReportController.organismNewName = value; if (value != null) { this.form.patchValue({ organismNewName: value }); } },
      error: (error: unknown) => { console.error('patientReportController.organismNewName', error); },
    });
    this.opdBillControllerApi.getTitle().subscribe({
      next: (value) => { this.opdBillController.title = value;  },
      error: (error: unknown) => { console.error('opdBillController.title', error); },
    });
    this.patientReportControllerApi.getShowBackground().subscribe({
      next: (value) => { this.patientReportController.showBackground = value; /* TODO(read): scalar_control_not_proven: patientReportController.showBackground */ },
      error: (error: unknown) => { console.error('patientReportController.showBackground', error); },
    });
    this.patientReportControllerApi.getReceipientEmail().subscribe({
      next: (value) => { this.patientReportController.receipientEmail = value; if (value != null) { this.form.patchValue({ receipientEmail: value }); } },
      error: (error: unknown) => { console.error('patientReportController.receipientEmail', error); },
    });
    this.opdBillControllerApi.getTitle().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('opdBillController.title items', error); },
    });
  }

  protected savePatientReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientReportController.savePatientReport
    // business logic not yet extracted for savePatientReport — see eir::uir's module docs
    console.warn("savePatientReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected approvePatientReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientReportController.approvePatientReport
    // business logic not yet extracted for approvePatientReport — see eir::uir's module docs
    console.warn("approvePatientReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected sendSmsForPatientReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientReportController.sendSmsForPatientReport
    // business logic not yet extracted for sendSmsForPatientReport — see eir::uir's module docs
    console.warn("sendSmsForPatientReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected reverseApprovalOfPatientReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientReportController.reverseApprovalOfPatientReport
    // business logic not yet extracted for reverseApprovalOfPatientReport — see eir::uir's module docs
    console.warn("reverseApprovalOfPatientReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToBackFormPatientReportEditingView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/lab/generate_barcode_p?faces-redirect=true" -> /generate-barcode-p; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/microbiology_patient_report.xhtml)
    // TODO(nav): outcome "/lab/laboratory_doctor_dashboard?faces-redirect=true" -> /laboratory-doctor-dashboard; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/microbiology_patient_report.xhtml)
    // TODO(nav): outcome "/lab/laboratory_management_dashboard?faces-redirect=true" -> /laboratory-management-dashboard; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/microbiology_patient_report.xhtml)
    // TODO(nav): outcome "/lab/search_for_reporting_ondemand?faces-redirect=true" -> /search-for-reporting-ondemand; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/microbiology_patient_report.xhtml)
    this.laboratoryManagementControllerApi.navigateToBackFormPatientReportEditingView().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBackFormPatientReportEditingView', error);
        this.submitting.set(false);
      },
    });
  }

  protected addIssueHistory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laboratoryManagementControllerApi.addIssueHistory().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('addIssueHistory', error);
        this.submitting.set(false);
      },
    });
  }

  protected addPatientReportGroupForMicrobiology(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientReportController.addPatientReportGroupForMicrobiology
    // business logic not yet extracted for addPatientReportGroupForMicrobiology — see eir::uir's module docs
    console.warn("addPatientReportGroupForMicrobiology: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected renamePatientReportGroupForMicrobiology(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientReportController.renamePatientReportGroupForMicrobiology
    // business logic not yet extracted for renamePatientReportGroupForMicrobiology — see eir::uir's module docs
    console.warn("renamePatientReportGroupForMicrobiology: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: doctorController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: doctorController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected reloadPatientDetailsInReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientReportController.reloadPatientDetailsInReport
    // business logic not yet extracted for reloadPatientDetailsInReport — see eir::uir's module docs
    console.warn("reloadPatientDetailsInReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected sendEmailForPatientReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().receipientEmail;
    this.patientReportControllerApi.sendEmailForPatientReport(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('sendEmailForPatientReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_dlgRenameOrganism(): void {
    (document.getElementById('dlg_dlgRenameOrganism') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgRenameOrganism(): void {
    (document.getElementById('dlg_dlgRenameOrganism') as HTMLDialogElement | null)?.close();
  }

  protected show_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.close();
  }

  protected show_wvDlgEmailForApprovedReport(): void {
    (document.getElementById('dlg_wvDlgEmailForApprovedReport') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_wvDlgEmailForApprovedReport(): void {
    (document.getElementById('dlg_wvDlgEmailForApprovedReport') as HTMLDialogElement | null)?.close();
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
