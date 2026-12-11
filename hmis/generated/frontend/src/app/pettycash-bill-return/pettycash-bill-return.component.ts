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
import { PettyCashBillControllerApi } from '../api/petty-cash-bill-controller.api';
import { PettyCashBillSearchApi } from '../api/petty-cash-bill-search.api';
import { PaymentMethod, PettyCashBillControllerSettleReturnBillRequest, PettyCashBillSearchBillView } from '../api/models';

@Component({
  selector: 'app-pettycash-bill-return',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="settleReturnBill()" data-legacy-body>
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
              <div class="d-flex align-items-center justify-content-between">
                <div>
                  <label>Petty Cash Return</label>
                  <span>{{ displayValues.id }}</span>
                  <br>
                  <span>{{ pettyCashBillController.printPreview }}</span>
                </div>
                <div>
                  <button type="submit" [disabled]="submitting()">Return </button>
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-3">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title"><span class="fa mr-2"></span>&ngsp;<label class="mx-2">Person Details</label></span></div>
                  <div class="ui-panel-content"><!-- TODO(ui_text): layout_attributes_unsupported:child_rendered --><label>Person Name:</label><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
                </div>
              </div>
              <div class="col-3">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-2">Bill Detail</label></span></div>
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
                          <td class="ui-panelgrid-cell"><label>Payment Type : </label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.paymentMethod }}</span>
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
              </div>
              <div class="col-6">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-2">Return Detail</label></span></div>
                  <div class="ui-panel-content">
                    <div class="d-flex">
                      <div class="col-3"><label>Payment Method</label></div>
                      <div class="col-9">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="paymentMethod" formControlName="paymentMethod">
                          @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
                            <option [ngValue]="item.value">{{ item.label }}</option>
                          }
                        </select>
                      </div>
                    </div>
                    <div class="d-flex mt-1">
                      <div class="col-3"></div>
                      <div class="col-9"><!-- TODO(ui_text): panel_group_attribute:id --><!-- TODO(ui_text): component_library_not_modelled --><!-- TODO(ui_text): panel_group_attribute:id --><!-- TODO(ui_text): component_library_not_modelled --><!-- TODO(ui_text): panel_group_attribute:id --><!-- TODO(ui_text): component_library_not_modelled --></div>
                    </div>
                    <div class="d-flex mt-1">
                      <div class="col-3"><label>Comment</label></div>
                      <div class="col-9">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="comment" type="text" formControlName="comment" class="w-100 my-1" placeholder="Comment" />
                      </div>
                    </div>
                    <div class="d-flex mt-1">
                      <div class="col-3"><label>Amount</label></div>
                      <div class="col-9">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="returnAmount" type="text" formControlName="returnAmount" class="w-100" placeholder="Return Amount" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=change process=cmbPs update=creditCard cheque slip) bound to paymentMethod: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class PettycashBillReturnComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { id: number; deptId: string; paymentMethod: unknown; netTotal: number } = { id: 0, deptId: '', paymentMethod: null, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
    returnAmount: [0],
  });


  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  protected pettyCashBillController: { printPreview: boolean | null; paymentMethod: PaymentMethod | null; comment: string | null; returnAmount: number | null } = { printPreview: null, paymentMethod: null, comment: null, returnAmount: null };

  protected pettyCashBillSearch: { bill: PettyCashBillSearchBillView | null } = { bill: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly pettyCashBillControllerApi: PettyCashBillControllerApi,
    private readonly pettyCashBillSearchApi: PettyCashBillSearchApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pettycash-bill-return-xhtml');
    this.pettyCashBillControllerApi.getPrintPreview().subscribe({
      next: (value) => { this.pettyCashBillController.printPreview = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pettyCashBillController.printPreview', error); },
    });
    this.pettyCashBillSearchApi.getBill().subscribe({
      next: (value) => { this.pettyCashBillSearch.bill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pettyCashBillSearch.bill', error); },
    });
    this.pettyCashBillControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.pettyCashBillController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pettyCashBillController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.pettyCashBillControllerApi.getComment().subscribe({
      next: (value) => { this.pettyCashBillController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pettyCashBillController.comment', error); },
    });
    this.pettyCashBillControllerApi.getReturnAmount().subscribe({
      next: (value) => { this.pettyCashBillController.returnAmount = value; /* TODO(read): scalar_control_not_proven: pettyCashBillController.returnAmount */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pettyCashBillController.returnAmount', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.paymentMethodsWithoutCreditOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsWithoutCreditOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected settleReturnBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pettycash_bill_return.xhtml)
    const body = { comment: this.form.getRawValue().comment, paymentMethod: this.form.getRawValue().paymentMethod, returnAmount: this.form.getRawValue().returnAmount } as unknown as PettyCashBillControllerSettleReturnBillRequest;
    this.pettyCashBillControllerApi.settleReturnBill(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('settleReturnBill', error);
        this.submitting.set(false);
      },
    });
  }
}
