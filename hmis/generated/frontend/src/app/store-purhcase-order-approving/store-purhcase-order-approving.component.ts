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
import { ItemControllerApi } from '../api/item-controller.api';
import { StorePurchaseOrderControllerApi } from '../api/store-purchase-order-controller.api';
import { StorePurchaseOrderControllerAprovedBillView } from '../api/models';

@Component({
  selector: 'app-store-purhcase-order-approving',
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
      <button type="button" (click)="approve()" [disabled]="submitting()">Approve</button>
      <label>Total :</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select Payment method</option>
        @for (item of paymentMethodsForPoOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditDuration" type="text" formControlName="creditDuration" />
      <!-- TODO(widget): p:dataTable bound to storePurchaseOrderController.billItems not emitted: table_attributes_unsupported (column:selectionMode, selection, sortBy) -->
      <dialog id="dlg_addExtra">
        <header>Add Items</header>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="item" formControlName="item">
          @for (item of dealorItemOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to item not reproduced: child:p:column, class, filter, filterMatchMode, height, var -->
        <button type="button" (click)="addExtraItem()" [disabled]="submitting()">Add Item</button>
        <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (maxResults, scrollHeight) -->
        <button type="button" (click)="addExtraItem()" [disabled]="submitting()">Add Item</button>
        <button type="button" (click)="hide_addExtra()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:minHeight -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:position -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" (click)="viewRequestedList()" [disabled]="submitting()">Back To Po List</button>
      <!-- TODO(p:ajax event=change process=&#64;this update=po) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=duration) bound to paymentMethod: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action onclick=PF(&#39;addExtra&#39;).show()) bound to offset:6262: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;storePurchaseOrderController.onEdit(bi)&#125; process=&#64;this price update=total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to bi.tmpQty: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=focus listener=#&#123;storePurchaseOrderController.onFocus(bi)&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to bi.tmpQty: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;storePurchaseOrderController.onEdit(bi)&#125; process=&#64;this qty update=total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to bi.pharmaceuticalBillItem.purchaseRate: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=focus listener=#&#123;storePurchaseOrderController.onFocus(bi)&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to bi.pharmaceuticalBillItem.purchaseRate: ajax_owner_not_emitted -->
    </form>
  `,
})
export class StorePurhcaseOrderApprovingComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForPoOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly dealorItemOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { netTotal: number } = { netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    creditDuration: [0],
    item: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { paymentMethodsForPo: Record<string, string>[] } = { paymentMethodsForPo: [] };

  protected itemController: { dealorItem: Record<string, string>[] } = { dealorItem: [] };

  protected storePurchaseOrderController: { aprovedBill: StorePurchaseOrderControllerAprovedBillView | null } = { aprovedBill: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly storePurchaseOrderControllerApi: StorePurchaseOrderControllerApi,
  ) {}
  // TODO(nav): outcome "store_purhcase_order_list_to_approve" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/store/store_purhcase_order_approving.xhtml@1499)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/store/store_purhcase_order_approving.xhtml@15408)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-purhcase-order-approving-xhtml');
    this.storePurchaseOrderControllerApi.getAprovedBill().subscribe({
      next: (value) => { this.storePurchaseOrderController.aprovedBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('storePurchaseOrderController.aprovedBill', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPo().subscribe({
      next: (value) => { this.enumController.paymentMethodsForPo = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPo', error); },
    });
    this.itemControllerApi.getDealorItem().subscribe({
      next: (value) => { this.itemController.dealorItem = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('itemController.dealorItem', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPo().subscribe({
      next: (value) => { this.paymentMethodsForPoOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPo items', error); },
    });
    this.itemControllerApi.getDealorItem().subscribe({
      next: (value) => { this.dealorItemOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('itemController.dealorItem items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('item', this.dealorItemOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected approve(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storePurchaseOrderController.approve
    // business logic not yet extracted for approve — see eir::uir's module docs
    console.warn("approve: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addExtraItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storePurchaseOrderController.addExtraItem
    // business logic not yet extracted for addExtraItem — see eir::uir's module docs
    console.warn("addExtraItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected viewRequestedList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storePurchaseOrderController.viewRequestedList
    // business logic not yet extracted for viewRequestedList — see eir::uir's module docs
    console.warn("viewRequestedList: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /store-purhcase-order-list-to-approve; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/store/store_purhcase_order_approving.xhtml)
    this.submitting.set(false);
  }

  protected show_addExtra(): void {
    (document.getElementById('dlg_addExtra') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_addExtra(): void {
    (document.getElementById('dlg_addExtra') as HTMLDialogElement | null)?.close();
  }
}
