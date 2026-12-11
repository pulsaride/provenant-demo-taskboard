import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ServiceFeeEditApi } from '../api/service-fee-edit.api';

@Component({
  selector: 'app-inward-edit-bill-item',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Reprint</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): command_text_not_carried -->
            <div class="ui-panel">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_incomplete_row -->
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Patient Detail</span></div>
                  <div class="ui-panel-content">
                    <table class="ui-panelgrid">
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Patient ​Name:</label></td>
                          <td class="ui-panelgrid-cell"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Age</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.age }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Sex </label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.sex }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Phone </label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.phone }}</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill Detail</span></div>
                  <div class="ui-panel-content">
                    <table class="ui-panelgrid">
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Bill No :</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.deptId }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Bill Total :</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.billNetTotal }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>BillItem Value :</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.billItemNetTotal }}</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
      <!-- TODO(widget): p:dataTable bound to serviceFeeEdit.billFees not emitted: table_attributes_unsupported (ajax, editable) -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;serviceFeeEdit.updateFee&#125; update=&#64;all) bound to serviceFeeEdit.billFees: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;serviceFeeEdit.updateFee&#125; update=&#64;all) bound to serviceFeeEdit.billFees: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardEditBillItemComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { age: string; sex: unknown; phone: string; deptId: string; billNetTotal: number; billItemNetTotal: number } = { age: '', sex: null, phone: '', deptId: '', billNetTotal: 0, billItemNetTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected serviceFeeEdit: { billNetTotal: number | null; billItemNetTotal: number | null } = { billNetTotal: null, billItemNetTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly serviceFeeEditApi: ServiceFeeEditApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-edit-bill-item-xhtml');
    this.serviceFeeEditApi.getBillNetTotal().subscribe({
      next: (value) => { this.serviceFeeEdit.billNetTotal = value;  },
      error: (error: unknown) => { console.error('serviceFeeEdit.billNetTotal', error); },
    });
    this.serviceFeeEditApi.getBillItemNetTotal().subscribe({
      next: (value) => { this.serviceFeeEdit.billItemNetTotal = value;  },
      error: (error: unknown) => { console.error('serviceFeeEdit.billItemNetTotal', error); },
    });
  }
}
