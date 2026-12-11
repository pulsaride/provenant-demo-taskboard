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
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-edit-bht',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="save()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Edit BHT Detail(Only For Authorized Persons)</span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">BHT</span></div>
              <div class="ui-panel-content">
                <!-- TODO(widget): p:autoComplete bound to current not emitted: entity_converter_not_proven:converter_attribute (converter) -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="submit" [disabled]="submitting()">Update</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): layout_incomplete_row -->
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Admission</span></div>
                  <div class="ui-panel-content">
                    <label>Date of Admission</label>
                    <!-- TODO(widget): p:calendar bound to dateOfAdmission not emitted: widget_type_unproven -->
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="foriegner" type="checkbox" formControlName="foriegner" />
      <label for="foriegner">Mark as Foreigner</label>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="claimable" type="checkbox" formControlName="claimable" />
      <label for="claimable">Claimable</label>
                  </div>
                </div>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Hospital</span></div>
                  <div class="ui-panel-content">
                    <table>
                      <tbody>
                        <tr>
                          <td><label>Select OPD Doctor</label></td>
                          <td>
                            <!-- TODO(widget): p:autoComplete bound to opdDoctor not emitted: entity_converter_not_proven:source_shape -->
                          </td>
                        </tr>
                        <tr>
                          <td><label>Admission Type </label></td>
                          <td>
                            <!-- TODO(ui_text): label_not_extracted -->
                            <select id="admissionType" formControlName="admissionType">
                              <option [ngValue]="null">Select Admission Type</option>
                              <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                            </select>
                          </td>
                        </tr>
                        <tr>
                          <td><label>Select Admission Paymentmethod</label></td>
                          <td>
                            <!-- TODO(ui_text): label_not_extracted -->
                            <select id="paymentMethod" formControlName="paymentMethod">
                              <option [ngValue]="null">Select Payment Method</option>
                              @for (item of paymentMethodForAdmissionOptions(); track $index) {
                                <option [ngValue]="item.value">{{ item.label }}</option>
                              }
                            </select>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <!-- TODO(ui_text): panel_group_attribute:id -->
                    <!-- TODO(ui_text): component_library_not_modelled -->
                  </div>
                </div>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Patient Detail</span></div>
                  <div class="ui-panel-content"><!-- TODO(ui_text): component_library_not_modelled --></div>
                </div>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Gardian Detal</span></div>
                  <div class="ui-panel-content">
                    <table>
                      <tbody>
                        <tr>
                          <td><label>Name:</label></td>
                          <td>
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="name" type="text" formControlName="name" />
                            <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
                          </td>
                        </tr>
                        <tr>
                          <td><label>NIC / Passport</label></td>
                          <td>
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="nic" type="text" formControlName="nic" />
                            <!-- TODO(widget-attributes): attributes bound to nic not reproduced: autocomplete -->
                          </td>
                        </tr>
                        <tr>
                          <td><label>Mobile No</label></td>
                          <td>
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="mobile" type="text" formControlName="mobile" />
                          </td>
                        </tr>
                        <tr>
                          <td><label>Home Phone No</label></td>
                          <td>
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="phone" type="text" formControlName="phone" />
                          </td>
                        </tr>
                        <tr>
                          <td><label>Adress</label></td>
                          <td>
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="address" type="text" formControlName="address" />
                            <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete -->
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Room Detail</span></div>
                  <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to bhtEditController.patientRoom not emitted: endpoint_not_available -->
                  </div>
                </div>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Discharge Detail</span></div>
                  <div class="ui-panel-content">
                    <table class="ui-panelgrid">
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Discharge</label></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="discharged" type="checkbox" formControlName="discharged" />
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Payment Finalized</label></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="paymentFinalized" type="checkbox" formControlName="paymentFinalized" />
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Canceled</label></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="retired" type="checkbox" formControlName="retired" />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Admission/Discharge Dates</span></div>
                  <div class="ui-panel-content">
                    <table class="ui-panelgrid">
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Date of Admission</label></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(widget): p:calendar bound to dateOfAdmission not emitted: widget_type_unproven -->
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Date of Discharge</label></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(widget): p:calendar bound to dateOfDischarge not emitted: widget_type_unproven -->
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Date of Admission (Printing)</label></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(widget): p:calendar bound to printingAdmissionTime not emitted: widget_type_unproven -->
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Date of Discharge (Printing)</label></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(widget): p:calendar bound to printingDischargeTime not emitted: widget_type_unproven -->
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>BHT Number</label></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="bhtNo" type="text" formControlName="bhtNo" />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title"><!-- TODO(ui_text): layout_id_not_carried --></span></div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <label>Net Total</label>
                <span>{{ displayValues.netTotal }}</span>
                <label>Paid Amount</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="paidAmount" type="text" formControlName="paidAmount" />
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=itemSelect process=acPt update=panSearch2 pFBill) bound to bhtEditController.current: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect process=&#64;this) bound to bhtEditController.current.dateOfAdmission: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=crd) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=dateSelect process=&#64;this) bound to bhtEditController.current.dateOfAdmission: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect process=&#64;this) bound to bhtEditController.current.dateOfDischarge: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect process=&#64;this) bound to bhtEditController.current.printingAdmissionTime: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect process=&#64;this) bound to bhtEditController.current.printingDischargeTime: ajax_owner_not_emitted -->
    </form>
  `,
})
export class EditBhtComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { netTotal: number } = { netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    foriegner: [false],
    claimable: [false],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    nic: [''],
    mobile: [''],
    phone: [''],
    address: [''],
    discharged: [null as boolean | null],
    paymentFinalized: [false],
    retired: [false],
    bhtNo: [''],
    paidAmount: [0],
  });


  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-developers-edit-bht-xhtml');
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
    });
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateOfAdmission:widget_type_unproven: bhtEditController.save
    // business logic not yet extracted for save — see eir::uir's module docs
    console.warn("save: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
