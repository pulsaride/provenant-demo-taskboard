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
import { FingerPrintRecordControllerApi } from '../api/finger-print-record-controller.api';

@Component({
  selector: 'app-hr-staff-finger-edit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveStaffFinger()" data-legacy-body>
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
            <!-- TODO(ui_text): layout_incomplete_row -->
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Leave Form Details</span></div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_attributes_unsupported:child -->
                <label>Staff : </label>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(widget): au:completeStaff bound to staff not emitted: widget_not_proven -->
                <label>Finger Print Record Type</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="fingerPrintRecordType" formControlName="fingerPrintRecordType">
                  <option [ngValue]="null">Select Finger Print Record Type</option>
                  @for (item of fingerPrintRecordTypeOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <label>Day Type</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="dayType" formControlName="dayType">
                  <option [ngValue]="null">Select Day Type</option>
                  @for (item of dayTypesOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <label>Time Type</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="times" formControlName="times">
                  <option [ngValue]="null">Select Time Type</option>
                  @for (item of timesesOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <label>Record Time Stamp Date</label>
                <!-- TODO(widget): p:calendar bound to recordTimeStamp not emitted: widget_type_unproven -->
                <label>Staff : </label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="retired" type="checkbox" formControlName="retired" />
                <button type="submit" [disabled]="submitting()">Save</button>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class HrStaffFingerEditComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly fingerPrintRecordTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly dayTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly timesesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fingerPrintRecordType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dayType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    times: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    retired: [false],
  });


  protected fingerPrintRecordController: { fingerPrintRecordType: Record<string, string>[]; dayTypes: Record<string, string>[]; timeses: Record<string, string>[] } = { fingerPrintRecordType: [], dayTypes: [], timeses: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly fingerPrintRecordControllerApi: FingerPrintRecordControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-staff-finger-edit-xhtml');
    this.fingerPrintRecordControllerApi.getFingerPrintRecordType().subscribe({
      next: (value) => { this.fingerPrintRecordController.fingerPrintRecordType = value;  },
      error: (error: unknown) => { console.error('fingerPrintRecordController.fingerPrintRecordType', error); },
    });
    this.fingerPrintRecordControllerApi.getDayTypes().subscribe({
      next: (value) => { this.fingerPrintRecordController.dayTypes = value;  },
      error: (error: unknown) => { console.error('fingerPrintRecordController.dayTypes', error); },
    });
    this.fingerPrintRecordControllerApi.getTimeses().subscribe({
      next: (value) => { this.fingerPrintRecordController.timeses = value;  },
      error: (error: unknown) => { console.error('fingerPrintRecordController.timeses', error); },
    });
    this.fingerPrintRecordControllerApi.getFingerPrintRecordType().subscribe({
      next: (value) => { this.fingerPrintRecordTypeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('fingerPrintRecordController.fingerPrintRecordType items', error); },
    });
    this.fingerPrintRecordControllerApi.getDayTypes().subscribe({
      next: (value) => { this.dayTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('fingerPrintRecordController.dayTypes items', error); },
    });
    this.fingerPrintRecordControllerApi.getTimeses().subscribe({
      next: (value) => { this.timesesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('fingerPrintRecordController.timeses items', error); },
    });
  }

  protected saveStaffFinger(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fingerPrintRecord.recordTimeStamp:widget_type_unproven: fingerPrintRecordController.saveStaffFinger
    // business logic not yet extracted for saveStaffFinger — see eir::uir's module docs
    console.warn("saveStaffFinger: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
