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
import { ConversationContext } from '../api/conversation';
import { CommonFunctionsProxyApi } from '../api/common-functions-proxy.api';
import { RosterControllerApi } from '../api/roster-controller.api';
import { RosterStaffControllerApi } from '../api/roster-staff-controller.api';
import { RosterStaffControllerAddRequest, RosterStaffControllerCreateStaffRequest, RosterStaffControllerStaffListView } from '../api/models';

@Component({
  selector: 'app-hr-staff-roster',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="add()" data-legacy-body>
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
        <span class="h1">Manage Staff Roster</span>
        <div class="row m-3">
          <div class="col-3">
            <div class="row m-3">
              <div class="col-3"></div>
              <div class="col-9">
                <label for="currentRoster">Roster</label>
                <select id="currentRoster" formControlName="currentRoster" (change)="ajax_currentRoster_change()">
                  <option [ngValue]="null">Select Roster</option>
                  @for (item of itemsOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
              </div>
            </div>
            <div class="row m-3">
              <div class="col-3"><label>Staff</label></div>
              <div class="col-9">
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(widget): hr:completeStaff bound to currentStaff not emitted: widget_not_proven -->
              </div>
            </div>
          </div>
          <div class="col-3">
            <div class="m-2">
              <button type="submit" class="m-1" [disabled]="submitting()">Add Staff</button>
            </div>
          </div>
        </div>
        <div class="ui-panel m-3 noBorder summeryBorder">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><!-- TODO(ui_text): command_text_not_carried --></span></div>
          <div class="ui-panel-content">
            <table>
              <!-- TODO(widget): p:dataTable facet table:header not emitted: table_facet_not_carried (conditional_content) -->
              <thead>
                <tr>
                  <th>Staff</th>
                  <th>Code</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                @for (s of rosterStaffController.staffList; track $index) {
                  <tr>
                    <td>
      <!-- TODO(widget): element bound to rosterStaffController.staffList not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to rosterStaffController.staffList not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
      <!-- TODO(widget): p:command bound to remove not emitted: row_command_not_carried:property_action_listener -->
                        <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
                    </td>
                  </tr>
                }
              </tbody>
            </table>
            <div>
              <!-- TODO(ui_text): output_label_text_not_carried -->
              <label>Print At : </label>
              <span>{{ displayValues.currentDateTime }}</span>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class HrStaffRosterComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { currentDateTime: string } = { currentDateTime: '' };
  protected readonly form = this.fb.nonNullable.group({
    currentRoster: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  protected rosterController: { items: Record<string, string>[] } = { items: [] };

  protected rosterStaffController: { staffList: RosterStaffControllerStaffListView[] } = { staffList: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly commonFunctionsProxyApi: CommonFunctionsProxyApi,
    private readonly rosterControllerApi: RosterControllerApi,
    private readonly rosterStaffControllerApi: RosterStaffControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-staff-roster-xhtml');
    this.rosterControllerApi.getItems().subscribe({
      next: (value) => { this.rosterController.items = value;  },
      error: (error: unknown) => { console.error('rosterController.items', error); },
    });
    this.commonFunctionsProxyApi.getCurrentDateTime().subscribe({
      next: (value) => { this.commonFunctionsProxy.currentDateTime = value;  },
      error: (error: unknown) => { console.error('commonFunctionsProxy.currentDateTime', error); },
    });
    this.rosterStaffControllerApi.getStaffList().subscribe({
      next: (value) => { this.rosterStaffController.staffList = value;  },
      error: (error: unknown) => { console.error('rosterStaffController.staffList', error); },
    });
    this.rosterControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('rosterController.items items', error); },
    });
  }

  protected add(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentRoster: this.form.getRawValue().currentRoster } as unknown as RosterStaffControllerAddRequest;
    this.rosterStaffControllerApi.add(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('add', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_currentRoster_change(): void {
    if (this.form.controls['currentRoster'].invalid) {
      this.form.controls['currentRoster'].markAsTouched();
      return;
    }
    const body = { currentRoster: this.form.getRawValue().currentRoster } as unknown as RosterStaffControllerCreateStaffRequest;
    this.rosterStaffControllerApi.createStaff(body).subscribe({
      next: () => {
        this.reload_col();
      },
      error: (error: unknown) => {
        console.error('createStaff', error);
      },
    });
  }

  private reload_col(): void {
    this.commonFunctionsProxyApi.getCurrentDateTime().subscribe({
      next: (value) => { this.commonFunctionsProxy.currentDateTime = value;  },
      error: (error: unknown) => { console.error('commonFunctionsProxy.currentDateTime', error); },
    });
    this.rosterStaffControllerApi.getStaffList().subscribe({
      next: (value) => { this.rosterStaffController.staffList = value;  },
      error: (error: unknown) => { console.error('rosterStaffController.staffList', error); },
    });
  }
}
