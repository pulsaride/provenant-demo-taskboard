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
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-investigation-format-pastdata',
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
        <div class="container-fluid">
          <div class="row">
            <div class="col-4">
              <button type="button" (click)="navigateToManageInvestigation()" [disabled]="submitting()">Back </button>
              <div class="ui-panel w-100 p-0 m-1">
                <div class="ui-panel-titlebar"><span class="ui-panel-title">Investigation</span></div>
                <div class="ui-panel-content">
                  <!-- TODO(widget): p:autoComplete bound to currentInvestigation not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
                  <!-- TODO(ui_text): output_label_text_not_carried -->
                  <!-- TODO(ui_text): output_label_text_not_carried -->
                  <!-- TODO(ui_text): output_label_text_not_carried -->
                  <!-- TODO(ui_text): output_label_text_not_carried -->
                </div>
              </div>
              <!-- TODO(ui_text): layout_attributes_unsupported:class -->
              <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
              <!-- TODO(ui_text): html_element_not_carried:diV -->
              <!-- TODO(ui_text): label_not_extracted -->
              <select id="current" formControlName="current">
                <option [ngValue]="null">Select</option>
                <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
              </select>
              <!-- TODO(widget-attributes): attributes bound to current not reproduced: class, filter -->
            </div>
            <div class="col-8">
              <!-- TODO(ui_text): layout_incomplete_row -->
              <label class="form-label">From Date</label>
              <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
              <label>To Date</label>
              <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): call bound to searchController.fillPatientInvestigationsForIxAdminPastData not emitted: endpoint_not_available -->
            </div>
          </div>
        </div>
      <!-- TODO(widget): p:dataTable bound to searchController.patientInvestigations not emitted: table_attributes_unsupported (column:rendered) -->
      }
      <!-- TODO(p:ajax event=itemSelect process=acPt update=:#&#123;p:resolveFirstComponentWithId(&#39;pPreview&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pIx&#39;,view).clientId&#125; ) bound to investigationItemController.currentInvestigation: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action process=btnSample update=tblBills) bound to patientInvestigationController.markAsSampled: ajax_process_target_unresolved:btnSample -->
      <!-- TODO(p:commandLink event=action process=btnReceive update=tblBills) bound to patientInvestigationController.markAsReceived: ajax_process_target_unresolved:btnReceive -->
      <!-- TODO(p:commandLink event=action process=btnSms update=tblBills) bound to patientInvestigationController.sendSms: ajax_process_target_unresolved:btnSms -->
      <!-- TODO(p:commandLink event=action process=btnSmsSent update=tblBills) bound to patientInvestigationController.sendSms: ajax_process_target_unresolved:btnSmsSent -->
    </form>
  `,
})
export class InvestigationFormatPastdataComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly investigationControllerApi: InvestigationControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "/lab/single_worksheet?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/admin/lims/investigation_format_pastdata.xhtml@21220)
  // TODO(nav): outcome "/lab/patient_report?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/admin/lims/investigation_format_pastdata.xhtml@21777)
  // TODO(nav): outcome "/lab/patient_report?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/admin/lims/investigation_format_pastdata.xhtml@25813)
  // TODO(nav): outcome "/lab/patient_report?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/admin/lims/investigation_format_pastdata.xhtml@26704)
  // TODO(nav): outcome "/lab/patient_report?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/admin/lims/investigation_format_pastdata.xhtml@27285)
  // TODO(nav): outcome "/lab/patient_report_print?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/admin/lims/investigation_format_pastdata.xhtml@27785)
  // TODO(nav): outcome "/lab/patient_report_print?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/admin/lims/investigation_format_pastdata.xhtml@28401)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-lims-investigation-format-pastdata-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; /* TODO(read): scalar_control_not_proven: searchController.fromDate */ },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; /* TODO(read): scalar_control_not_proven: searchController.toDate */ },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected navigateToManageInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/investigation_format_pastdata.xhtml)
    this.investigationControllerApi.navigateToManageInvestigation().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageInvestigation', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
