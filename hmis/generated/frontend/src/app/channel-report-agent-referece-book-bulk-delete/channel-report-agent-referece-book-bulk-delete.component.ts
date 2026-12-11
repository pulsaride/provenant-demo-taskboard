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
import { AgentReferenceBookControllerApi } from '../api/agent-reference-book-controller.api';

@Component({
  selector: 'app-channel-report-agent-referece-book-bulk-delete',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Channel Agent Reference Book Bulk Delete</span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-content">
                <label>From Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="frmDate" type="text" formControlName="frmDate" />
                <!-- TODO(widget-attributes): attributes bound to frmDate not reproduced: navigator, pattern -->
                <label>To Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
                <label>Agent Name</label>
                <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:converter_attribute (converter) -->
                <button type="button" (click)="createAllBooks()" [disabled]="submitting()">Fill</button>
                <button type="button" (click)="bulkDeleteChannelBooks()" [disabled]="submitting()">Delete Books</button>
              </div>
            </div>
            <div class="ui-panel">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
      <!-- TODO(widget): p:dataTable bound to agentReferenceBookController.agentReferenceBooks not emitted: table_attributes_unsupported (column:headerText, column:selectionBox, selection, selectionMode) -->
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class ChannelReportAgentRefereceBookBulkDeleteComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    frmDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected agentReferenceBookController: { frmDate: string | null; toDate: string | null } = { frmDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly agentReferenceBookControllerApi: AgentReferenceBookControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-agent-referece-book-bulk-delete-xhtml');
    this.agentReferenceBookControllerApi.getFrmDate().subscribe({
      next: (value) => { this.agentReferenceBookController.frmDate = value; if (value != null) { this.form.patchValue({ frmDate: value }); } },
      error: (error: unknown) => { console.error('agentReferenceBookController.frmDate', error); },
    });
    this.agentReferenceBookControllerApi.getToDate().subscribe({
      next: (value) => { this.agentReferenceBookController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('agentReferenceBookController.toDate', error); },
    });
  }

  protected createAllBooks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: agentReferenceBookController.createAllBooks
    // business logic not yet extracted for createAllBooks — see eir::uir's module docs
    console.warn("createAllBooks: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected bulkDeleteChannelBooks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: agentReferenceBookController.bulkDeleteChannelBooks
    // business logic not yet extracted for bulkDeleteChannelBooks — see eir::uir's module docs
    console.warn("bulkDeleteChannelBooks: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
