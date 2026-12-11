import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { PatientReportControllerApi } from '../api/patient-report-controller.api';

@Component({
  selector: 'app-report-view',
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
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.age }}</span>
      <span>{{ displayValues.sex }}</span>
      <span>{{ displayValues.name }}</span>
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
      <!-- TODO(widget): output bound to patientReportController.currentPatientReport.patientReportItemValues not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:textEditor bound to lobValue not emitted: widget_not_proven -->
      <button type="button" (click)="printPatientReport()" [disabled]="submitting()">Print</button>
      <button type="button" (click)="printPatientReport()" [disabled]="submitting()">printPatientReport</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="createPDF()" [disabled]="submitting()">PDF</button>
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
      <!-- TODO(widget): ui:repeat bound to patientReportController.pageOneItemValues not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event=blur listener=#&#123;patientReportController.savePatientReportItemValues()&#125; process=&#64;this) bound to pvv.lobValue: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;patientReportController.savePatientReportItemValues()&#125; process=&#64;this) bound to pvcal.doubleValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;patientReportController.savePatientReportItemValues()&#125; process=&#64;this) bound to offset:14581: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change listener=#&#123;patientReportController.savePatientReportItemValues()&#125; process=&#64;this) bound to offset:15569: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this) bound to patientReportController.investigationItem: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgPath&#39;).show(); process=acTemplate btnAddPathReport update=dlgPath) bound to patientReportController.toAddNewTemplate: ajax_process_target_unresolved:acTemplate -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgPath&#39;).hide(); process=&#64;this dlgPath update=reportEditor) bound to patientReportController.addTemplateToReport: ajax_process_target_unresolved:dlgPath -->
    </form>
  `,
})
export class ReportViewComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; age: string; sex: unknown; name: string; printName: string } = { nameWithTitle: '', age: '', sex: null, name: '', printName: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly patientReportControllerApi: PatientReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-mobile-report-view-xhtml');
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

  protected createPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientReportControllerApi.createPDF().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createPDF', error);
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
}
