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
import { ChannellingFeeControllerApi } from '../api/channelling-fee-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-channel-fee',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
          <div class="ui-panel-content">
            <table class="ui-panelgrid">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Speciality</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Doctor</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(widget): p:autoComplete bound to doctor not emitted: entity_converter_not_proven:source_shape -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Session</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(widget): p:selectOneMenu bound to session not emitted: converter_custom (converter) -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"></td>
                  <td class="ui-panelgrid-cell"><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
              </tbody>
            </table>
            <table class="ui-panelgrid alignTop">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(ui_text): layout_attributes_unsupported:widgetVar -->
                    <span>{{ displayValues.total }}</span>
                    <!-- TODO(widget): p:command bound to saveCharge not emitted: command_script_not_carried:onclick -->
                    <table class="ui-panelgrid">
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Fee Name </label></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="name" type="text" formControlName="name" />
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell">Local Fee</td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="fee" type="text" formControlName="fee" />
                            <!-- TODO(widget-attributes): attributes bound to fee not reproduced: autocomplete -->
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell">Foreign Fee</td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="ffee" type="text" formControlName="ffee" />
                            <!-- TODO(widget-attributes): attributes bound to ffee not reproduced: autocomplete -->
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Fee Type </label></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(ui_text): label_not_extracted -->
                            <select id="feeType" formControlName="feeType">
                              <option [ngValue]="null">Select Fee Type</option>
                              @for (item of feeTypesOptions(); track $index) {
                                <option [ngValue]="item.value">{{ item.label }}</option>
                              }
                            </select>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><!-- TODO(ui_text): panel_group_attribute:id --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(ui_text): panel_group_attribute:id -->
                            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                            <!-- TODO(ui_text): label_not_extracted -->
                            <select id="institution" formControlName="institution">
                              <option [ngValue]="null">Select Institution</option>
                              @for (item of companiesOptions(); track $index) {
                                <option [ngValue]="item.value">{{ item.label }}</option>
                              }
                            </select>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><!-- TODO(ui_text): panel_group_attribute:id --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(ui_text): panel_group_attribute:id -->
                            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                            <!-- TODO(ui_text): label_not_extracted -->
                            <select id="department" formControlName="department">
                              <option [ngValue]="null">Select Department</option>
                              @for (item of institutionDepatrmentsOptions(); track $index) {
                                <option [ngValue]="item.value">{{ item.label }}</option>
                              }
                            </select>
                            <!-- TODO(widget-attributes): attributes bound to department not reproduced: size -->
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><!-- TODO(ui_text): panel_group_attribute:id --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(ui_text): panel_group_attribute:id -->
                            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                            <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape -->
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><!-- TODO(ui_text): panel_group_attribute:id --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(ui_text): panel_group_attribute:id -->
                            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                            <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                  <td class="ui-panelgrid-cell">
                    <div class="ui-panel">
                      <div class="ui-panel-content">
                        <!-- TODO(ui_text): layout_id_not_carried -->
      <!-- TODO(widget): p:dataTable bound to channellingFeeController.fees not emitted: endpoint_not_available -->
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
      <!-- TODO(f:ajax event=itemSelect process=acSpeciality update=tbl acDoc lstSelect gpDetail gpList) bound to channellingFeeController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;channellingFeeController.fillSessions()&#125; process=acDoc update=lstSelect gpDetail gpList) bound to channellingFeeController.doctor: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change process=lstSelect update=gpList) bound to channellingFeeController.session: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlg3&#39;).hide(); process=gpDetail lstSelect update=gpList) bound to channellingFeeController.saveCharge: ajax_process_target_unresolved:lstSelect -->
      <!-- TODO(f:ajax event=change process=&#64;this update=lblIns cmbIns lblDep cmbDep lblSpe cmbSpe lblStaff cmbStaff) bound to feeType: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=change process=cmbInstitution update=cmbDepartment) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=select process=cmbSpe update=cmbDoc) bound to channellingFeeController.fee.speciality: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keypress process=cmbSpe) bound to channellingFeeController.fee.staff: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=tbl update=:#&#123;p:resolveFirstComponentWithId(&#39;gpList&#39;,view).clientId&#125;) bound to channellingFeeController.delete: ajax_process_target_unresolved:tbl -->
    </form>
  `,
})
export class ChannelFeeComponent implements OnInit {
  protected readonly feeTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number } = { total: 0 };
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    fee: [0],
    ffee: [0],
    feeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected channellingFeeController: { institutionDepatrments: Record<string, string>[] } = { institutionDepatrments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channellingFeeControllerApi: ChannellingFeeControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-fee-xhtml');
    this.channellingFeeControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.channellingFeeController.institutionDepatrments = value;  },
      error: (error: unknown) => { console.error('channellingFeeController.institutionDepatrments', error); },
    });
    this.enumControllerApi.getFeeTypes$2().subscribe({
      next: (value) => { this.feeTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.feeTypes~2 items', error); },
    });
    this.channellingFeeControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('channellingFeeController.institutionDepatrments items', error); },
    });
  }
}
