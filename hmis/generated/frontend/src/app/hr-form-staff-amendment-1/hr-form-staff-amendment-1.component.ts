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
import { StaffAmendmentFormControllerApi } from '../api/staff-amendment-form-controller.api';

@Component({
  selector: 'app-hr-form-staff-amendment-1',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Shift Amendment Slip</span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-content">
                <table>
                  <tbody>
                    <tr>
                      <td>
                        <div class="ui-panel">
                          <div class="ui-panel-content">
                            <div class="ui-panel">
                              <div class="ui-panel-titlebar"><span class="ui-panel-title">Employee Details</span></div>
                              <div class="ui-panel-content">
                                <!-- TODO(ui_text): layout_attributes_unsupported:child -->
                                <label>Form Number</label>
                                <!-- TODO(ui_text): label_not_extracted -->
                                <input id="code" type="text" formControlName="code" />
                                <label>From Staff</label>
                                <!-- TODO(ui_text): component_library_not_modelled -->
                                <!-- TODO(widget): au:completeStaff bound to fromStaff not emitted: widget_not_proven -->
                                <label>From Date </label>
                                <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
                                <button type="button" (click)="fetchFromStaffShift()" [disabled]="submitting()">Process Staff Shift</button>
                                <!-- TODO(ui_text): label_not_extracted -->
                                <select id="fromStaffShift" formControlName="fromStaffShift">
                                  <option [ngValue]="null">Select Staff Shift 1</option>
                                  <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                                </select>
                                <!-- TODO(ui_text): label_not_extracted -->
                                <select id="fromStaffShiftSecond" formControlName="fromStaffShiftSecond">
                                  <option [ngValue]="null">Select Staff Shift 2</option>
                                  <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                                </select>
                              </div>
                            </div>
                            <div class="ui-panel">
                              <div class="ui-panel-titlebar"><span class="ui-panel-title">Action Employee Details</span></div>
                              <div class="ui-panel-content">
                                <!-- TODO(ui_text): layout_attributes_unsupported:child -->
                                <label>To Staff </label>
                                <!-- TODO(ui_text): component_library_not_modelled -->
                                <!-- TODO(widget): au:completeStaff bound to toStaff not emitted: widget_not_proven -->
                                <label>To Date </label>
                                <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
                                <button type="button" (click)="fetchToShift()" [disabled]="submitting()">Process Shift</button>
                                <!-- TODO(ui_text): label_not_extracted -->
                                <select id="toShift" formControlName="toShift">
                                  <option [ngValue]="null">Select Shift 1</option>
                                  @for (item of toShiftsOptions(); track $index) {
                                    <option [ngValue]="item.value">{{ item.label }}</option>
                                  }
                                </select>
                                <!-- TODO(ui_text): label_not_extracted -->
                                <select id="toShiftSecond" formControlName="toShiftSecond">
                                  <option [ngValue]="null">Select Shift 2</option>
                                  @for (item of toShiftsOptions(); track $index) {
                                    <option [ngValue]="item.value">{{ item.label }}</option>
                                  }
                                </select>
                              </div>
                            </div>
                            <div class="ui-panel">
                              <div class="ui-panel-content">
                                <!-- TODO(ui_text): layout_attributes_unsupported:child -->
                                <label>Approved Person</label>
                                <!-- TODO(ui_text): component_library_not_modelled -->
                                <!-- TODO(widget): au:completeStaff bound to approvedStaff not emitted: widget_not_proven -->
                                <label>Approved Date</label>
                                <!-- TODO(ui_text): label_not_extracted -->
                                <input id="approvedAt" type="text" formControlName="approvedAt" />
                                <!-- TODO(widget-attributes): attributes bound to approvedAt not reproduced: pattern -->
                                <label>Comment</label>
                                <!-- TODO(ui_text): label_not_extracted -->
                                <textarea id="comments" formControlName="comments"></textarea>
                                <button type="button" (click)="saveAmendmentForm()" [disabled]="submitting()">Save</button>
                                <button type="button" (click)="clear()" [disabled]="submitting()">Clear</button>
                                <button type="button" (click)="deleteAmmendmentForm()" [disabled]="submitting()">Delete</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div class="ui-panel">
                          <div class="ui-panel-titlebar"><span class="ui-panel-title">Search Forms</span></div>
                          <div class="ui-panel-content">
                            <!-- TODO(ui_text): layout_attributes_unsupported:child -->
                            <label>From Date</label>
                            <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
                            <label>To Date</label>
                            <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
                            <label>Staff : </label>
                            <!-- TODO(ui_text): component_library_not_modelled -->
                            <!-- TODO(widget): au:completeStaff bound to fromStaff not emitted: widget_not_proven -->
                            <label>Action Staff : </label>
                            <!-- TODO(ui_text): component_library_not_modelled -->
                            <!-- TODO(widget): au:completeStaff bound to toStaff not emitted: widget_not_proven -->
                            <label>Approved Person</label>
                            <!-- TODO(ui_text): component_library_not_modelled -->
                            <!-- TODO(widget): au:completeStaff bound to approvedStaff not emitted: widget_not_proven -->
                            <button type="button" (click)="createAmmendmentTable()" [disabled]="submitting()">Search Created Date</button>
                            <button type="button" (click)="createAmmendmentTableApprovedDate()" [disabled]="submitting()">Search Approved Date</button>
      <!-- TODO(widget): p:dataTable bound to staffAmendmentFormController.amendmentForms not emitted: endpoint_not_available -->
                          </div>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class HrFormStaffAmendment1Component implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly toShiftsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    code: [''],
    fromStaffShift: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromStaffShiftSecond: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toShift: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toShiftSecond: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    approvedAt: [null as string | null],
    comments: [''],
  });


  protected staffAmendmentFormController: { toShifts: Record<string, string>[]; fromDate: string | null; toDate: string | null } = { toShifts: [], fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly staffAmendmentFormControllerApi: StaffAmendmentFormControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-form-staff-amendment-1-xhtml');
    this.staffAmendmentFormControllerApi.getToShifts().subscribe({
      next: (value) => { this.staffAmendmentFormController.toShifts = value;  },
      error: (error: unknown) => { console.error('staffAmendmentFormController.toShifts', error); },
    });
    this.staffAmendmentFormControllerApi.getFromDate().subscribe({
      next: (value) => { this.staffAmendmentFormController.fromDate = value; /* TODO(read): scalar_control_not_proven: staffAmendmentFormController.fromDate */ },
      error: (error: unknown) => { console.error('staffAmendmentFormController.fromDate', error); },
    });
    this.staffAmendmentFormControllerApi.getToDate().subscribe({
      next: (value) => { this.staffAmendmentFormController.toDate = value; /* TODO(read): scalar_control_not_proven: staffAmendmentFormController.toDate */ },
      error: (error: unknown) => { console.error('staffAmendmentFormController.toDate', error); },
    });
    this.staffAmendmentFormControllerApi.getToShifts().subscribe({
      next: (value) => { this.toShiftsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('staffAmendmentFormController.toShifts items', error); },
    });
  }

  protected fetchFromStaffShift(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currAmendmentForm.fromDate:widget_type_unproven: staffAmendmentFormController.fetchFromStaffShift
    // business logic not yet extracted for fetchFromStaffShift — see eir::uir's module docs
    console.warn("fetchFromStaffShift: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fetchToShift(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currAmendmentForm.fromDate:widget_type_unproven: staffAmendmentFormController.fetchToShift
    // business logic not yet extracted for fetchToShift — see eir::uir's module docs
    console.warn("fetchToShift: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveAmendmentForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currAmendmentForm.fromDate:widget_type_unproven: staffAmendmentFormController.saveAmendmentForm
    // business logic not yet extracted for saveAmendmentForm — see eir::uir's module docs
    console.warn("saveAmendmentForm: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clear(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currAmendmentForm.fromDate:widget_type_unproven: staffAmendmentFormController.clear
    // business logic not yet extracted for clear — see eir::uir's module docs
    console.warn("clear: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected deleteAmmendmentForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currAmendmentForm.fromDate:widget_type_unproven: staffAmendmentFormController.deleteAmmendmentForm
    // business logic not yet extracted for deleteAmmendmentForm — see eir::uir's module docs
    console.warn("deleteAmmendmentForm: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createAmmendmentTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currAmendmentForm.fromDate:widget_type_unproven: staffAmendmentFormController.createAmmendmentTable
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
    // TODO(call): dto_not_derivable: control_unproven:currAmendmentForm.fromDate:widget_type_unproven: staffAmendmentFormController.createAmmendmentTableApprovedDate
    // business logic not yet extracted for createAmmendmentTableApprovedDate — see eir::uir's module docs
    console.warn("createAmmendmentTableApprovedDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
