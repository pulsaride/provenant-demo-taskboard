import { ChangeDetectionStrategy, Component } from '@angular/core';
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
import { StoreBillSearchApi } from '../api/store-bill-search.api';

@Component({
  selector: 'app-store-reprint-order-request',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="calBillItemsTotal()" data-legacy-body>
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
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <label>Purchase Order Request Reprint</label>
              <!-- TODO(ui_text): command_text_not_carried -->
              <button type="submit" [disabled]="submitting()">Edit Request <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --><!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
              <!-- TODO(widget): f:setPropertyActionListener bound to bill not emitted: widget_not_proven -->
              <!-- TODO(widget): f:setPropertyActionListener bound to billItems not emitted: widget_not_proven -->
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-content">
                <table class="ui-panelgrid alignTop" style="width: 100%;">
                  <tbody>
                    <tr>
                      <td class="ui-panelgrid-cell">
                        <div class="ui-panel">
                          <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill Details</span></div>
                          <div class="ui-panel-content">
                            <table class="ui-panelgrid">
                              <tbody>
                                <tr>
                                  <td class="ui-panelgrid-cell"><label>Supplier ​Name:</label></td>
                                  <td class="ui-panelgrid-cell"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                                </tr>
                                <tr>
                                  <td class="ui-panelgrid-cell"><label>Request No :</label></td>
                                  <td class="ui-panelgrid-cell">
                                    <span>{{ displayValues.insId }}</span>
                                  </td>
                                </tr>
                                <tr>
                                  <td class="ui-panelgrid-cell"><label>Paymentmethod Type : </label></td>
                                  <td class="ui-panelgrid-cell">
                                    <span>{{ displayValues.paymentMethod }}</span>
                                  </td>
                                </tr>
                                <tr>
                                  <td class="ui-panelgrid-cell"><label>Total :</label></td>
                                  <td class="ui-panelgrid-cell">
                                    <span>{{ displayValues.total }}</span>
                                  </td>
                                </tr>
                                <tr>
                                  <td class="ui-panelgrid-cell"><label>Discount :</label></td>
                                  <td class="ui-panelgrid-cell">
                                    <span>{{ displayValues.discount }}</span>
                                  </td>
                                </tr>
                                <tr>
                                  <td class="ui-panelgrid-cell"><label>Net Total :</label></td>
                                  <td class="ui-panelgrid-cell">
                                    <span>{{ displayValues.netTotal }}</span>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </td>
                      <td class="ui-panelgrid-cell">
                        <div class="ui-panel">
                          <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill Item Detail</span></div>
                          <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to storeBillSearch.billItems not emitted: endpoint_not_available -->
                          </div>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/store-purhcase-order-request">store-purhcase-order-request</button>
    </form>
  `,
})
export class StoreReprintOrderRequestComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { insId: string; paymentMethod: unknown; total: number; discount: number; netTotal: number } = { insId: '', paymentMethod: null, total: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly storeBillSearchApi: StoreBillSearchApi,
  ) {}
  // TODO(nav): outcome "/pharmacy/pharmacy_cancel_bill" unresolved: target_view_not_captured (source: src/main/webapp/store/store_reprint_order_request.xhtml@776)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-reprint-order-request-xhtml');
  }

  protected calBillItemsTotal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storeBillSearchApi.calBillItemsTotal().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('calBillItemsTotal', error);
        this.submitting.set(false);
      },
    });
  }
}
