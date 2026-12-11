import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { CashRecieveBillControllerApi } from '../api/cash-recieve-bill-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-views-bill-reprint',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToCancelOpdBill()" data-legacy-body>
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
              <div class="d-flex justify-content-between">
                <label class="mt-2">Reprint</label>
                <div class="d-flex gap-2"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-12 d-flex justify-content-between">
                <div class="d-flex m-1 col-6">
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="submit" [disabled]="submitting()">To Cancel</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                </div>
                <div class="d-flex col-6 justify-content-end m-1"><!-- TODO(ui_text): command_text_not_carried --></div>
              </div>
            </div>
            <div class="row">
              <div class="col-8">
                <div class="d-flex m-1 justify-content-between">
                  <div>
                    <label class="m-2">Paper Type</label>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <select id="opdBillPaperType" formControlName="opdBillPaperType">
                      <option [ngValue]="null">Please Select Paper Type</option>
                      @for (item of paperTypesOptions(); track $index) {
                        <option [ngValue]="item.value">{{ item.label }}</option>
                      }
                    </select>
                    <!-- TODO(widget-attributes): attributes bound to opdBillPaperType not reproduced: class -->
                  </div>
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                </div>
                <!-- TODO(ui_text): panel_group_attribute:id -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(widget): ui:repeat bound to cashRecieveBillController.current not emitted: repeat_source_unproven -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(widget): ui:repeat bound to cashRecieveBillController.current not emitted: repeat_source_unproven -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(widget): ui:repeat bound to cashRecieveBillController.current not emitted: repeat_source_unproven -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(widget): ui:repeat bound to cashRecieveBillController.current not emitted: repeat_source_unproven -->
              </div>
              <div class="col-4">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mx-4">Bill Details</label></span></div>
                  <div class="ui-panel-content">
                    <div class="col-md-12">
                      <div class="row">
                        <div class="col-md-2"><label>Bill No</label></div>
                        <div class="col-md-2 justify-content-end d-flex"><label class="mx-2">:</label></div>
                        <div class="col-md-8">
                          <span>{{ displayValues.deptId }}</span>
                        </div>
                      </div>
                      <div class="row">
                        <div class="col-md-2"><label>Payment Type </label></div>
                        <div class="col-md-2 justify-content-end d-flex"><label class="mx-2">:</label></div>
                        <div class="col-md-8">
                          <span>{{ displayValues.paymentMethod }}</span>
                        </div>
                      </div>
                      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                      <label>Cheque No</label>
                      <label class="mx-2">:</label>
                      <span>{{ displayValues.chequeRefNo }}</span>
                      <div class="row">
                        <div class="col-md-2"><label>Total</label></div>
                        <div class="col-md-2 justify-content-end d-flex"><label class="mx-2">:</label></div>
                        <div class="col-md-8">
                          <span>{{ displayValues.total }}</span>
                        </div>
                      </div>
                      <div class="row">
                        <div class="col-md-2"><label>Balance</label></div>
                        <div class="col-md-2 justify-content-end d-flex"><label class="mx-2">:</label></div>
                        <div class="col-md-8">
                          <span>{{ displayValues.balance }}</span>
                        </div>
                      </div>
                      <div class="row">
                        <div class="col-md-2"><label>Net Total</label></div>
                        <div class="col-md-2 justify-content-end d-flex"><label class="mx-2">:</label></div>
                        <div class="col-md-8">
                          <span>{{ displayValues.netTotal }}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/credit-compnay-bill-opd-all-voucher-approve" [queryParams]="conversation.carried()">credit-compnay-bill-opd-all-voucher-approve</button>
    </form>
  `,
})
export class ViewsBillReprintComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; paymentMethod: unknown; chequeRefNo: string; total: number; balance: number; netTotal: number } = { deptId: '', paymentMethod: null, chequeRefNo: '', total: 0, balance: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    opdBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly cashRecieveBillControllerApi: CashRecieveBillControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-credit-views-bill-reprint-xhtml');
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  protected navigateToCancelOpdBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.cashRecieveBillControllerApi.navigateToCancelOpdBill().subscribe({
      next: () => {
        void this.router.navigateByUrl('/views-bill-cancel');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCancelOpdBill', error);
        this.submitting.set(false);
      },
    });
  }
}
