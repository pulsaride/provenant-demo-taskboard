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
import { BillReturnControllerApi } from '../api/bill-return-controller.api';
import { BillReturnControllerOriginalBillItemsAvailableToReturnView, BillReturnControllerSettleOpdReturnBillRequest, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-opd-bill-return',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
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
                <div><label class="mx-3">OPD Bill Refund</label></div>
                <div>
                  <label class="mx-3">Refunding Total </label>
                  <label> : </label>
                  <span>{{ displayValues.refundingTotalAmount }}</span>
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="ui-growl ui-widget">
              @for (message of facesMessages.list(); track $index) {
                <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
                  <div class="ui-growl-item">
                    <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
                  </div>
                </div>
              }
            </div>
            <div class="row g-2">
              <div class="col-md-4">
                <div class="card h-100">
                  <div class="card-header bg-light"><label>Patient Details</label></div>
                  <div class="card-body"><!-- TODO(ui_text): component_library_not_modelled --></div>
                </div>
              </div>
              <div class="col-md-4">
                <div class="card h-100">
                  <div class="card-header bg-light"><label>Bill Details</label></div>
                  <div class="card-body">
                    <table class="table table-sm table-borderless mb-0">
                      <tr>
                        <td style="padding: 8px 8px;"><label>Bill No :</label></td>
                        <td style="padding: 8px 8px;">
                          <span>{{ displayValues.deptId }}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 8px;"><label>Payment Method:</label></td>
                        <td style="padding: 8px 8px;">
                          <span>{{ displayValues.paymentMethod }}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 8px;"><label>Total :</label></td>
                        <td style="padding: 8px 8px;">
                          <span>{{ displayValues.total }}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 8px;"><label>Discount :</label></td>
                        <td style="padding: 8px 8px;">
                          <span>{{ displayValues.discount }}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 8px;"><label>Net Total :</label></td>
                        <td style="padding: 8px 8px;">
                          <span>{{ displayValues.netTotal }}</span>
                        </td>
                      </tr>
                    </table>
                  </div>
                </div>
              </div>
              <div class="col-md-4">
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <label>Original Payment Details</label>
      <!-- TODO(widget): p:dataTable bound to billReturnController.originalBillPayments not emitted: endpoint_not_available -->
              </div>
            </div>
            <div class="row mt-2">
              <div class="col-md-12">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar">
                    <span class="ui-panel-title">
                      Return Details
                      <button type="button" (click)="settleOpdReturnBill()" [disabled]="submitting()">Refund </button>
                    </span>
                  </div>
                  <div class="ui-panel-content">
                    <div class="row mb-2">
                      <div class="col-md-6">
                        <div class="row align-items-center">
                          <div class="col-4"></div>
                          <div class="col-8">
                            <label for="refundComment">Return Comments</label>
                            <input id="refundComment" type="text" formControlName="refundComment" />
                          </div>
                        </div>
                      </div>
                      <div class="col-md-6">
                        <div class="row align-items-center">
                          <div class="col-4"><!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field --><label>Return Payment Method</label></div>
                          <div class="col-8">
                            <!-- TODO(widget): p:selectOneMenu bound to paymentMethod not emitted: widget_attributes_unsupported (disabled) -->
                          </div>
                        </div>
                      </div>
                    </div>
                    <!-- TODO(ui_text): panel_group_attribute:id -->
                    <!-- TODO(ui_text): static_attribute_not_carried:not_listed -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  </div>
                </div>
              </div>
            </div>
            <div class="row">
              <div class="col-md-12">
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <button type="button" (click)="selectAllItems()" [disabled]="submitting()">Select All</button>
                <button type="button" (click)="unSelectAllItems()" [disabled]="submitting()">Unselect All</button>
      <!-- TODO(widget): p:dataTable bound to billReturnController.originalBillItemsAvailableToReturn not emitted: table_attributes_unsupported (ajax, column:selectionBox, selection, selectionDisabled) -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=change listener=#&#123;billReturnController.onPaymentMethodChange()&#125; process=&#64;this update=paymentDetails) bound to billReturnController.paymentMethod: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelItems&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;refundingAmound&#39;,view).clientId&#125;) bound to billReturnController.selectAllItems: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;panelItems&#39; -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelItems&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;refundingAmound&#39;,view).clientId&#125;) bound to billReturnController.unSelectAllItems: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;panelItems&#39; -->
      <!-- TODO(p:ajax event=rowSelectCheckbox listener=#&#123;billReturnController.calculateRefundingAmount()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;refundingAmound&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelItems&#39;,view).clientId&#125;) bound to billReturnController.originalBillItemsAvailableToReturn: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselectCheckbox listener=#&#123;billReturnController.calculateRefundingAmount()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;refundingAmound&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelItems&#39;,view).clientId&#125;) bound to billReturnController.originalBillItemsAvailableToReturn: ajax_owner_not_emitted -->
    </form>
  `,
})
export class OpdBillReturnComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { refundingTotalAmount: number; deptId: string; paymentMethod: unknown; total: number; discount: number; netTotal: number } = { refundingTotalAmount: 0, deptId: '', paymentMethod: null, total: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    refundComment: [''],
  });


  protected billReturnController: { refundingTotalAmount: number | null; refundComment: string | null; paymentMethod: PaymentMethod | null; paymentMethods: PaymentMethod[]; originalBillItemsAvailableToReturn: BillReturnControllerOriginalBillItemsAvailableToReturnView[] } = { refundingTotalAmount: null, refundComment: null, paymentMethod: null, paymentMethods: [], originalBillItemsAvailableToReturn: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly billReturnControllerApi: BillReturnControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-bill-return-xhtml');
    this.billReturnControllerApi.getRefundingTotalAmount().subscribe({
      next: (value) => { this.billReturnController.refundingTotalAmount = value;  },
      error: (error: unknown) => { console.error('billReturnController.refundingTotalAmount', error); },
    });
    this.billReturnControllerApi.getRefundComment().subscribe({
      next: (value) => { this.billReturnController.refundComment = value; if (value != null) { this.form.patchValue({ refundComment: value }); } },
      error: (error: unknown) => { console.error('billReturnController.refundComment', error); },
    });
    this.billReturnControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.billReturnController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('billReturnController.paymentMethod', error); },
    });
    this.billReturnControllerApi.getPaymentMethods().subscribe({
      next: (value) => { this.billReturnController.paymentMethods = value;  },
      error: (error: unknown) => { console.error('billReturnController.paymentMethods', error); },
    });
    this.billReturnControllerApi.getOriginalBillItemsAvailableToReturn().subscribe({
      next: (value) => { this.billReturnController.originalBillItemsAvailableToReturn = value;  },
      error: (error: unknown) => { console.error('billReturnController.originalBillItemsAvailableToReturn', error); },
    });
  }

  protected settleOpdReturnBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: billReturnController.settleOpdReturnBill
    // business logic not yet extracted for settleOpdReturnBill — see eir::uir's module docs
    console.warn("settleOpdReturnBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/opd/bill_return.xhtml)
    // TODO(nav): outcome "/opd/bill_return_print?faces-redirect=true" -> /bill-return-print; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/bill_return.xhtml)
    this.submitting.set(false);
  }

  protected selectAllItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().refundComment;
    this.billReturnControllerApi.selectAllItems(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('selectAllItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected unSelectAllItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().refundComment;
    this.billReturnControllerApi.unSelectAllItems(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('unSelectAllItems', error);
        this.submitting.set(false);
      },
    });
  }
}
