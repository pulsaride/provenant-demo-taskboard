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
import { WorkingTimeControllerApi } from '../api/working-time-controller.api';
import { WorkingTimeControllerStaffPaymentsCompletedView } from '../api/models';

@Component({
  selector: 'app-pay-doctor-bills',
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="navigateBackToDoctorSelect()" [disabled]="submitting()">Back</button>
        <label>Doctor / Staff</label>
        <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:force_selection_absent -->
        <button type="button" (click)="selectStaffForOpdPaymentForShifts()" [disabled]="submitting()">Select</button>
        <label>Doctor</label>
      <!-- TODO(widget): output bound to workingTimeController.staff.person.name not emitted: endpoint_not_available -->
        <label>From Date</label>
        <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven -->
        <label>To Date</label>
        <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven -->
        <button type="button" (click)="calculateStaffPayments()" [disabled]="submitting()">Process</button>
        <table>
          <thead>
            <tr>
              <th>Paid Date</th>
              <th>Paid Value</th>
            </tr>
          </thead>
          <tbody>
            @for (b of workingTimeController.staffPaymentsCompleted; track $index) {
              <tr>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
                </td>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                </td>
              </tr>
            }
          </tbody>
        </table>
      }
    </form>
  `,
})
export class PayDoctorBillsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected workingTimeController: { fromDate: string | null; toDate: string | null; staffPaymentsCompleted: WorkingTimeControllerStaffPaymentsCompletedView[] } = { fromDate: null, toDate: null, staffPaymentsCompleted: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly workingTimeControllerApi: WorkingTimeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-pay-doctor-bills-xhtml');
    this.workingTimeControllerApi.getFromDate().subscribe({
      next: (value) => { this.workingTimeController.fromDate = value; /* TODO(read): scalar_control_not_proven: workingTimeController.fromDate */ },
      error: (error: unknown) => { console.error('workingTimeController.fromDate', error); },
    });
    this.workingTimeControllerApi.getToDate().subscribe({
      next: (value) => { this.workingTimeController.toDate = value; /* TODO(read): scalar_control_not_proven: workingTimeController.toDate */ },
      error: (error: unknown) => { console.error('workingTimeController.toDate', error); },
    });
    this.workingTimeControllerApi.getStaffPaymentsCompleted().subscribe({
      next: (value) => { this.workingTimeController.staffPaymentsCompleted = value;  },
      error: (error: unknown) => { console.error('workingTimeController.staffPaymentsCompleted', error); },
    });
  }

  protected navigateBackToDoctorSelect(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: workingTimeController.navigateBackToDoctorSelect
    // business logic not yet extracted for navigateBackToDoctorSelect — see eir::uir's module docs
    console.warn("navigateBackToDoctorSelect: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected selectStaffForOpdPaymentForShifts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: workingTimeController.selectStaffForOpdPaymentForShifts
    // business logic not yet extracted for selectStaffForOpdPaymentForShifts — see eir::uir's module docs
    console.warn("selectStaffForOpdPaymentForShifts: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/pay_doctor_bills.xhtml)
    this.submitting.set(false);
  }

  protected calculateStaffPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: workingTimeController.calculateStaffPayments
    // business logic not yet extracted for calculateStaffPayments — see eir::uir's module docs
    console.warn("calculateStaffPayments: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
