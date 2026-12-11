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
import { RosterControllerApi } from '../api/roster-controller.api';

@Component({
  selector: 'app-hr-staff-shift-edit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveStaffShift()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Staff Shift</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_incomplete_row -->
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Staff Shift Details</span></div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_attributes_unsupported:child -->
                <label>Staff : </label>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(widget): au:completeStaff bound to staff not emitted: widget_not_proven -->
                <label>ID</label>
                <span>{{ displayValues.id }}</span>
                <label>Shift Name</label>
                <span>{{ displayValues.name }}</span>
                <label>Shift Date</label>
                <!-- TODO(widget): p:calendar bound to shiftDate not emitted: widget_type_unproven -->
                <label>Shift Start Time</label>
                <!-- TODO(widget): p:calendar bound to shiftStartTime not emitted: widget_type_unproven -->
                <label>Shift End Time</label>
                <!-- TODO(widget): p:calendar bound to shiftEndTime not emitted: widget_type_unproven -->
                <label>Multiply</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="multiplyingFactorOverTime" type="text" formControlName="multiplyingFactorOverTime" />
                <label>Basi Per Sec</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="overTimeValuePerSecond" type="text" formControlName="overTimeValuePerSecond" />
                <label>Slary Mul Factor</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="multiplyingFactorSalary" type="text" formControlName="multiplyingFactorSalary" />
                <label>Leave Type</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="leaveType" type="text" formControlName="leaveType" />
                <label>Roster</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="roster" type="text" autocomplete="off" [value]="label_roster()" (input)="suggest_roster($any($event.target).value)" (blur)="blur_roster()" />
      <ul role="listbox" [hidden]="suggestions_roster().length === 0">@for (suggestion of suggestions_roster(); track suggestion['value']) {<li role="option" (mousedown)="pick_roster(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                <label>Delete StaffShift: </label>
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
export class HrStaffShiftEditComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { id: number; name: string } = { id: 0, name: '' };
  protected readonly form = this.fb.nonNullable.group({
    multiplyingFactorOverTime: [0],
    overTimeValuePerSecond: [0],
    multiplyingFactorSalary: [0],
    leaveType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    roster: [''],
    retired: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly rosterControllerApi: RosterControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-staff-shift-edit-xhtml');
  }

  protected saveStaffShift(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:staffshift.shiftDate:widget_type_unproven: staffShiftController.saveStaffShift
    // business logic not yet extracted for saveStaffShift — see eir::uir's module docs
    console.warn("saveStaffShift: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_roster = signal<readonly Record<string, string>[]>([]);
  protected readonly label_roster = signal<string>('');

  protected suggest_roster(text: string): void {
    this.label_roster.set(text);
    this.form.get('roster')?.setValue('');
    if (text.length < 1) {
      this.suggestions_roster.set([]);
      return;
    }
    this.rosterControllerApi.getCompleteRoster({ query: text }).subscribe({
      next: (list) => this.suggestions_roster.set(list ?? []),
      error: (error: unknown) => console.error('completeRoster', error),
    });
  }

  protected pick_roster(suggestion: Record<string, string>): void {
    this.label_roster.set(suggestion['label']);
    this.form.get('roster')?.setValue(suggestion['value']);
    this.suggestions_roster.set([]);
  }

  protected blur_roster(): void {
    this.suggestions_roster.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('roster')?.value === '') {
      this.label_roster.set('');
    }
  }
}
