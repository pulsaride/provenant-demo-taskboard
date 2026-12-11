import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ReportFormatControllerApi } from '../api/report-format-controller.api';

@Component({
  selector: 'app-emr-patient-report',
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
      <!-- TODO(ui_text): content_outside_define -->
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.age }}</span>
      <span>{{ displayValues.sex }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.age }}</span>
      <span>{{ displayValues.sex }}</span>
      <span>{{ displayValues.name }}</span>
      <label class="my-1">Report Format</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportFormat" formControlName="reportFormat">
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <button type="button" (click)="savePatientReport()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="calculate()" [disabled]="submitting()">Calculate</button>
      <button type="button" (click)="approveEmrPatientReport()" [disabled]="submitting()">Approve</button>
      <button type="button" (click)="reverseApprovalOfPatientReport()" [disabled]="submitting()">Cancel Approval</button>
      <button type="button" (click)="printPatientReport()" [disabled]="submitting()">printPatientReport</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <label>Search a Template</label>
      <!-- TODO(widget): p:autoComplete bound to investigationItem not emitted: entity_converter_not_proven:force_selection_absent -->
      <button type="button" (click)="toAddNewTemplate()" [disabled]="submitting()">Add Template to Report</button>
      <dialog id="dlg_dlgPath">
        <header>Pathology Report</header>
        <button type="button" (click)="addTemplateToReport()" [disabled]="submitting()">Add To Report</button>
      <!-- TODO(widget): ui:repeat bound to patientReportController.selectables not emitted: endpoint_not_available -->
        <button type="button" (click)="hide_dlgPath()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:textEditor bound to lobValue not emitted: widget_not_proven -->
      <button type="button" (click)="printPatientReport()" [disabled]="submitting()">printPatientReport</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="printPatientReport()" [disabled]="submitting()">printPatientReport</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneReportItems not emitted: endpoint_not_available -->
      <span>{{ displayValues.printName }}</span>
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <label>--- End of Report ---</label>
      <button type="button" routerLink="/emr-opd-visit">emr-opd-visit</button>
      <!-- TODO(f:ajax event=change process=mnuCat update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to reportFormat: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=blur listener=#&#123;patientReportController.savePatientReportItemValues()&#125; process=&#64;this) bound to pvv.lobValue: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;patientReportController.savePatientReportItemValues()&#125; process=&#64;this) bound to pvcal.doubleValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;patientReportController.savePatientReportItemValues()&#125; process=&#64;this) bound to offset:20728: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change listener=#&#123;patientReportController.savePatientReportItemValues()&#125; process=&#64;this) bound to offset:21688: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this) bound to patientReportController.investigationItem: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgPath&#39;).show(); process=acTemplate btnAddPathReport update=dlgPath) bound to patientReportController.toAddNewTemplate: ajax_process_target_unresolved:acTemplate -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgPath&#39;).hide(); process=&#64;this dlgPath update=reportEditor) bound to offset:24961: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgPath&#39;).hide(); process=&#64;this dlgPath update=reportEditor) bound to patientReportController.addTemplateToReport: ajax_process_target_unresolved:dlgPath -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-info event=action) bound to offset:30769: ajax_owner_not_emitted -->
    </form>
  `,
})
export class EmrPatientReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; nameWithTitle: string; age: string; sex: unknown; printName: string } = { name: '', nameWithTitle: '', age: '', sex: null, printName: '' };
  protected readonly form = this.fb.nonNullable.group({
    reportFormat: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected reportFormatController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly reportFormatControllerApi: ReportFormatControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-emr-patient-report-xhtml');
    this.reportFormatControllerApi.getItems().subscribe({
      next: (value) => { this.reportFormatController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportFormatController.items', error); },
    });
    this.reportFormatControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportFormatController.items items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('reportFormat', this.itemsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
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

  protected approveEmrPatientReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientReportController.approveEmrPatientReport
    // business logic not yet extracted for approveEmrPatientReport — see eir::uir's module docs
    console.warn("approveEmrPatientReport: business logic not yet extracted — see eir::uir's module docs");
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

  protected printPatientReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: patientReportController.printPatientReport
    // business logic not yet extracted for printPatientReport — see eir::uir's module docs
    console.warn("printPatientReport: business logic not yet extracted — see eir::uir's module docs");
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

  protected show_dlgPath(): void {
    (document.getElementById('dlg_dlgPath') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgPath(): void {
    (document.getElementById('dlg_dlgPath') as HTMLDialogElement | null)?.close();
  }
}
