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
import { IouBillControllerApi } from '../api/iou-bill-controller.api';
import { PettyCashBillControllerApi } from '../api/petty-cash-bill-controller.api';
import { PettyCashBillSearchApi } from '../api/petty-cash-bill-search.api';
import { PettyCashBillSearchBillView } from '../api/models';

@Component({
  selector: 'app-iou-bill-reprint',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="navigateToPettyCashCancel()" [disabled]="submitting()">Cancel</button>
      <button type="button" (click)="navigateToPettyCashCancel()" [disabled]="submitting()">Cancel</button>
      <button type="button" (click)="sendToApprovePettyCashBillCancellation()" [disabled]="submitting()">To Cancel</button>
      <button type="button" (click)="pettyCashCancelBillApprove()" [disabled]="submitting()">Approve</button>
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.netTotal }}</span>
      <dialog id="dlg_confirmationDialog">
        <header>Return PettyCash</header>
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <label>Payment Method</label>
        <div class="d-flex">
          <!-- TODO(ui_text): label_not_extracted -->
          <select id="paymentMethod" formControlName="paymentMethod">
            @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
              <option [ngValue]="item.value">{{ item.label }}</option>
            }
          </select>
          <div class="mx-1"><!-- TODO(ui_text): panel_group_attribute:id --><!-- TODO(ui_text): component_library_not_modelled --><!-- TODO(ui_text): panel_group_attribute:id --><!-- TODO(ui_text): component_library_not_modelled --><!-- TODO(ui_text): panel_group_attribute:id --><!-- TODO(ui_text): component_library_not_modelled --></div>
        </div>
        <label>Comment</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comment" type="text" formControlName="comment" class="w-100 my-1" placeholder="Comment" />
        <label>Amount</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="returnAmount" type="text" formControlName="returnAmount" class="w-100" placeholder="Return Amount" />
        <button type="button" (click)="settleReturnBill()" [disabled]="submitting()">Settle</button>
        <button type="button" (click)="hide_confirmationDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_returnBill">
        <header>Return PettyCash</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): command_text_not_carried -->
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): component_library_not_modelled -->
        <button type="button" (click)="hide_returnBill()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): ui:repeat bound to pettyCashBillController.billList not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton class=mx-1 event=action onclick=PF(&#39;confirmationDialog&#39;).show()) bound to offset:2656: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=cmbPs update=creditCard cheque slip) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;returnBill&#39;).show() process=btnSettle update=pnlReturnBills) bound to iouBillController.settleReturnBill: ajax_process_target_unresolved:btnSettle -->
      <!-- TODO(p:commandButton class=mx-1 event=action onclick=PF(&#39;confirmationDialog&#39;).hide()) bound to offset:7418: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=my-2 event=action) bound to offset:7874: ajax_owner_not_emitted -->
    </form>
  `,
})
export class IouBillReprintComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; paymentMethod: unknown; netTotal: number } = { deptId: '', paymentMethod: null, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
    returnAmount: [0],
  });


  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  protected iouBillController: { comment: string | null; returnAmount: number | null } = { comment: null, returnAmount: null };

  protected pettyCashBillSearch: { bill: PettyCashBillSearchBillView | null } = { bill: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly iouBillControllerApi: IouBillControllerApi,
    private readonly pettyCashBillControllerApi: PettyCashBillControllerApi,
    private readonly pettyCashBillSearchApi: PettyCashBillSearchApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-cashier-iou-bill-reprint-xhtml');
    this.pettyCashBillSearchApi.getBill().subscribe({
      next: (value) => { this.pettyCashBillSearch.bill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pettyCashBillSearch.bill', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.iouBillControllerApi.getComment().subscribe({
      next: (value) => { this.iouBillController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('iouBillController.comment', error); },
    });
    this.iouBillControllerApi.getReturnAmount().subscribe({
      next: (value) => { this.iouBillController.returnAmount = value; /* TODO(read): scalar_control_not_proven: iouBillController.returnAmount */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('iouBillController.returnAmount', error); },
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

  protected navigateToPettyCashCancel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/iou_bill_reprint.xhtml)
    this.pettyCashBillSearchApi.navigateToPettyCashCancel().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPettyCashCancel', error);
        this.submitting.set(false);
      },
    });
  }

  protected sendToApprovePettyCashBillCancellation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pettyCashBillSearchApi.sendToApprovePettyCashBillCancellation().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('sendToApprovePettyCashBillCancellation', error);
        this.submitting.set(false);
      },
    });
  }

  protected pettyCashCancelBillApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pettyCashBillControllerApi.pettyCashCancelBillApprove().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('pettyCashCancelBillApprove', error);
        this.submitting.set(false);
      },
    });
  }

  protected settleReturnBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnSettle: iouBillController.settleReturnBill
    // business logic not yet extracted for settleReturnBill — see eir::uir's module docs
    console.warn("settleReturnBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_confirmationDialog(): void {
    (document.getElementById('dlg_confirmationDialog') as HTMLDialogElement | null)?.show();
  }

  protected hide_confirmationDialog(): void {
    (document.getElementById('dlg_confirmationDialog') as HTMLDialogElement | null)?.close();
  }

  protected show_returnBill(): void {
    (document.getElementById('dlg_returnBill') as HTMLDialogElement | null)?.show();
  }

  protected hide_returnBill(): void {
    (document.getElementById('dlg_returnBill') as HTMLDialogElement | null)?.close();
  }
}
