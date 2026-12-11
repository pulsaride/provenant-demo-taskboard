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
  selector: 'app-lab-patient-report',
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
      <button type="button" (click)="calculate()" [disabled]="submitting()">Calculate</button>
      <button type="button" (click)="approvePatientReport()" [disabled]="submitting()">Approve</button>
      <button type="button" (click)="sendSmsForPatientReport()" [disabled]="submitting()">Send SMS</button>
      <button type="button" (click)="reverseApprovalOfPatientReport()" [disabled]="submitting()">Cancel Approval</button>
      <button type="button" (click)="navigateToBackFormPatientReportEditingView()" [disabled]="submitting()">Back</button>
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.priority.displayName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.priority.description not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.priority.displayName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.priority.description not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.priority.displayName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientInvestigation.billItem.priority.description not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:autoComplete bound to reportHandoverStaff not emitted: entity_converter_not_proven:force_selection_absent (maxResults, panelStyleClass) -->
      <button type="button" (click)="addIssueHistory()" [disabled]="submitting()">Handover to Ward Staff</button>
      <button type="button" (click)="addIssueHistory()" [disabled]="submitting()">Handover to Patient</button>
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <label class="text-danger">Requires Immediate Doctor Review</label>
      <!-- TODO(widget): p:toggleSwitch bound to requiresImmediateDoctorReview not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="groupName" type="text" formControlName="groupName" class="w-50" />
      <button type="button" (click)="addPatientReportGroupForMicrobiology()" [disabled]="submitting()">Add Group</button>
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportGroups not emitted: endpoint_not_available -->
      <label class="mt-2">Search a Template</label>
      <!-- TODO(widget): p:autoComplete bound to investigationItem not emitted: entity_converter_not_proven:force_selection_absent -->
      <button type="button" (click)="toAddNewTemplate()" [disabled]="submitting()">Add Template to Report</button>
      <dialog id="dlg_dlgPath">
        <header>Pathology Report</header>
      <!-- TODO(widget): ui:repeat bound to patientReportController.selectables not emitted: endpoint_not_available -->
        <button type="button" (click)="addTemplateToReport()" [disabled]="submitting()">Add To Report</button>
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
        <button type="button" (click)="hide_dlgPath()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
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
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <label>Ordered Time</label>
      <!-- TODO(widget): p:calendar bound to createdAt not emitted: widget_type_unproven (inputStyleClass) -->
      <label>Sampelled Time</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sampledAt" type="text" formControlName="sampledAt" />
      <!-- TODO(widget-attributes): attributes bound to sampledAt not reproduced: class, inputStyleClass, pattern -->
      <label>Received to Lab At</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="receivedAt" type="text" formControlName="receivedAt" />
      <!-- TODO(widget-attributes): attributes bound to receivedAt not reproduced: class, inputStyleClass, pattern -->
      <label>Peformed Time</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="performedAt" type="text" formControlName="performedAt" />
      <!-- TODO(widget-attributes): attributes bound to performedAt not reproduced: class, inputStyleClass, pattern -->
      <label>Data Entered Time</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dataEntryAt" type="text" formControlName="dataEntryAt" />
      <!-- TODO(widget-attributes): attributes bound to dataEntryAt not reproduced: class, inputStyleClass, pattern -->
      <label>Reported Time</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="createdAt" type="text" formControlName="createdAt" />
      <!-- TODO(widget-attributes): attributes bound to createdAt not reproduced: class, inputStyleClass, pattern -->
      <label>Approved Time</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="approveAt" type="text" formControlName="approveAt" />
      <!-- TODO(widget-attributes): attributes bound to approveAt not reproduced: class, inputStyleClass, pattern -->
      <label>Approved By</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label>Report ID</label>
      <span>{{ displayValues.id }}</span>
      <label>Printed Time</label>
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
      <label class="mt-2">Show Background</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="showBackground" type="checkbox" formControlName="showBackground" />
      @if (form.get('showBackground')?.value) {<label for="showBackground">Yes</label>} @else {<label for="showBackground">No</label>}
      <!-- TODO(widget-attributes): attributes bound to showBackground not reproduced: class -->
      <!-- TODO(widget): p:dataTable bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <dialog id="dlg_wvDlgEmailForApprovedReport">
        <header>Send Email</header>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="receipientEmail" type="text" formControlName="receipientEmail" class="w-100" />
        <button type="button" (click)="sendEmailForPatientReport()" [disabled]="submitting()">Send</button>
        <button type="button" (click)="hide_wvDlgEmailForApprovedReport()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(f:ajax event=change process=mnuCat update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to patientReportController.currentPatientReport.reportFormat: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-secondary event=action oncomplete=PF(&#39;wvDlgEmailForApprovedReport&#39;).show() process=&#64;this update=dlgEmailForApprovedReport) bound to offset:7370: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-info event=action onclick=recordPrintHistory();) bound to offset:11788: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-info event=action onclick=recordPrintHistory();) bound to offset:11788: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-info event=action onclick=recordPrintHistory();) bound to offset:12818: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-info event=action onclick=recordPrintHistory();) bound to offset:12818: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-info event=action onclick=printDraftReport();) bound to offset:14758: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-info event=action onclick=printDraftReport();) bound to offset:14758: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event=blur listener=#&#123;patientReportController.savePatientReportItemValues()&#125; process=&#64;this) bound to pvv.lobValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;patientReportController.savePatientReportItemValues()&#125; process=&#64;this) bound to pvv.lobValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;patientReportController.savePatientReportItemValues()&#125; process=&#64;this) bound to pvm.lobValue: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=&#64;this txtGroupName update=:#&#123;p:resolveFirstComponentWithId(&#39;panelDataEntryForMicrobiology&#39;,view).clientId&#125;) bound to patientReportController.addPatientReportGroupForMicrobiology: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=blur listener=#&#123;patientReportController.savePatientReportItemValues()&#125; process=&#64;this) bound to pvm.lobValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this) bound to patientReportController.investigationItem: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgPath&#39;).show(); process=acTemplate btnAddPathReport update=dlgPath) bound to patientReportController.toAddNewTemplate: ajax_process_target_unresolved:acTemplate -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgPath&#39;).hide(); process=&#64;this dlgPath update=reportEditor) bound to offset:58860: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mt-3 event=action oncomplete=PF(&#39;dlgPath&#39;).hide(); process=&#64;this dlgPath update=reportEditor divPrint) bound to patientReportController.addTemplateToReport: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action oncomplete=PF(&#39;dlg&#39;).show(); process=btnAddNewDoc update=#&#123;p:resolveFirstComponentWithId(&#39;panDoc&#39;,view).clientId&#125;) bound to doctorController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change process=&#64;this update=divPrint) bound to showBackground: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action onclick=PF(&#39;wvDlgEmailForApprovedReport&#39;).hide();                                             return false;) bound to offset:99232: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action onclick=PF(&#39;wvDlgEmailForApprovedReport&#39;).hide();                                             return false;) bound to offset:99232: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class LabPatientReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; id: number } = { nameWithTitle: '', id: 0 };
  protected readonly form = this.fb.nonNullable.group({
    groupName: [''],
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
    showBackground: [false],
    receipientEmail: [''],
  });


  protected opdBillController: { title: Record<string, string>[] } = { title: [] };

  protected patientReportController: { groupName: string | null; showBackground: boolean | null; receipientEmail: string | null } = { groupName: null, showBackground: null, receipientEmail: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly laboratoryManagementControllerApi: LaboratoryManagementControllerApi,
    private readonly opdBillControllerApi: OpdBillControllerApi,
    private readonly patientReportControllerApi: PatientReportControllerApi,
  ) {}
  // TODO(nav): outcome "/lab/generate_barcode_p?faces-redirect=true" -> /generate-barcode-p; action method navigateToOtherPatientInvestigations(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/patient_report.xhtml)
  // TODO(nav): outcome "/lab/laboratory_doctor_dashboard?faces-redirect=true" -> /laboratory-doctor-dashboard; action method navigateToOtherPatientInvestigations(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/patient_report.xhtml)
  // TODO(nav): outcome "/lab/laboratory_management_dashboard?faces-redirect=true" -> /laboratory-management-dashboard; action method navigateToOtherPatientInvestigations(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/patient_report.xhtml)
  // TODO(nav): outcome "/lab/generate_barcode_p?faces-redirect=true" -> /generate-barcode-p; action method navigateToOtherPatientReport(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/patient_report.xhtml)
  // TODO(nav): outcome "/lab/laboratory_doctor_dashboard?faces-redirect=true" -> /laboratory-doctor-dashboard; action method navigateToOtherPatientReport(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/patient_report.xhtml)
  // TODO(nav): outcome "/lab/laboratory_management_dashboard?faces-redirect=true" -> /laboratory-management-dashboard; action method navigateToOtherPatientReport(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/patient_report.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-patient-report-xhtml');
    this.patientReportControllerApi.getGroupName().subscribe({
      next: (value) => { this.patientReportController.groupName = value; if (value != null) { this.form.patchValue({ groupName: value }); } },
      error: (error: unknown) => { console.error('patientReportController.groupName', error); },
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

  protected calculate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientReportController.calculate
    // business logic not yet extracted for calculate — see eir::uir's module docs
    console.warn("calculate: business logic not yet extracted — see eir::uir's module docs");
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
    // TODO(nav): outcome "/lab/generate_barcode_p?faces-redirect=true" -> /generate-barcode-p; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/patient_report.xhtml)
    // TODO(nav): outcome "/lab/laboratory_doctor_dashboard?faces-redirect=true" -> /laboratory-doctor-dashboard; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/patient_report.xhtml)
    // TODO(nav): outcome "/lab/laboratory_management_dashboard?faces-redirect=true" -> /laboratory-management-dashboard; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/patient_report.xhtml)
    // TODO(nav): outcome "/lab/search_for_reporting_ondemand?faces-redirect=true" -> /search-for-reporting-ondemand; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/lab/patient_report.xhtml)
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

  protected toAddNewTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:acTemplate: patientReportController.toAddNewTemplate
    // business logic not yet extracted for toAddNewTemplate — see eir::uir's module docs
    console.warn("toAddNewTemplate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addTemplateToReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:dlgPath: patientReportController.addTemplateToReport
    // business logic not yet extracted for addTemplateToReport — see eir::uir's module docs
    console.warn("addTemplateToReport: business logic not yet extracted — see eir::uir's module docs");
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

  protected show_dlgPath(): void {
    (document.getElementById('dlg_dlgPath') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgPath(): void {
    (document.getElementById('dlg_dlgPath') as HTMLDialogElement | null)?.close();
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
}
