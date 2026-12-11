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
import { StorePurchaseControllerApi } from '../api/store-purchase-controller.api';

@Component({
  selector: 'app-store-purchase',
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
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <label>Select Supplier</label>
        <!-- TODO(widget): p:autoComplete bound to fromInstitution not emitted: entity_converter_not_proven:converter_attribute (converter) -->
        <label>Purchasing Institution</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="referenceInstitution" type="text" formControlName="referenceInstitution" />
        <!-- TODO(widget-attributes): attributes bound to referenceInstitution not reproduced: class, inputStyleClass -->
        <label>Payment Method</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          <option [ngValue]="null">Select Payment Method</option>
          @for (item of paymentMethodsForPoOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
        <button type="button" (click)="settle()" [disabled]="submitting()">Settle</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
        <label>Select Item</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="item" type="text" autocomplete="off" [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
        <!-- TODO(widget-attributes): attributes bound to item not reproduced: autocomplete_columns_not_carried -->
        <label>Qty</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="tmpQty" type="text" formControlName="tmpQty" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to tmpQty not reproduced: autocomplete, onfocus -->
        <label>Free</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="freeQty" type="text" formControlName="freeQty" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to freeQty not reproduced: autocomplete, onfocus -->
        <label>Purchase Rate</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="purchaseRate" type="text" formControlName="purchaseRate" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to purchaseRate not reproduced: autocomplete, onfocus -->
        <label>Sale Price</label>
        <!-- TODO(widget): p:inputText bound to retailRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <label>DOE(DD MM YY)</label>
        <!-- TODO(widget): p:calendar bound to doe not emitted: widget_type_unproven (inputStyleClass) -->
        <label>Batch No</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="stringValue" type="text" formControlName="stringValue" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to stringValue not reproduced: autocomplete -->
        <button type="button" (click)="addItem()" [disabled]="submitting()">Add</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="item" type="text" autocomplete="off" [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
        <!-- TODO(widget-attributes): attributes bound to item not reproduced: autocomplete_columns_not_carried -->
        <button type="button" (click)="addItemWithLastRate()" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to storePurchaseController.billItems not emitted: endpoint_not_available -->
        <label>Invoice No : </label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="invoiceNumber" type="text" formControlName="invoiceNumber" />
        <!-- TODO(widget-attributes): attributes bound to invoiceNumber not reproduced: autocomplete -->
        <label>Invoice Date</label>
        <!-- TODO(widget): p:calendar bound to invoiceDate not emitted: widget_type_unproven -->
        <label>Qutation Number</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qutationNumber" type="text" formControlName="qutationNumber" />
        <label>Select Expense</label>
        <label>Value</label>
        <label>Descreption</label>
        <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="rate" type="text" formControlName="rate" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to rate not reproduced: autocomplete, onfocus -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="descreption" type="text" formControlName="descreption" />
        <!-- TODO(widget-attributes): attributes bound to descreption not reproduced: maxlength -->
        <button type="button" (click)="addExpense()" [disabled]="submitting()">Add Expense</button>
      <!-- TODO(widget): p:dataTable bound to storePurchaseController.billExpenses not emitted: endpoint_not_available -->
        <label>Gross Total</label>
        <span>{{ displayValues.total }}</span>
        <label>Tax</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="tax" type="text" formControlName="tax" />
        <!-- TODO(widget-attributes): attributes bound to tax not reproduced: autocomplete -->
        <label>Expenses</label>
        <span>{{ displayValues.expenseTotal }}</span>
        <label>Discount</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="discount" type="text" formControlName="discount" />
        <!-- TODO(widget-attributes): attributes bound to discount not reproduced: autocomplete -->
        <label>Net Total</label>
        <span>{{ displayValues.netTotal }}</span>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
      }
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;storePurchaseController.createSerialNumber()&#125; process=&#64;this update=txtInventoryCode panelInventoryItemDetails) bound to item: ajax_event_unsupported:itemSelect -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;storePurchaseController.purchaseRateListener(storePurchaseController.currentBillItem.pharmaceuticalBillItem)&#125; process=&#64;this acItem update=tmpRetail) bound to purchaseRate: ajax_process_search_expression:&#64;this acItem -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;storePurchaseController.setBatch()&#125; process=&#64;this tmp update=tmp) bound to storePurchaseController.currentBillItem.pharmaceuticalBillItem.doe: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=itemselectgrid update=itemList itemselectgrid :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; focusItem :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totalSaleValue&#39;,view).clientId&#125; msg) bound to storePurchaseController.addItem: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;storePurchaseController.createSerialNumber()&#125; process=&#64;this update=txtInventoryCode panelInventoryItemDetails) bound to item: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-primary event=action process=PnlAdd update=itemList PnlAdd :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; focusItem :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totalSaleValue&#39;,view).clientId&#125;) bound to storePurchaseController.addItemWithLastRate: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event=blur listener=#&#123;storePurchaseController.onEdit(ph)&#125; process=item qty freeQty purchase retail update=item qty freeQty purchase retail total totalSaleValue :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to tmpQty: ajax_process_target_unresolved:item -->
      <!-- TODO(f:ajax event=blur listener=#&#123;storePurchaseController.onEdit(ph)&#125; process=item qty freeQty purchase retail update=item qty freeQty purchase retail total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to freeQty: ajax_process_target_unresolved:item -->
      <!-- TODO(f:ajax event=blur listener=#&#123;storePurchaseController.onEditPurchaseRate(ph)&#125; process=&#64;this qty item qty freeQty purchase retail update=profMargin &#64;this retail total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to purchaseRate: ajax_process_target_unresolved:item -->
      <!-- TODO(f:ajax event=blur listener=#&#123;storePurchaseController.onEdit(ph)&#125; process=item qty freeQty purchase retail update=profMargin &#64;this total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to retailRate: ajax_process_target_unresolved:item -->
      <!-- TODO(f:ajax event=blur listener=#&#123;pharmacyPurchaseController.onEdit(ph)&#125; process=&#64;this update=total totalSaleValue :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to stringValue: ajax_listener_unresolved -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;pharmacyPurchaseController.setBatch(ph)&#125; process=&#64;this update=txtBatch) bound to doe: ajax_listener_unresolved -->
      <!-- TODO(p:commandButton class=ui-button-Danger event=action process=itemList cmdRemove update=itemList) bound to storePurchaseController.remove: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-Warning event=action process=billExpenseGrid update=tblExpenses :#&#123;p:resolveFirstComponentWithId(&#39;billExpenseGrid&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;net&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblBillExpenses&#39;,view).clientId&#125;) bound to storePurchaseController.addExpense: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnRemoveExpense update=tblExpenses :#&#123;p:resolveFirstComponentWithId(&#39;billExpenseGrid&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;net&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblBillExpenses&#39;,view).clientId&#125;) bound to storePurchaseController.removeExpense: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;storePurchaseController.calNetTotal()&#125; process=gro tx dis update=net) bound to tax: ajax_process_target_unresolved:gro -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;storePurchaseController.calNetTotal()&#125; process=gro tx dis update=net) bound to discount: ajax_process_target_unresolved:gro -->
    </form>
  `,
})
export class StorePurchaseComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForPoOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; expenseTotal: number; netTotal: number } = { total: 0, expenseTotal: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    referenceInstitution: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    item: [''],
    tmpQty: [0],
    freeQty: [0],
    purchaseRate: [0],
    stringValue: [''],
    invoiceNumber: [''],
    qutationNumber: [''],
    rate: [0],
    descreption: [''],
    tax: [0],
    discount: [0],
  });


  protected enumController: { paymentMethodsForPo: Record<string, string>[] } = { paymentMethodsForPo: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly storePurchaseControllerApi: StorePurchaseControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/store/store_purchase.xhtml@5031)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/store/store_purchase.xhtml@27806)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-purchase-xhtml');
    this.enumControllerApi.getPaymentMethodsForPo().subscribe({
      next: (value) => { this.enumController.paymentMethodsForPo = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPo', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPo().subscribe({
      next: (value) => { this.paymentMethodsForPoOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPo items', error); },
    });
  }

  protected settle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storePurchaseController.settle
    // business logic not yet extracted for settle — see eir::uir's module docs
    console.warn("settle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storePurchaseControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected addItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storePurchaseController.addItem
    // business logic not yet extracted for addItem — see eir::uir's module docs
    console.warn("addItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addItemWithLastRate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storePurchaseController.addItemWithLastRate
    // business logic not yet extracted for addItemWithLastRate — see eir::uir's module docs
    console.warn("addItemWithLastRate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addExpense(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storePurchaseController.addExpense
    // business logic not yet extracted for addExpense — see eir::uir's module docs
    console.warn("addExpense: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_item = signal<readonly Record<string, string>[]>([]);
  protected readonly label_item = signal<string>('');

  protected suggest_item(text: string): void {
    this.label_item.set(text);
    this.form.get('item')?.setValue('');
    if (text.length < 1) {
      this.suggestions_item.set([]);
      return;
    }
    this.itemControllerApi.getCompleteStoreItem({ query: text }).subscribe({
      next: (list) => this.suggestions_item.set(list ?? []),
      error: (error: unknown) => console.error('completeStoreItem', error),
    });
  }

  protected pick_item(suggestion: Record<string, string>): void {
    this.label_item.set(suggestion['label']);
    this.form.get('item')?.setValue(suggestion['value']);
    this.suggestions_item.set([]);
  }

  protected blur_item(): void {
    this.suggestions_item.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('item')?.value === '') {
      this.label_item.set('');
    }
  }
}
