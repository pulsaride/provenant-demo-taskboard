import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ShiftTableControllerApi } from '../api/shift-table-controller.api';
import { ShiftTableControllerMakeNullRequest, ShiftTableControllerMakeTableNullRequest } from '../api/models';

@Component({
  selector: 'app-hr-shift-table-by-staff',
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
        <table class="alignTop">
          <tbody>
            <tr>
              <td>
                <!-- TODO(ui_text): layout_attributes_unsupported:child -->
                <label>From Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
                <label>To Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
                <label>Employee : </label>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
                <!-- TODO(ui_text): layout_incomplete_row -->
                <button type="button" (click)="makeTableNull()" [disabled]="submitting()">Fill Old Roster</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Go to Back </button>
              </td>
              <td>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Links</span></div>
                  <div class="ui-panel-content"><!-- TODO(ui_text): layout_incomplete_row --><!-- TODO(ui_text): command_text_not_carried --></div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div class="ui-panel">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <!-- TODO(ui_text): output_label_text_not_carried -->
              <br>
              <span>{{ displayValues.fromDate }}</span>
              <label> To </label>
              <span>{{ displayValues.toDate }}</span>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): data_component_not_modelled -->
            <!-- TODO(widget): p:dataGrid bound to shiftTableController.shiftTables not emitted: repeat_source_unproven -->
          </div>
        </div>
        <div class="ui-panel">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <!-- TODO(ui_text): output_label_text_not_carried -->
              <br>
              <span>{{ displayValues.fromDate }}</span>
              <label> To </label>
              <span>{{ displayValues.toDate }}</span>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): data_component_not_modelled -->
            <!-- TODO(widget): p:dataGrid bound to shiftTableController.shiftTables not emitted: repeat_source_unproven -->
          </div>
        </div>
      }
      <button type="button" routerLink="/hr-shift-table">hr-shift-table</button>
      <button type="button" routerLink="/hr-shift-table-finger-print-by-staff">hr-shift-table-finger-print-by-staff</button>
    </form>
  `,
})
export class HrShiftTableByStaffComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected shiftTableController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly shiftTableControllerApi: ShiftTableControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_shift_table_by_staff.xhtml@1855)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_shift_table_by_staff.xhtml@2048)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-shift-table-by-staff-xhtml');
    this.shiftTableControllerApi.getFromDate().subscribe({
      next: (value) => { this.shiftTableController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('shiftTableController.fromDate', error); },
    });
    this.shiftTableControllerApi.getToDate().subscribe({
      next: (value) => { this.shiftTableController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('shiftTableController.toDate', error); },
    });
  }

  protected makeTableNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: shiftTableController.makeTableNull
    // business logic not yet extracted for makeTableNull — see eir::uir's module docs
    console.warn("makeTableNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: shiftTableController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
