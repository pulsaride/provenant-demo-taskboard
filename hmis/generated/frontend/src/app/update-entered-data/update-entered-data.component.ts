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
import { ChannelScheduleControllerApi } from '../api/channel-schedule-controller.api';
import { DataAdministrationControllerApi } from '../api/data-administration-controller.api';
import { HrReportControllerApi } from '../api/hr-report-controller.api';
import { PharmacyItemExcelManagerApi } from '../api/pharmacy-item-excel-manager.api';
import { StaffControllerApi } from '../api/staff-controller.api';
import { StaffShiftControllerApi } from '../api/staff-shift-controller.api';

@Component({
  selector: 'app-update-entered-data',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Update Entered Data</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-3">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="resetSessionBillNumberType()" [disabled]="submitting()">Reset Item Session Number Type</button>
                <button type="button" (click)="resetSessionNumbers()" [disabled]="submitting()">Reset Channel Session Number</button>
                <button type="button" (click)="updateBillDeptID()" [disabled]="submitting()">Set Dept ID To Bills</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="resetInwardChargeType()" [disabled]="submitting()">Reset Inward Charge Type </button>
                <button type="button" (click)="resetFinalBillPaidValue()" [disabled]="submitting()">Reset Paid Amount </button>
                <button type="button" (click)="restCreditUsedAmount()" [disabled]="submitting()">Set Credit Used Amount </button>
                <button type="button" (click)="resetMarginAndDiscountAndNetTotal()" [disabled]="submitting()">Set Margin,Discount,NetTotal To Bill </button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="removeStoreItem()" [disabled]="submitting()">Remove Store Item</button>
                <button type="button" (click)="updateCancelGRN()" [disabled]="submitting()">Update Cancel GRN Net Totals</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="updateStaffShiftWithRoster()" [disabled]="submitting()">Set Roster To Staff Shift</button>
                <button type="button" (click)="updateCodeToIntege()" [disabled]="submitting()">Update Staff Code to Integer</button>
                <button type="button" (click)="updateStaffShiftStartTimeAndEndTime()" [disabled]="submitting()">Update Staff Shift Start End Time</button>
                <button type="button" (click)="updateOverTimeValuePerSecond()" [disabled]="submitting()">Update Over Time Value Per Sec Staff Shift</button>
                <button type="button" (click)="updateHoliday()" [disabled]="submitting()">Update Holiday Staff Shift</button>
                <button type="button" (click)="updateAutomaticData()" [disabled]="submitting()">Update Automatic Leave Date</button>
                <button type="button" (click)="updateLateLeaveData()" [disabled]="submitting()">Update Late No Pay</button>
                <button type="button" (click)="updateStaffPaysheetComponent()" [disabled]="submitting()">Update Staff Paysheet Componet</button>
                <button type="button" (click)="resetSystemLeave()" [disabled]="submitting()">Reset Automated Leave</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="createAllSessionAsVatable()" [disabled]="submitting()">Active VAT For All Channel Sessions</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="createAllSessionAsChannel()" [disabled]="submitting()">Mark All Channel Sessions As Channel</button>
              </div>
              <div class="col-md-9"></div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class UpdateEnteredDataComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelScheduleControllerApi: ChannelScheduleControllerApi,
    private readonly dataAdministrationControllerApi: DataAdministrationControllerApi,
    private readonly hrReportControllerApi: HrReportControllerApi,
    private readonly pharmacyItemExcelManagerApi: PharmacyItemExcelManagerApi,
    private readonly staffControllerApi: StaffControllerApi,
    private readonly staffShiftControllerApi: StaffShiftControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-data-admin-update-entered-data-xhtml');
  }

  protected resetSessionBillNumberType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyItemExcelManagerApi.resetSessionBillNumberType().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('resetSessionBillNumberType', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetSessionNumbers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelScheduleControllerApi.resetSessionNumbers().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('resetSessionNumbers', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateBillDeptID(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyItemExcelManagerApi.updateBillDeptID().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('updateBillDeptID', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetInwardChargeType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyItemExcelManagerApi.resetInwardChargeType().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('resetInwardChargeType', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetFinalBillPaidValue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyItemExcelManagerApi.resetFinalBillPaidValue().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('resetFinalBillPaidValue', error);
        this.submitting.set(false);
      },
    });
  }

  protected restCreditUsedAmount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyItemExcelManagerApi.restCreditUsedAmount().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('restCreditUsedAmount', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetMarginAndDiscountAndNetTotal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyItemExcelManagerApi.resetMarginAndDiscountAndNetTotal().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('resetMarginAndDiscountAndNetTotal', error);
        this.submitting.set(false);
      },
    });
  }

  protected removeStoreItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyItemExcelManagerApi.removeStoreItem().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('removeStoreItem', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateCancelGRN(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyItemExcelManagerApi.updateCancelGRN().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('updateCancelGRN', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateStaffShiftWithRoster(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyItemExcelManagerApi.updateStaffShiftWithRoster().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('updateStaffShiftWithRoster', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateCodeToIntege(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffControllerApi.updateCodeToIntege().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('updateCodeToIntege', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateStaffShiftStartTimeAndEndTime(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffShiftControllerApi.updateStaffShiftStartTimeAndEndTime().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('updateStaffShiftStartTimeAndEndTime', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateOverTimeValuePerSecond(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.hrReportControllerApi.updateOverTimeValuePerSecond().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('updateOverTimeValuePerSecond', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateHoliday(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.hrReportControllerApi.updateHoliday().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('updateHoliday', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateAutomaticData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.hrReportControllerApi.updateAutomaticData().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('updateAutomaticData', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateLateLeaveData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.hrReportControllerApi.updateLateLeaveData().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('updateLateLeaveData', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateStaffPaysheetComponent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.hrReportControllerApi.updateStaffPaysheetComponent().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('updateStaffPaysheetComponent', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetSystemLeave(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.hrReportControllerApi.resetSystemLeave().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('resetSystemLeave', error);
        this.submitting.set(false);
      },
    });
  }

  protected createAllSessionAsVatable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataAdministrationControllerApi.createAllSessionAsVatable().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createAllSessionAsVatable', error);
        this.submitting.set(false);
      },
    });
  }

  protected createAllSessionAsChannel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataAdministrationControllerApi.createAllSessionAsChannel().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createAllSessionAsChannel', error);
        this.submitting.set(false);
      },
    });
  }
}
