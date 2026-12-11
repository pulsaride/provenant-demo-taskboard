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
import { ConversationContext } from '../api/conversation';
import { CommonFunctionsProxyApi } from '../api/common-functions-proxy.api';
import { StaffAdditionalFormControllerApi } from '../api/staff-additional-form-controller.api';

@Component({
  selector: 'app-hr-form-staff-additional-report-1',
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
        <!-- TODO(ui_text): stylesheet_not_carried -->
        <div class="page-header">
          <p class="page-title">Additional Working Shift Sheet</p>
          <p class="page-subtitle">Filter by date range, staff or approved person and process to generate</p>
        </div>
        <div class="ui-panel controls-panel">
          <div class="ui-panel-content">
            <div class="controls-grid">
              <div class="fields-grid">
                <div class="field-group">
                  <!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field -->
                  <label class="field-label">From date</label>
                  <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
                </div>
                <div class="field-group">
                  <!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field -->
                  <label class="field-label">To date</label>
                  <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Staff</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): au:completeStaff bound to staff not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Approved person</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): au:completeStaff bound to approvedStaff not emitted: widget_not_proven -->
                </div>
              </div>
              <div class="controls-actions">
                <button type="button" class="btn-action" (click)="createAmmendmentTable()" [disabled]="submitting()">Search Created Date</button>
                <button type="button" class="btn-action" (click)="createAmmendmentTableApprovedDate()" [disabled]="submitting()">Search Approved Date</button>
                <button type="button" class="btn-action" (click)="createAmmendmentTableShiftDate()" [disabled]="submitting()">Search Shift Date</button>
              </div>
              <div class="controls-actions-secondary"><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></div>
            </div>
          </div>
        </div>
        <div class="ui-panel report-panel noBorder summeryBorder">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="report-header-wrap">
                <span class="report-title-label"> <!-- TODO(widget): output bound to sessionController.loggedUser.institution.name not emitted: endpoint_not_available --> </span>
                <span class="report-title-label">Additional Working Shift Sheet</span>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <span>{{ displayValues.fromDate }}</span>
                <span>{{ displayValues.toDate }}</span>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to staffAdditionalFormController.reportKeyWord.staff.person.name not emitted: endpoint_not_available -->
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to staffAdditionalFormController.aditionalWithTimes not emitted: table_attributes_unsupported (column:sortBy) -->
          </div>
        </div>
      }
    </form>
  `,
})
export class HrFormStaffAdditionalReport1Component implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  protected staffAdditionalFormController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly commonFunctionsProxyApi: CommonFunctionsProxyApi,
    private readonly staffAdditionalFormControllerApi: StaffAdditionalFormControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-form-staff-additional-report-1-xhtml');
    this.staffAdditionalFormControllerApi.getFromDate().subscribe({
      next: (value) => { this.staffAdditionalFormController.fromDate = value; /* TODO(read): scalar_control_not_proven: staffAdditionalFormController.fromDate */ },
      error: (error: unknown) => { console.error('staffAdditionalFormController.fromDate', error); },
    });
    this.staffAdditionalFormControllerApi.getToDate().subscribe({
      next: (value) => { this.staffAdditionalFormController.toDate = value; /* TODO(read): scalar_control_not_proven: staffAdditionalFormController.toDate */ },
      error: (error: unknown) => { console.error('staffAdditionalFormController.toDate', error); },
    });
    this.commonFunctionsProxyApi.getCurrentDateTime().subscribe({
      next: (value) => { this.commonFunctionsProxy.currentDateTime = value;  },
      error: (error: unknown) => { console.error('commonFunctionsProxy.currentDateTime', error); },
    });
  }

  protected createAmmendmentTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: staffAdditionalFormController.createAmmendmentTable
    // business logic not yet extracted for createAmmendmentTable — see eir::uir's module docs
    console.warn("createAmmendmentTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createAmmendmentTableApprovedDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: staffAdditionalFormController.createAmmendmentTableApprovedDate
    // business logic not yet extracted for createAmmendmentTableApprovedDate — see eir::uir's module docs
    console.warn("createAmmendmentTableApprovedDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createAmmendmentTableShiftDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: staffAdditionalFormController.createAmmendmentTableShiftDate
    // business logic not yet extracted for createAmmendmentTableShiftDate — see eir::uir's module docs
    console.warn("createAmmendmentTableShiftDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
