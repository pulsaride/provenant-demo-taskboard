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
import { RosterControllerApi } from '../api/roster-controller.api';
import { StaffShiftControllerApi } from '../api/staff-shift-controller.api';

@Component({
  selector: 'app-hr-shift-replace',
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
        <!-- TODO(ui_text): layout_attributes_unsupported:child -->
        <label>From Date</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fromDate" type="text" formControlName="fromDate" />
        <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
        <label>To Date</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="toDate" type="text" formControlName="toDate" />
        <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
        <label>Roster</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="roster" formControlName="roster" (change)="ajax_roster_change()">
          <option [ngValue]="null">Select Roster</option>
          @for (item of itemsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <label>Shift</label>
        <!-- TODO(widget): p:autoComplete bound to shift not emitted: widget_attributes_unsupported (autocomplete) -->
        <label>Leaved Staff</label>
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(widget): hr:completeRosterStaff bound to staff not emitted: widget_not_proven -->
        <button type="button" (click)="fetchLeavedStaffShift()" [disabled]="submitting()">Process Leaved Shift</button>
        <label>Staff Leave Shift</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="staffShift" formControlName="staffShift">
          <option [ngValue]="null">Select Staff Shift</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <label>Replacing Staff</label>
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(widget): hr:completeRosterStaff bound to replacingStaff not emitted: widget_not_proven -->
        <button type="button" (click)="replace()" [disabled]="submitting()">Replace</button>
      }
    </form>
  `,
})
export class HrShiftReplaceComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    roster: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    staffShift: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected rosterController: { items: Record<string, string>[] } = { items: [] };

  protected staffShiftController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly rosterControllerApi: RosterControllerApi,
    private readonly staffShiftControllerApi: StaffShiftControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-shift-replace-xhtml');
    this.staffShiftControllerApi.getFromDate().subscribe({
      next: (value) => { this.staffShiftController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('staffShiftController.fromDate', error); },
    });
    this.staffShiftControllerApi.getToDate().subscribe({
      next: (value) => { this.staffShiftController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('staffShiftController.toDate', error); },
    });
    this.rosterControllerApi.getItems().subscribe({
      next: (value) => { this.rosterController.items = value;  },
      error: (error: unknown) => { console.error('rosterController.items', error); },
    });
    this.rosterControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('rosterController.items items', error); },
    });
  }

  protected fetchLeavedStaffShift(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field staff: entity_relation: staffShiftController.fetchLeavedStaffShift
    // business logic not yet extracted for fetchLeavedStaffShift — see eir::uir's module docs
    console.warn("fetchLeavedStaffShift: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected replace(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field staff: entity_relation: staffShiftController.replace
    // business logic not yet extracted for replace — see eir::uir's module docs
    console.warn("replace: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_roster_change(): void {
    if (this.form.controls['roster'].invalid) {
      this.form.controls['roster'].markAsTouched();
      return;
    }
    this.staffShiftControllerApi.selectRosterListener().subscribe({
      next: () => {
        this.reload_shift();
      },
      error: (error: unknown) => {
        console.error('selectRosterListener', error);
      },
    });
  }

  private reload_shift(): void {
  }
}
