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
import { EnumControllerApi } from '../api/enum-controller.api';
import { StaffLeaveApplicationFormControllerApi } from '../api/staff-leave-application-form-controller.api';
import { LeaveType } from '../api/models';

@Component({
  selector: 'app-hr-form-staff-leave-report',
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
          <p class="page-title">Leave Application Form</p>
          <p class="page-subtitle">Filter by date range, staff, leave type or approved person and process to generate</p>
        </div>
        <div class="ui-panel controls-panel">
          <div class="ui-panel-content">
            <div class="controls-grid">
              <div class="fields-grid">
                <div class="field-group">
                  <label for="fromDate" class="field-label">From date</label>
                  <input id="fromDate" type="text" formControlName="fromDate" />
                  <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
                </div>
                <div class="field-group">
                  <label for="toDate" class="field-label">To date</label>
                  <input id="toDate" type="text" formControlName="toDate" />
                  <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
                </div>
                <div class="field-group">
                  <label class="field-label">Staff</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): au:completeStaff bound to staff not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label for="leaveType" class="field-label">Leave type</label>
                  <select id="leaveType" formControlName="leaveType">
                    <option [ngValue]="null">Select leave type</option>
                    @for (item of leaveTypeOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to leaveType not reproduced: appendTo, autoWidth -->
                </div>
                <div class="field-group">
                  <label class="field-label">Leave approved person</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): au:completeStaff bound to approvedStaff not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Options</label>
                  <div class="checkbox-group">
                    <label for="withOutretRierd" class="field-label">Without cancel</label>
                    <input id="withOutretRierd" type="checkbox" formControlName="withOutretRierd" />
                  </div>
                </div>
              </div>
              <div class="controls-actions">
                <button type="button" class="btn-action" (click)="createleaveTable()" [disabled]="submitting()">Search Created Date</button>
                <button type="button" class="btn-action" (click)="createleaveTableApprovedDate()" [disabled]="submitting()">Search Approved Date</button>
                <button type="button" class="btn-action" (click)="createleaveTableShiftDate()" [disabled]="submitting()">Search Shift Date</button>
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
                <span class="report-title-label"> Leave Application Form Report </span>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <span>{{ displayValues.fromDate }}</span>
                <span>{{ displayValues.toDate }}</span>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to staffLeaveApplicationFormController.reportKeyWord.staff.person.name not emitted: endpoint_not_available -->
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to staffLeaveApplicationFormController.leaveForms not emitted: table_attributes_unsupported (column:sortBy) -->
          </div>
        </div>
      }
    </form>
  `,
})
export class HrFormStaffLeaveReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly leaveTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    leaveType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    withOutretRierd: [false],
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  protected enumController: { leaveType: Record<string, string>[] } = { leaveType: [] };

  protected staffLeaveApplicationFormController: { fromDate: string | null; toDate: string | null; leaveType: LeaveType | null; withOutretRierd: boolean | null } = { fromDate: null, toDate: null, leaveType: null, withOutretRierd: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly commonFunctionsProxyApi: CommonFunctionsProxyApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly staffLeaveApplicationFormControllerApi: StaffLeaveApplicationFormControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-form-staff-leave-report-xhtml');
    this.staffLeaveApplicationFormControllerApi.getFromDate().subscribe({
      next: (value) => { this.staffLeaveApplicationFormController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('staffLeaveApplicationFormController.fromDate', error); },
    });
    this.staffLeaveApplicationFormControllerApi.getToDate().subscribe({
      next: (value) => { this.staffLeaveApplicationFormController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('staffLeaveApplicationFormController.toDate', error); },
    });
    this.staffLeaveApplicationFormControllerApi.getLeaveType().subscribe({
      next: (value) => { this.staffLeaveApplicationFormController.leaveType = value;  },
      error: (error: unknown) => { console.error('staffLeaveApplicationFormController.leaveType', error); },
    });
    this.enumControllerApi.getLeaveType().subscribe({
      next: (value) => { this.enumController.leaveType = value;  },
      error: (error: unknown) => { console.error('enumController.leaveType', error); },
    });
    this.staffLeaveApplicationFormControllerApi.getWithOutretRierd().subscribe({
      next: (value) => { this.staffLeaveApplicationFormController.withOutretRierd = value; /* TODO(read): scalar_control_not_proven: staffLeaveApplicationFormController.withOutretRierd */ },
      error: (error: unknown) => { console.error('staffLeaveApplicationFormController.withOutretRierd', error); },
    });
    this.commonFunctionsProxyApi.getCurrentDateTime().subscribe({
      next: (value) => { this.commonFunctionsProxy.currentDateTime = value;  },
      error: (error: unknown) => { console.error('commonFunctionsProxy.currentDateTime', error); },
    });
    this.enumControllerApi.getLeaveType().subscribe({
      next: (value) => { this.leaveTypeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.leaveType items', error); },
    });
  }

  protected createleaveTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: staffLeaveApplicationFormController.createleaveTable
    // business logic not yet extracted for createleaveTable — see eir::uir's module docs
    console.warn("createleaveTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createleaveTableApprovedDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: staffLeaveApplicationFormController.createleaveTableApprovedDate
    // business logic not yet extracted for createleaveTableApprovedDate — see eir::uir's module docs
    console.warn("createleaveTableApprovedDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createleaveTableShiftDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: staffLeaveApplicationFormController.createleaveTableShiftDate
    // business logic not yet extracted for createleaveTableShiftDate — see eir::uir's module docs
    console.warn("createleaveTableShiftDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
