import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { EnumControllerApi } from '../api/enum-controller.api';
import { WebUserControllerApi } from '../api/web-user-controller.api';
import { Dashboard, WebUserControllerWebUserDashboardsView } from '../api/models';

@Component({
  selector: 'app-admin-manage-dashboards',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="addWebUserDashboard()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1526')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><i class="fa fa-tachometer-alt"></i>&ngsp;<label class="mx-2">Manage Dashboards</label></span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_incomplete_row -->
            <label>User Name</label>
            <label>:</label>
            <span>{{ displayValues.name }}</span>
            <label>Dashboard</label>
            <label>:</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="dashboard" formControlName="dashboard">
              <option [ngValue]="null">Select</option>
              @for (item of dashboardTypesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <button type="submit" [disabled]="submitting()">Add </button>
            <table>
              <thead>
                <tr>
                  <th style="width: 50px">Index</th>
                  <th>Section</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                @for (d of webUserController.webUserDashboards; track $index) {
                  <tr>
                    <td>
                        <!-- TODO(ui_text): output_label_text_not_carried -->
                    </td>
                    <td>
      <!-- TODO(widget): element bound to webUserController.webUserDashboards not emitted: not_modelled_in_repeat -->
                    </td>
                    <td>
                        <!-- TODO(ui_text): tooltip_attribute_noted:hideDelay -->
                        <!-- TODO(ui_text): tooltip_attribute_noted:showDelay -->
                        <span title="Remove">
      <!-- TODO(widget): p:command bound to removeWebUserDashboard not emitted: row_command_not_carried:property_action_listener -->
                          <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
                        </span>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      }
    </form>
  `,
})
export class AdminManageDashboardsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly dashboardTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    dashboard: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { dashboardTypes: Record<string, string>[] } = { dashboardTypes: [] };

  protected webUserController: { dashboard: Dashboard | null; webUserDashboards: WebUserControllerWebUserDashboardsView[] } = { dashboard: null, webUserDashboards: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly webUserControllerApi: WebUserControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-manage-dashboards-xhtml');
    this.webUserControllerApi.getDashboard().subscribe({
      next: (value) => { this.webUserController.dashboard = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } },
      error: (error: unknown) => { console.error('webUserController.dashboard', error); },
    });
    this.enumControllerApi.getDashboardTypes().subscribe({
      next: (value) => { this.enumController.dashboardTypes = value;  },
      error: (error: unknown) => { console.error('enumController.dashboardTypes', error); },
    });
    this.webUserControllerApi.getWebUserDashboards().subscribe({
      next: (value) => { this.webUserController.webUserDashboards = value;  },
      error: (error: unknown) => { console.error('webUserController.webUserDashboards', error); },
    });
    this.enumControllerApi.getDashboardTypes().subscribe({
      next: (value) => { this.dashboardTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.dashboardTypes items', error); },
    });
  }

  protected addWebUserDashboard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: webUserController.addWebUserDashboard
    // business logic not yet extracted for addWebUserDashboard — see eir::uir's module docs
    console.warn("addWebUserDashboard: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
