import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ServiceFeeControllerApi } from '../api/service-fee-controller.api';

@Component({
  selector: 'app-opd-service-fee',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveCharge()" data-legacy-body>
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
        <div class="ui-growl ui-widget">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Service Fees</span></div>
          <div class="ui-panel-content">
            <table class="ui-panelgrid">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell">
                    <table class="ui-panelgrid">
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Select Service</label></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(widget): p:autoComplete bound to currentIx not emitted: entity_converter_not_proven:source_shape -->
                            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Total For Locals</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.total }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Total for Foreigners</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.totalFfee }}</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell">
                    <table id="gpVeda" class="alignTop">
                      <tbody>
                        <tr>
                          <td>
                            <div class="ui-panel">
                              <div class="ui-panel-titlebar"><span class="ui-panel-title">Charge Detail</span></div>
                              <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to serviceFeeController.charges not emitted: endpoint_not_available -->
                              </div>
                            </div>
                          </td>
                          <td>
                            <div class="ui-panel">
                              <!-- TODO(ui_text): layout_id_not_carried -->
                              <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Add New Charges</label></span></div>
                              <div class="ui-panel-content">
                                <!-- TODO(ui_text): layout_incomplete_row -->
                                Fee Name
                                <!-- TODO(ui_text): label_not_extracted -->
                                <input id="name" type="text" formControlName="name" />
                                <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
                                Fee Type
                                <!-- TODO(ui_text): label_not_extracted -->
                                <select id="feeType" formControlName="feeType">
                                  <option [ngValue]="null">Select Fee Type</option>
                                  @for (item of feeTypesOptions(); track $index) {
                                    <option [ngValue]="item.value">{{ item.label }}</option>
                                  }
                                </select>
                                <!-- TODO(widget-attributes): attributes bound to feeType not reproduced: size -->
                                Speciality
                                <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape -->
                                Staff
                                <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
                                Institution
                                <!-- TODO(ui_text): label_not_extracted -->
                                <select id="institution" formControlName="institution">
                                  <option [ngValue]="null">Select Institution</option>
                                  @for (item of companiesOptions(); track $index) {
                                    <option [ngValue]="item.value">{{ item.label }}</option>
                                  }
                                </select>
                                <!-- TODO(widget-attributes): attributes bound to institution not reproduced: size -->
                                Department
                                <!-- TODO(ui_text): label_not_extracted -->
                                <select id="department" formControlName="department">
                                  <option [ngValue]="null">Select Department</option>
                                  @for (item of institutionDepatrmentsOptions(); track $index) {
                                    <option [ngValue]="item.value">{{ item.label }}</option>
                                  }
                                </select>
                                <!-- TODO(widget-attributes): attributes bound to department not reproduced: size -->
                                Local Fee
                                <!-- TODO(ui_text): label_not_extracted -->
                                <input id="fee" type="text" formControlName="fee" />
                                <!-- TODO(widget-attributes): attributes bound to fee not reproduced: autocomplete -->
                                Foreign Fee
                                <!-- TODO(ui_text): label_not_extracted -->
                                <input id="ffee" type="text" formControlName="ffee" />
                                <!-- TODO(widget-attributes): attributes bound to ffee not reproduced: autocomplete -->
                                <button type="submit" class="buttons" [disabled]="submitting()">Add </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;serviceFeeController.createCharges()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;gpDetail&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dtbFee&#39;,view).clientId&#125;) bound to serviceFeeController.currentIx: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=remove dtbFee update=:#&#123;p:resolveFirstComponentWithId(&#39;lblTotal&#39;,view).clientId&#125; dtbFee) bound to serviceFeeController.removeFee: ajax_process_target_unresolved:remove -->
      <!-- TODO(f:ajax event=select process=cmbSpe update=cmbDoc) bound to serviceFeeController.currentFee.speciality: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keypress process=cmbSpe) bound to serviceFeeController.currentFee.staff: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change process=cmbInstitution update=cmbDepartment) bound to institution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class OpdServiceFeeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly feeTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; totalFfee: number } = { total: 0, totalFfee: 0 };
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    feeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fee: [0],
    ffee: [0],
  });


  protected serviceFeeController: { institutionDepatrments: Record<string, string>[] } = { institutionDepatrments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly serviceFeeControllerApi: ServiceFeeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-service-fee-xhtml');
    this.serviceFeeControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.serviceFeeController.institutionDepatrments = value;  },
      error: (error: unknown) => { console.error('serviceFeeController.institutionDepatrments', error); },
    });
    this.enumControllerApi.getFeeTypes$1().subscribe({
      next: (value) => { this.feeTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.feeTypes~1 items', error); },
    });
    this.serviceFeeControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('serviceFeeController.institutionDepatrments items', error); },
    });
  }

  protected saveCharge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: serviceFeeController.saveCharge
    // business logic not yet extracted for saveCharge — see eir::uir's module docs
    console.warn("saveCharge: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
