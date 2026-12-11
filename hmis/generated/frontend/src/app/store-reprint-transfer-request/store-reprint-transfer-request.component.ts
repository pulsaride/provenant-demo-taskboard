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
import { StoreBillSearchApi } from '../api/store-bill-search.api';

@Component({
  selector: 'app-store-reprint-transfer-request',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="makeNull()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Transfer Request Reprint</label><!-- TODO(ui_text): command_text_not_carried --></span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-content">
                <table class="ui-panelgrid" style="width: 100%;">
                  <tbody>
                    <tr>
                      <td class="ui-panelgrid-cell">
                        <div class="ui-panel">
                          <div class="ui-panel-titlebar"><span class="ui-panel-title">Supplier Detail</span></div>
                          <div class="ui-panel-content">
                            <table class="ui-panelgrid">
                              <tbody>
                                <tr>
                                  <td class="ui-panelgrid-cell"><label>Supplier ​Name:</label></td>
                                  <td class="ui-panelgrid-cell"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </td>
                      <td class="ui-panelgrid-cell">
                        <div class="ui-panel">
                          <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill Detail</span></div>
                          <div class="ui-panel-content">
                            <!-- TODO(ui_text): layout_incomplete_row -->
                            <label>Bill No :</label>
                            <span>{{ displayValues.insId }}</span>
                            <label>Payment Type : </label>
                            <span>{{ displayValues.paymentMethod }}</span>
                            <label>Total :</label>
                            <label>Discount :</label>
                            <span>{{ displayValues.discount }}</span>
                            <label>Net Total :</label>
                            <span>{{ displayValues.netTotal }}</span>
                          </div>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill Item Detail</span></div>
                  <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to storeBillSearch.bill.billItems not emitted: endpoint_not_available -->
                  </div>
                </div>
              </div>
            </div>
            <div class="ui-panel">
              <div class="ui-panel-content">
                <button type="submit" [disabled]="submitting()">New Bill </button>
                <!-- TODO(ui_text): panel_group_attribute:id -->
                <!-- TODO(ui_text): component_library_not_modelled -->
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class StoreReprintTransferRequestComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { insId: string; paymentMethod: unknown; discount: number; netTotal: number } = { insId: '', paymentMethod: null, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly storeBillSearchApi: StoreBillSearchApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-reprint-transfer-request-xhtml');
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storeBillSearchApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }
}
