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
import { StoreGrnControllerApi } from '../api/store-grn-controller.api';
import { StoreGrnControllerBillExpensesView } from '../api/models';

@Component({
  selector: 'app-store-grn',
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
      <button type="button" (click)="settle()" [disabled]="submitting()">Settle</button>
      <label>Supplier</label>
      <!-- TODO(widget): p:autoComplete bound to fromInstitution not emitted: entity_converter_not_proven:converter_attribute (converter) -->
      <label>GRN Institution</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="referenceInstitution" type="text" formControlName="referenceInstitution" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">SelectPayment method</option>
        @for (item of paymentMethodsForPoOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditDuration" type="text" formControlName="creditDuration" />
      <!-- TODO(widget): p:dataTable bound to storeGrnController.billItems not emitted: table_attributes_unsupported (ajax, editable) -->
      <label>Invoice No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="invoiceNumber" type="text" formControlName="invoiceNumber" />
      <!-- TODO(widget-attributes): attributes bound to invoiceNumber not reproduced: autocomplete -->
      <label>Invoice Date</label>
      <!-- TODO(widget): p:calendar bound to invoiceDate not emitted: widget_type_unproven -->
      <label>Select Expense</label>
      <label>Value</label>
      <label>Descreption</label>
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="rate" type="text" formControlName="rate" class="numericTxt" />
      <!-- TODO(widget-attributes): attributes bound to rate not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="descreption" type="text" formControlName="descreption" />
      <!-- TODO(widget-attributes): attributes bound to descreption not reproduced: maxlength -->
      <button type="button" (click)="addExpense()" [disabled]="submitting()">Add Expense</button>
      <table>
        <thead>
          <tr>
            <th>Expense</th>
            <th>Value</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          @for (be of storeGrnController.billExpenses; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to storeGrnController.billExpenses not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to storeGrnController.billExpenses not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to storeGrnController.billExpenses not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): p:command bound to removeItemEx not emitted: row_command_not_carried:row_argument -->
              </td>
            </tr>
          }
          @if ((storeGrnController.billExpenses ?? []).length === 0) {
            <tr>
              <td colspan="4">No Bill Expenses</td>
            </tr>
          }
        </tbody>
      </table>
      <label>Gross Total</label>
      <label>Expenses</label>
      <label>Discount</label>
      <!-- TODO(widget): h:inputText bound to discount not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label>Round Off Net Total</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cashPaid" type="text" formControlName="cashPaid" />
      <!-- TODO(widget-attributes): attributes bound to cashPaid not reproduced: autocomplete -->
      <label>Adjustment</label>
      <span>{{ displayValues.adjustedTotal }}</span>
      <label>Net Total</label>
      <dialog id="dlg_dlgAdd">
        <header>Add Chiled Item</header>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="item" type="text" autocomplete="off" [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
        <!-- TODO(widget-attributes): attributes bound to item not reproduced: autocomplete_columns_not_carried -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="tmpQty" type="text" formControlName="tmpQty" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to tmpQty not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="freeQty" type="text" formControlName="freeQty" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to freeQty not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="purchaseRate" type="text" formControlName="purchaseRate" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to purchaseRate not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="retailRate" type="text" formControlName="retailRate" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to retailRate not reproduced: autocomplete -->
        <!-- TODO(widget): p:calendar bound to doe not emitted: widget_type_unproven -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="stringValue" type="text" formControlName="stringValue" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to stringValue not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="make" formControlName="make">
          <option [ngValue]="null">Select a Make</option>
          @for (item of itemsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="model" type="text" formControlName="model" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="code" type="text" formControlName="code" />
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="description" formControlName="description"></textarea>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="barcode" type="text" formControlName="barcode" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="serialNo" type="text" formControlName="serialNo" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="registrationNo" type="text" formControlName="registrationNo" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="chassisNo" type="text" formControlName="chassisNo" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="engineNo" type="text" formControlName="engineNo" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="colour" type="text" formControlName="colour" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="warrentyCertificateNumber" type="text" formControlName="warrentyCertificateNumber" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="warrentyDuration" type="text" formControlName="warrentyDuration" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="deprecitionRate" type="text" formControlName="deprecitionRate" />
        <!-- TODO(widget): p:autoComplete bound to manufacturer not emitted: entity_converter_not_proven:force_selection_absent -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="otherNotes" formControlName="otherNotes"></textarea>
        <button type="button" (click)="addItem()" [disabled]="submitting()">Add Item</button>
        <button type="button" (click)="hide_dlgAdd()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_dlgDetail">
        <button type="button" (click)="updateItemDetail()" [disabled]="submitting()">Update</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="make" formControlName="make">
          <option [ngValue]="null">Select a Make</option>
          @for (item of itemsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="model" type="text" formControlName="model" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="code" type="text" formControlName="code" />
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="description" formControlName="description"></textarea>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="barcode" type="text" formControlName="barcode" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="serialNo" type="text" formControlName="serialNo" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="registrationNo" type="text" formControlName="registrationNo" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="chassisNo" type="text" formControlName="chassisNo" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="engineNo" type="text" formControlName="engineNo" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="colour" type="text" formControlName="colour" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="warrentyCertificateNumber" type="text" formControlName="warrentyCertificateNumber" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="warrentyDuration" type="text" formControlName="warrentyDuration" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="deprecitionRate" type="text" formControlName="deprecitionRate" />
        <!-- TODO(widget): p:autoComplete bound to manufacturer not emitted: entity_converter_not_proven:force_selection_absent -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="otherNotes" formControlName="otherNotes"></textarea>
        <button type="button" (click)="hide_dlgDetail()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" (click)="viewPoList()" [disabled]="submitting()">PO List</button>
      <button type="button" (click)="createPoTableStore()" [disabled]="submitting()">PO List</button>
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=duration) bound to paymentMethod: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;storeGrnController.onEdit&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;txtBatch&#39;,view).clientId&#125;) bound to storeGrnController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;storeGrnController.onEdit&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;txtBatch&#39;,view).clientId&#125;) bound to storeGrnController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-Warning event=action oncomplete=PF(&#39;dlgAdd&#39;).show(); process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;dialogChannelDetail&#39;,view).clientId&#125;) bound to offset:10383: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-Warning mx-1 event=action oncomplete=PF(&#39;dlgDetail&#39;).show(); process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;dialogChannelDetail&#39;,view).clientId&#125;) bound to offset:11040: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=billExpenseGrid update=tblExpenses billExpenseGrid tot focusExpense ) bound to storeGrnController.addExpense: ajax_update_target_static:focusExpense -->
      <!-- TODO(p:commandButton event=action process=billExpenseGrid update=tblExpenses billExpenseGrid tot focusExpense ) bound to storeGrnController.addExpense: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;storeGrnController.changeDiscountLitenerNew&#125; process=gro &#64;this update=net lblAdjustment) bound to storeGrnController.grnBill.discount: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;storeGrnController.changeDiscountLitenerNew&#125; process=gro &#64;this update=net lblAdjustment) bound to cashPaid: ajax_process_target_unresolved:gro -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;storeGrnController.createSerialNumber()&#125; process=&#64;this update=txtInventoryCode) bound to item: ajax_event_unsupported:itemSelect -->
      <!-- TODO(f:ajax event=blur listener=#&#123;storeGrnController.purchaseRateListener(storeGrnController.currentBillItem.pharmaceuticalBillItem)&#125; process=&#64;this update=tmpRetail) bound to purchaseRate: ajax_listener_unresolved -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;storeGrnController.batchListener()&#125; process=&#64;this update=tmp) bound to storeGrnController.currentBillItem.pharmaceuticalBillItem.doe: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=dialogChannelAdded update=&#64;this dialogChannelAdded itemList) bound to storeGrnController.addItem: ajax_process_target_unresolved:dialogChannelAdded -->
      <!-- TODO(p:commandButton event=action process=dialogChannelDetail update=itemList) bound to storeGrnController.updateItemDetail: ajax_process_target_unresolved:dialogChannelDetail -->
    </form>
  `,
})
export class StoreGrnComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForPoOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Make>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { adjustedTotal: number } = { adjustedTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    referenceInstitution: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    creditDuration: [0],
    invoiceNumber: [''],
    rate: [0],
    descreption: [''],
    cashPaid: [0],
    item: [''],
    tmpQty: [0],
    freeQty: [{ value: 0, disabled: true }],
    purchaseRate: [0],
    retailRate: [0],
    stringValue: [''],
    make: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    model: [''],
    code: [''],
    description: [''],
    barcode: [''],
    serialNo: [''],
    registrationNo: [''],
    chassisNo: [''],
    engineNo: [''],
    colour: [''],
    warrentyCertificateNumber: [''],
    warrentyDuration: [0],
    deprecitionRate: [0],
    otherNotes: [''],
  });


  protected enumController: { paymentMethodsForPo: Record<string, string>[] } = { paymentMethodsForPo: [] };

  protected storeGrnController: { billExpenses: StoreGrnControllerBillExpensesView[] } = { billExpenses: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly storeGrnControllerApi: StoreGrnControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/store/store_grn.xhtml@32674)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-grn-xhtml');
    this.enumControllerApi.getPaymentMethodsForPo().subscribe({
      next: (value) => { this.enumController.paymentMethodsForPo = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPo', error); },
    });
    this.storeGrnControllerApi.getBillExpenses().subscribe({
      next: (value) => { this.storeGrnController.billExpenses = value;  },
      error: (error: unknown) => { console.error('storeGrnController.billExpenses', error); },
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
    // TODO(call): form_body_not_proven:iteration_variable_written: storeGrnController.settle
    // business logic not yet extracted for settle — see eir::uir's module docs
    console.warn("settle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addExpense(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: storeGrnController.addExpense
    // business logic not yet extracted for addExpense — see eir::uir's module docs
    console.warn("addExpense: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: storeGrnController.addItem
    // business logic not yet extracted for addItem — see eir::uir's module docs
    console.warn("addItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updateItemDetail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:dialogChannelDetail: storeGrnController.updateItemDetail
    // business logic not yet extracted for updateItemDetail — see eir::uir's module docs
    console.warn("updateItemDetail: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected viewPoList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storeGrnController.viewPoList
    // business logic not yet extracted for viewPoList — see eir::uir's module docs
    console.warn("viewPoList: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /store-purchase-order-list-for-recieve; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/store/store_grn.xhtml)
    this.submitting.set(false);
  }

  protected createPoTableStore(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: searchController.createPoTableStore
    // business logic not yet extracted for createPoTableStore — see eir::uir's module docs
    console.warn("createPoTableStore: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_dlgAdd(): void {
    (document.getElementById('dlg_dlgAdd') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgAdd(): void {
    (document.getElementById('dlg_dlgAdd') as HTMLDialogElement | null)?.close();
  }

  protected show_dlgDetail(): void {
    (document.getElementById('dlg_dlgDetail') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgDetail(): void {
    (document.getElementById('dlg_dlgDetail') as HTMLDialogElement | null)?.close();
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
    this.itemControllerApi.getCompleteStoreInventryItem({ query: text }).subscribe({
      next: (list) => this.suggestions_item.set(list ?? []),
      error: (error: unknown) => console.error('completeStoreInventryItem', error),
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
