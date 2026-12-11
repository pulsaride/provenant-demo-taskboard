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
import { StorePurchaseOrderRequestControllerApi } from '../api/store-purchase-order-request-controller.api';

@Component({
  selector: 'app-store-purhcase-order-request',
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="recreate()" [disabled]="submitting()">New Order</button>
      <!-- TODO(widget): p:dataTable bound to storePurchaseOrderRequestController.billItems not emitted: table_attributes_unsupported (column:selectionMode, selection) -->
        <label>Supplier</label>
        <!-- TODO(widget): p:autoComplete bound to toInstitution not emitted: entity_converter_not_proven:converter_attribute (converter) -->
        <label>Select Payment Method</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          <option [ngValue]="null">Select Payment Method</option>
          @for (item of paymentMethodsForPoOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
        <label>Qutation Number</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qutationNumber" type="text" formControlName="qutationNumber" class="w-100" />
        <label>Total </label>
        <span>{{ displayValues.netTotal }}</span>
        <button type="button" (click)="save()" [disabled]="submitting()">Save</button>
        <button type="button" (click)="request()" [disabled]="submitting()">finalize Order</button>
        <label class="form-label w-100">Add supplier Items</label>
        <button type="button" (click)="createOrderWithItems()" [disabled]="submitting()">Add All</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="item" formControlName="item">
          @for (item of dealorItemOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to item not reproduced: child:p:column, class, filter, filterMatchMode, height, var -->
        <button type="button" (click)="addItem()" [disabled]="submitting()">Add Item</button>
        <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (maxResults, scrollHeight) -->
        <button type="button" (click)="addItem()" [disabled]="submitting()">Add Item</button>
        <button type="button" (click)="recreate()" [disabled]="submitting()">New Order</button>
        <span>{{ displayValues.name }}</span>
        <label>Telephone : </label>
        <span>{{ displayValues.phone }}</span>
        <span>{{ displayValues.telephone1 }}</span>
        <label>Email : </label>
        <span>{{ displayValues.email }}</span>
        <label>Purchase Order Request</label>
        <label>Order No</label>
        <label>:</label>
        <span>{{ displayValues.insId }}</span>
        <label>Order Department</label>
        <label>:</label>
        <span>{{ displayValues.name }}</span>
        <label>Supplier</label>
        <label>:</label>
        <span>{{ displayValues.name }}</span>
        <label>Supplier Phone</label>
        <label>:</label>
        <span>{{ displayValues.phone }}</span>
        <label>Supplier Address</label>
        <label>:</label>
        <span>{{ displayValues.address }}</span>
      <!-- TODO(widget): ui:repeat bound to storePurchaseOrderRequestController.billItems not emitted: endpoint_not_available -->
        <label>Order Initiated by</label>
        <label>:</label>
        <span>{{ displayValues.name }}</span>
      <!-- TODO(widget): output bound to storePurchaseOrderRequestController.currentBill.checkedBy not emitted: endpoint_not_available -->
        <label>Order Finalized by</label>
        <label>:</label>
        <label>Order Finalized At</label>
        <label>:</label>
        <span>{{ displayValues.checkeAt }}</span>
        <label>Total</label>
        <label>:</label>
        <span>{{ displayValues.netTotal }}</span>
      }
      <!-- TODO(f:ajax event=blur listener=#&#123;storePurchaseOrderRequestController.onEdit(bi)&#125; process=&#64;this price update=&#64;this total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; ) bound to tmpQty: ajax_process_search_expression:&#64;this price -->
      <!-- TODO(f:ajax event=focus listener=#&#123;storePurchaseOrderRequestController.onFocus(bi)&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to tmpQty: ajax_event_unsupported:focus -->
      <!-- TODO(f:ajax event=blur listener=#&#123;storePurchaseOrderRequestController.onEdit(bi)&#125; process=&#64;this price update=&#64;this total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; ) bound to tmpFreeQty: ajax_process_search_expression:&#64;this price -->
      <!-- TODO(f:ajax event=focus listener=#&#123;storePurchaseOrderRequestController.onFocus(bi)&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to tmpFreeQty: ajax_event_unsupported:focus -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;storePurchaseOrderRequestController.onEdit(bi)&#125; process=&#64;this qty update=total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to purchaseRate: ajax_process_search_expression:&#64;this qty -->
      <!-- TODO(f:ajax event=focus listener=#&#123;storePurchaseOrderRequestController.onFocus(bi)&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to purchaseRate: ajax_event_unsupported:focus -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;storePurchaseOrderRequestController.setInsListener&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;exDItem&#39;,view).clientId&#125;) bound to storePurchaseOrderRequestController.currentBill.toInstitution: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-1 my-2 ui-button-success event=action process=exDItem &#64;this update=exDItem :#&#123;p:resolveFirstComponentWithId(&#39;itemList&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; ) bound to storePurchaseOrderRequestController.addItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=mx-1  my-2 ui-button-success event=action process=exItem &#64;this update=exItem :#&#123;p:resolveFirstComponentWithId(&#39;itemList&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to storePurchaseOrderRequestController.addItem: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class StorePurhcaseOrderRequestComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForPoOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly dealorItemOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { netTotal: number; name: string; phone: string; telephone1: string; email: string; insId: string; address: string; checkeAt: string } = { netTotal: 0, name: '', phone: '', telephone1: '', email: '', insId: '', address: '', checkeAt: '' };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    qutationNumber: [''],
    item: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { paymentMethodsForPo: Record<string, string>[] } = { paymentMethodsForPo: [] };

  protected itemController: { dealorItem: Record<string, string>[] } = { dealorItem: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly storePurchaseOrderRequestControllerApi: StorePurchaseOrderRequestControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-purhcase-order-request-xhtml');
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

  protected recreate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storePurchaseOrderRequestControllerApi.recreate().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('recreate', error);
        this.submitting.set(false);
      },
    });
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storePurchaseOrderRequestController.save
    // business logic not yet extracted for save — see eir::uir's module docs
    console.warn("save: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected request(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storePurchaseOrderRequestController.request
    // business logic not yet extracted for request — see eir::uir's module docs
    console.warn("request: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createOrderWithItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storePurchaseOrderRequestController.createOrderWithItems
    // business logic not yet extracted for createOrderWithItems — see eir::uir's module docs
    console.warn("createOrderWithItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storePurchaseOrderRequestController.addItem
    // business logic not yet extracted for addItem — see eir::uir's module docs
    console.warn("addItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
