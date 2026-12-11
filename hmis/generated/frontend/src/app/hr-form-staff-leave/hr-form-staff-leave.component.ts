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
import { EnumControllerApi } from '../api/enum-controller.api';
import { StaffLeaveApplicationFormControllerApi } from '../api/staff-leave-application-form-controller.api';
import { LeaveType, StaffLeaveApplicationFormControllerStaffShiftsView } from '../api/models';

@Component({
  selector: 'app-hr-form-staff-leave',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <div class="laf-wrapper">
          <div class="laf-toolbar">
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Leave Form Details</span></div>
              <div class="ui-panel-content">
                <div class="ui-messages ui-widget" aria-live="polite" id="messages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="laf-field">
                  <label>Form Number</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="code" type="text" formControlName="code" />
                </div>
                <div class="laf-field">
                  <label>Staff</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): au:completeStaff bound to staff not emitted: widget_not_proven -->
                </div>
                <div class="laf-field">
                  <label>Leave Type</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="leaveType" formControlName="leaveType">
                    <option [ngValue]="null">Select Leave Type</option>
                    @for (item of leaveTypeOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                </div>
                <div class="laf-field">
                  <label>From Date</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="fromDate" type="text" formControlName="fromDate" />
                  <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern, showOn -->
                </div>
                <div class="laf-field">
                  <label>To Date</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="toDate" type="text" formControlName="toDate" />
                  <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern, showOn -->
                </div>
                <div class="laf-actions" style="margin-top:4px; padding-top:4px; border-top:none;">
                  <button type="button" (click)="calLeaveCount()" [disabled]="submitting()">Calculate Leave Count</button>
                </div>
                <div class="laf-summary" style="margin-top: 10px;">
                  <div class="ui-panel">
                    <div class="ui-panel-titlebar"><span class="ui-panel-title">Entitlement</span></div>
                    <div class="ui-panel-content">
                      <span class="laf-summary-value">
                        <span>{{ displayValues.leaveEntitle }}</span>
                      </span>
                    </div>
                  </div>
                  <div class="ui-panel">
                    <div class="ui-panel-titlebar"><span class="ui-panel-title">Utilized</span></div>
                    <div class="ui-panel-content">
                      <span class="laf-summary-value">
                        <span>{{ displayValues.leaved }}</span>
                      </span>
                    </div>
                  </div>
                  <div class="ui-panel">
                    <div class="ui-panel-titlebar"><span class="ui-panel-title">Balance</span></div>
                    <div class="ui-panel-content"><span class="laf-summary-value"><!-- TODO(ui_text): output_label_text_not_carried --></span></div>
                  </div>
                </div>
                <div class="laf-actions" style="border-top:none; padding-top:0; margin-top:0;">
                  <button type="button" (click)="fetchStaffShift()" [disabled]="submitting()">Process Shift</button>
                </div>
                <div class="laf-shifts-wrap" style="margin-bottom: 10px;">
                  <table>
                    <thead>
                      <tr>
                        <th>Shift</th>
                        <th>Start</th>
                        <th>End</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (l of staffLeaveApplicationFormController.staffShifts; track $index) {
                        <tr>
                          <td>
      <!-- TODO(widget): element bound to staffLeaveApplicationFormController.staffShifts not emitted: not_modelled_in_repeat -->
                          </td>
                          <td>
      <!-- TODO(widget): element bound to staffLeaveApplicationFormController.staffShifts not emitted: not_modelled_in_repeat -->
                          </td>
                          <td>
      <!-- TODO(widget): element bound to staffLeaveApplicationFormController.staffShifts not emitted: not_modelled_in_repeat -->
                          </td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
                <div class="laf-actions" style="border-top:none; padding-top:0; margin-top:0; margin-bottom:10px;">
                  <button type="button" (click)="fetchStaffShiftLie()" [disabled]="submitting()">Process Lieu Shift</button>
                </div>
                <div class="laf-field">
                  <label>Select Lieu Shift</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="staffShift" formControlName="staffShift">
                    <option [ngValue]="null">Select Staff Shift</option>
                    <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to staffShift not reproduced: child:p:column, var -->
                  <!-- TODO(ui_text): output_label_text_not_carried -->
                  <!-- TODO(ui_text): output_label_text_not_carried -->
                </div>
                <div class="laf-field">
                  <label>Requested Date</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="requestedDate" type="text" formControlName="requestedDate" />
                  <!-- TODO(widget-attributes): attributes bound to requestedDate not reproduced: pattern, showOn -->
                </div>
                <div class="laf-field">
                  <label>Approved By</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): au:completeStaff bound to approvedStaff not emitted: widget_not_proven -->
                </div>
                <div class="laf-field">
                  <label>Approved Date</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="approvedAt" type="text" formControlName="approvedAt" />
                  <!-- TODO(widget-attributes): attributes bound to approvedAt not reproduced: pattern, showOn -->
                </div>
                <div class="laf-field">
                  <label>Comment</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <textarea id="comments" formControlName="comments" rows="3"></textarea>
                </div>
                <div class="laf-field">
                  <label>Cancel Reason</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="retireComments" type="text" formControlName="retireComments" />
                </div>
                <div class="laf-actions">
                  <button type="button" class="ui-button-success" (click)="saveLeaveform()" [disabled]="submitting()">Save</button>
                  <button type="button" (click)="clear()" [disabled]="submitting()">Clear</button>
                  <button type="button" class="ui-button-danger" (click)="deleteLeaveForm()" [disabled]="submitting()">Delete</button>
                </div>
              </div>
            </div>
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Search Leave Forms</span></div>
              <div class="ui-panel-content">
                <div class="laf-field">
                  <label>From Date</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="fromDate" type="text" formControlName="fromDate" />
                  <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern, showOn -->
                </div>
                <div class="laf-field">
                  <label>To Date</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="toDate" type="text" formControlName="toDate" />
                  <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern, showOn -->
                </div>
                <div class="laf-field">
                  <label>Staff</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): au:completeStaff bound to staff not emitted: widget_not_proven -->
                </div>
                <div class="laf-field">
                  <label>Leave Type</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="leaveType" formControlName="leaveType">
                    <option [ngValue]="null">Select Leave Type</option>
                    @for (item of leaveTypeOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                </div>
                <div class="laf-field">
                  <label>Approved By</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): au:completeStaff bound to approvedStaff not emitted: widget_not_proven -->
                </div>
                <div class="laf-field" style="flex-direction:row; align-items:center; gap:8px;">
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="withOutretRierd" type="checkbox" formControlName="withOutretRierd" />
                  <label>Without Cancelled</label>
                </div>
                <div class="laf-actions">
                  <button type="button" class="ui-button-info" (click)="createleaveTable()" [disabled]="submitting()">Search by Created Date</button>
                  <button type="button" class="ui-button-info" (click)="createleaveTableApprovedDate()" [disabled]="submitting()">Search by Approved Date</button>
                  <button type="button" class="ui-button-info" (click)="createleaveTableShiftDate()" [disabled]="submitting()">Search by Shift Date</button>
                  <!-- TODO(ui_text): command_text_not_carried -->
                </div>
                <div class="laf-table-wrap">
      <!-- TODO(widget): p:dataTable bound to staffLeaveApplicationFormController.leaveForms not emitted: endpoint_not_available -->
                </div>
              </div>
            </div>
            <div class="ui-panel laf-links">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Links</span></div>
              <div class="ui-panel-content">
                <table class="laf-links-grid">
                  <tbody>
                    <tr>
                      <td><!-- TODO(ui_text): command_text_not_carried --></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/hr-shift-table-finger-print-by-staff">hr-shift-table-finger-print-by-staff</button>
      <button type="button" routerLink="/hr-staff-leave-entitle">hr-staff-leave-entitle</button>
    </form>
  `,
})
export class HrFormStaffLeaveComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly leaveTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { leaveEntitle: number; leaved: number } = { leaveEntitle: 0, leaved: 0 };
  protected readonly form = this.fb.nonNullable.group({
    code: [''],
    leaveType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromDate: [null as string | null],
    toDate: [null as string | null],
    staffShift: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    requestedDate: [null as string | null],
    approvedAt: [null as string | null],
    comments: [''],
    retireComments: [''],
    withOutretRierd: [false],
  });


  protected enumController: { leaveType: Record<string, string>[] } = { leaveType: [] };

  protected staffLeaveApplicationFormController: { leaveEntitle: number | null; leaved: number | null; fromDate: string | null; toDate: string | null; leaveType: LeaveType | null; withOutretRierd: boolean | null; staffShifts: StaffLeaveApplicationFormControllerStaffShiftsView[] } = { leaveEntitle: null, leaved: null, fromDate: null, toDate: null, leaveType: null, withOutretRierd: null, staffShifts: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly staffLeaveApplicationFormControllerApi: StaffLeaveApplicationFormControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-form-staff-leave-xhtml');
    this.enumControllerApi.getLeaveType().subscribe({
      next: (value) => { this.enumController.leaveType = value;  },
      error: (error: unknown) => { console.error('enumController.leaveType', error); },
    });
    this.staffLeaveApplicationFormControllerApi.getLeaveEntitle().subscribe({
      next: (value) => { this.staffLeaveApplicationFormController.leaveEntitle = value;  },
      error: (error: unknown) => { console.error('staffLeaveApplicationFormController.leaveEntitle', error); },
    });
    this.staffLeaveApplicationFormControllerApi.getLeaved().subscribe({
      next: (value) => { this.staffLeaveApplicationFormController.leaved = value;  },
      error: (error: unknown) => { console.error('staffLeaveApplicationFormController.leaved', error); },
    });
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
    this.staffLeaveApplicationFormControllerApi.getWithOutretRierd().subscribe({
      next: (value) => { this.staffLeaveApplicationFormController.withOutretRierd = value; /* TODO(read): scalar_control_not_proven: staffLeaveApplicationFormController.withOutretRierd */ },
      error: (error: unknown) => { console.error('staffLeaveApplicationFormController.withOutretRierd', error); },
    });
    this.staffLeaveApplicationFormControllerApi.getStaffShifts().subscribe({
      next: (value) => { this.staffLeaveApplicationFormController.staffShifts = value;  },
      error: (error: unknown) => { console.error('staffLeaveApplicationFormController.staffShifts', error); },
    });
    this.enumControllerApi.getLeaveType().subscribe({
      next: (value) => { this.leaveTypeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.leaveType items', error); },
    });
  }

  protected calLeaveCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: staffLeaveApplicationFormController.calLeaveCount
    // business logic not yet extracted for calLeaveCount — see eir::uir's module docs
    console.warn("calLeaveCount: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fetchStaffShift(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: staffLeaveApplicationFormController.fetchStaffShift
    // business logic not yet extracted for fetchStaffShift — see eir::uir's module docs
    console.warn("fetchStaffShift: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fetchStaffShiftLie(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: staffLeaveApplicationFormController.fetchStaffShiftLie
    // business logic not yet extracted for fetchStaffShiftLie — see eir::uir's module docs
    console.warn("fetchStaffShiftLie: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveLeaveform(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: staffLeaveApplicationFormController.saveLeaveform
    // business logic not yet extracted for saveLeaveform — see eir::uir's module docs
    console.warn("saveLeaveform: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clear(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: staffLeaveApplicationFormController.clear
    // business logic not yet extracted for clear — see eir::uir's module docs
    console.warn("clear: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected deleteLeaveForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: staffLeaveApplicationFormController.deleteLeaveForm
    // business logic not yet extracted for deleteLeaveForm — see eir::uir's module docs
    console.warn("deleteLeaveForm: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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
