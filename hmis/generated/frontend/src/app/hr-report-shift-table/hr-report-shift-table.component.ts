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
import { ShiftTableControllerApi } from '../api/shift-table-controller.api';
import { ShiftTableControllerMakeTableNullRequest, ShiftTableControllerSelectRosterLstenerRequest } from '../api/models';

@Component({
  selector: 'app-hr-report-shift-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="makeTableNull()" data-legacy-body>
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
        <table>
          <tbody>
            <tr>
              <td><label>From Date</label></td>
              <td>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
              </td>
            </tr>
            <tr>
              <td><label>To Date</label></td>
              <td>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
              </td>
            </tr>
            <tr>
              <td><label>Roster</label></td>
              <td>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="roster" formControlName="roster" (change)="ajax_roster_change()">
                  <option [ngValue]="null">Select Roster</option>
                  @for (item of itemsOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
              </td>
            </tr>
          </tbody>
        </table>
        <!-- TODO(ui_text): layout_incomplete_row -->
        <button type="submit" [disabled]="submitting()">Fill Roster</button>
        <!-- TODO(ui_text): command_text_not_carried -->
        <!-- TODO(ui_text): command_text_not_carried -->
        <div class="ui-panel noBorder summeryBorder">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <!-- TODO(ui_text): output_label_text_not_carried -->
              <br>
              <span>{{ displayValues.fromDate }}</span>
              <label> To </label>
              <span>{{ displayValues.toDate }}</span>
              <br>
              <label>* This report consider only analized Times Only for Time</label>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): data_component_not_modelled -->
            <!-- TODO(widget): p:dataGrid bound to shiftTableController.shiftTables not emitted: repeat_source_unproven -->
          </div>
        </div>
      }
    </form>
  `,
})
export class HrReportShiftTableComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    roster: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected rosterController: { items: Record<string, string>[] } = { items: [] };

  protected shiftTableController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly rosterControllerApi: RosterControllerApi,
    private readonly shiftTableControllerApi: ShiftTableControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_report_shift_table.xhtml@1955)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-report-shift-table-xhtml');
    this.shiftTableControllerApi.getFromDate().subscribe({
      next: (value) => { this.shiftTableController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('shiftTableController.fromDate', error); },
    });
    this.shiftTableControllerApi.getToDate().subscribe({
      next: (value) => { this.shiftTableController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('shiftTableController.toDate', error); },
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

  protected makeTableNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, roster: this.form.getRawValue().roster, toDate: this.form.getRawValue().toDate } as unknown as ShiftTableControllerMakeTableNullRequest;
    this.shiftTableControllerApi.makeTableNull(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeTableNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_roster_change(): void {
    if (this.form.controls['roster'].invalid) {
      this.form.controls['roster'].markAsTouched();
      return;
    }
    const body = { roster: this.form.getRawValue().roster } as unknown as ShiftTableControllerSelectRosterLstenerRequest;
    this.shiftTableControllerApi.selectRosterLstener(body).subscribe({
      next: () => {
        this.reload_lst();
      },
      error: (error: unknown) => {
        console.error('selectRosterLstener', error);
      },
    });
  }

  private reload_lst(): void {
  }
}
