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
import { EnumControllerApi } from '../api/enum-controller.api';
import { StaffLeaveFromLateAndEarlyControllerApi } from '../api/staff-leave-from-late-and-early-controller.api';
import { LeaveType, StaffLeaveFromLateAndEarlyControllerReportKeyWordView } from '../api/models';

@Component({
  selector: 'app-hr-form-staff-leave-from-attendance',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Leave Application Form</span></div>
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td>
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Leave Form Details</span></div>
                      <div class="ui-panel-content">
                        <!-- TODO(ui_text): layout_attributes_unsupported:child -->
                        <label>Staff : </label>
                        <!-- TODO(ui_text): component_library_not_modelled -->
                        <!-- TODO(widget): au:completeStaff bound to staff not emitted: widget_not_proven -->
                        <label>Leave Type</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="leaveType" formControlName="leaveType">
                          <option [ngValue]="null">Select Day Type</option>
                          @for (item of leaveTypeOptions(); track $index) {
                            <option [ngValue]="item.value">{{ item.label }}</option>
                          }
                        </select>
                        <button type="button" (click)="calLeaveCount()" [disabled]="submitting()">Leave Count</button>
                        <table>
                          <tbody>
                            <tr>
                              <td><label>Leave Entitle || </label></td>
                              <td><label>Leave Utilized || </label></td>
                              <td><label>Balance</label></td>
                            </tr>
                            <tr>
                              <td>
                                <span>{{ displayValues.leaveEntitle }}</span>
                              </td>
                              <td>
                                <span>{{ displayValues.leaved }}</span>
                              </td>
                              <td><!-- TODO(ui_text): output_label_text_not_carried --></td>
                            </tr>
                          </tbody>
                        </table>
                        From Minute
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="from" type="text" formControlName="from" />
                        To Minute
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="to" type="text" formControlName="to" />
                        <button type="button" (click)="fetchStaffShiftLateInErlyOut()" [disabled]="submitting()">Process Late and Early Shift</button>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="staffShiftsArray" formControlName="staffShiftsArray" multiple>
                          <option [ngValue]="null">Select Staff Shift</option>
                          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                        </select>
                        <label>Comment</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <textarea id="comments" formControlName="comments"></textarea>
                        <button type="button" (click)="saveLeaveform()" [disabled]="submitting()">Save</button>
                        <button type="button" (click)="clear()" [disabled]="submitting()">Clear</button>
                        <button type="button" (click)="deleteLeaveForm()" [disabled]="submitting()">Delete</button>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Search Leave Forms</span></div>
                      <div class="ui-panel-content">
                        <div class="ui-panel">
                          <div class="ui-panel-content">
                            <!-- TODO(ui_text): layout_attributes_unsupported:child -->
                            <label>From Date</label>
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="fromDate" type="text" formControlName="fromDate" />
                            <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
                            <label>To Date</label>
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="toDate" type="text" formControlName="toDate" />
                            <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
                            <label>Staff : </label>
                            <!-- TODO(ui_text): component_library_not_modelled -->
                            <!-- TODO(widget): au:completeStaff bound to staff not emitted: widget_not_proven -->
                            <label>Leave Type</label>
                            <!-- TODO(ui_text): label_not_extracted -->
                            <select id="leaveType" formControlName="leaveType">
                              <option [ngValue]="null">Select Day Type</option>
                              @for (item of leaveTypeOptions(); track $index) {
                                <option [ngValue]="item.value">{{ item.label }}</option>
                              }
                            </select>
                            <button type="button" (click)="createleaveTable()" [disabled]="submitting()">Search Created Date</button>
                            <button type="button" (click)="createleaveTableApprovedDate()" [disabled]="submitting()">Search Approved Date</button>
                          </div>
                        </div>
                        <div class="ui-panel">
                          <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to staffLeaveFromLateAndEarlyController.leaveForms not emitted: endpoint_not_available -->
                          </div>
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
    </form>
  `,
})
export class HrFormStaffLeaveFromAttendanceComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly leaveTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { leaveEntitle: number; leaved: number } = { leaveEntitle: 0, leaved: 0 };
  protected readonly form = this.fb.nonNullable.group({
    leaveType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    from: [0],
    to: [0],
    staffShiftsArray: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected enumController: { leaveType: Record<string, string>[] } = { leaveType: [] };

  protected staffLeaveFromLateAndEarlyController: { leaveEntitle: number | null; leaved: number | null; reportKeyWord: StaffLeaveFromLateAndEarlyControllerReportKeyWordView | null; fromDate: string | null; toDate: string | null; leaveType: LeaveType | null } = { leaveEntitle: null, leaved: null, reportKeyWord: null, fromDate: null, toDate: null, leaveType: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly staffLeaveFromLateAndEarlyControllerApi: StaffLeaveFromLateAndEarlyControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-form-staff-leave-from-attendance-xhtml');
    this.enumControllerApi.getLeaveType().subscribe({
      next: (value) => { this.enumController.leaveType = value;  },
      error: (error: unknown) => { console.error('enumController.leaveType', error); },
    });
    this.staffLeaveFromLateAndEarlyControllerApi.getLeaveEntitle().subscribe({
      next: (value) => { this.staffLeaveFromLateAndEarlyController.leaveEntitle = value;  },
      error: (error: unknown) => { console.error('staffLeaveFromLateAndEarlyController.leaveEntitle', error); },
    });
    this.staffLeaveFromLateAndEarlyControllerApi.getLeaved().subscribe({
      next: (value) => { this.staffLeaveFromLateAndEarlyController.leaved = value;  },
      error: (error: unknown) => { console.error('staffLeaveFromLateAndEarlyController.leaved', error); },
    });
    this.staffLeaveFromLateAndEarlyControllerApi.getReportKeyWord().subscribe({
      next: (value) => { this.staffLeaveFromLateAndEarlyController.reportKeyWord = value;  },
      error: (error: unknown) => { console.error('staffLeaveFromLateAndEarlyController.reportKeyWord', error); },
    });
    this.staffLeaveFromLateAndEarlyControllerApi.getFromDate().subscribe({
      next: (value) => { this.staffLeaveFromLateAndEarlyController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('staffLeaveFromLateAndEarlyController.fromDate', error); },
    });
    this.staffLeaveFromLateAndEarlyControllerApi.getToDate().subscribe({
      next: (value) => { this.staffLeaveFromLateAndEarlyController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('staffLeaveFromLateAndEarlyController.toDate', error); },
    });
    this.staffLeaveFromLateAndEarlyControllerApi.getLeaveType().subscribe({
      next: (value) => { this.staffLeaveFromLateAndEarlyController.leaveType = value;  },
      error: (error: unknown) => { console.error('staffLeaveFromLateAndEarlyController.leaveType', error); },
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
    // TODO(call): dto_not_derivable: entity_relation: staffLeaveFromLateAndEarlyController.calLeaveCount
    // business logic not yet extracted for calLeaveCount — see eir::uir's module docs
    console.warn("calLeaveCount: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fetchStaffShiftLateInErlyOut(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: staffLeaveFromLateAndEarlyController.fetchStaffShiftLateInErlyOut
    // business logic not yet extracted for fetchStaffShiftLateInErlyOut — see eir::uir's module docs
    console.warn("fetchStaffShiftLateInErlyOut: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveLeaveform(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: staffLeaveFromLateAndEarlyController.saveLeaveform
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
    // TODO(call): dto_not_derivable: entity_relation: staffLeaveFromLateAndEarlyController.clear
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
    // TODO(call): dto_not_derivable: entity_relation: staffLeaveFromLateAndEarlyController.deleteLeaveForm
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
    // TODO(call): dto_not_derivable: entity_relation: staffLeaveFromLateAndEarlyController.createleaveTable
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
    // TODO(call): dto_not_derivable: entity_relation: staffLeaveFromLateAndEarlyController.createleaveTableApprovedDate
    // business logic not yet extracted for createleaveTableApprovedDate — see eir::uir's module docs
    console.warn("createleaveTableApprovedDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
