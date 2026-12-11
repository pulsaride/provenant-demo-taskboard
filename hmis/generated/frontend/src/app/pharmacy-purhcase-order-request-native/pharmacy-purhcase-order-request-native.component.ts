import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PurchaseOrderRequestNativeSqlControllerApi } from '../api/purchase-order-request-native-sql-controller.api';
import { StockControllerApi } from '../api/stock-controller.api';
import { StockControllerSelectedItemExpiaringStocksView, StockControllerSelectedItemStocksView, StockControllerSelectedItemView } from '../api/models';

@Component({
  selector: 'app-pharmacy-purhcase-order-request-native',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      <!-- TODO(widget): p:dataTable bound to purchaseOrderRequestNativeSqlController.billItems not emitted: table_attributes_unsupported (column:class, column:selectionBox, selection) -->
      <!-- TODO(widget): p:autoComplete bound to toInstitution not emitted: entity_converter_not_proven:converter_attribute (converter, onkeydown) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select Payment method</option>
        @for (item of paymentMethodsForGrnOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditDuration" type="text" formControlName="creditDuration" />
      <!-- TODO(widget-attributes): attributes bound to creditDuration not reproduced: onfocus -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="consignment" type="checkbox" formControlName="consignment" />
      <label for="consignment">Consignment</label>
      <label class="form-label w-100">Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="form-control w-100"></textarea>
      <!-- TODO(widget): p:selectOneMenu bound to departmentType not emitted: widget_attributes_unsupported (disabled) -->
      <label class="form-label w-100">Total Value</label>
      <span>{{ displayValues.netTotal }}</span>
      <button type="button" (click)="saveRequest()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="finalizeRequest()" [disabled]="submitting()">Finalize</button>
      <button type="button" (click)="resetBillValues()" [disabled]="submitting()">New Order</button>
      <label class="form-label w-100">Add supplier Items</label>
      <button type="button" (click)="addAllSupplierItems()" [disabled]="submitting()">Add All</button>
      <button type="button" (click)="addAllSupplierItemsBelowRol()" [disabled]="submitting()">Add Items Below ROL</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="item" formControlName="item">
        @for (item of dealorItemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to item not reproduced: child:p:column, class, filter, filterMatchMode, height, var -->
      <button type="button" (click)="addItem()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (maxResults, minQueryLength, onkeydown, scrollHeight) -->
      <button type="button" (click)="addItem()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): call bound to purchaseOrderRequestNativeSqlController.setPrintPreview not emitted: endpoint_not_available -->
      <button type="button" (click)="resetBillValues()" [disabled]="submitting()">New Order</button>
      <button type="button" (click)="prepareEmailDialog()" [disabled]="submitting()">Send Email</button>
      <button type="button" (click)="resetBillValues()" [disabled]="submitting()">New Order</button>
      <dialog id="dlg_stockDetailsDialog">
        <header>Stock Details</header>
        <div>
          <span>Item: {{ stockController.selectedItem?.name }}</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Expiry Date</th>
              <th>Department</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            @for (s of stockController.selectedItemStocks; track $index) {
              <tr>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
                </td>
                <td>
                    {{ s.department?.name }}
                </td>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
                </td>
              </tr>
            }
          </tbody>
        </table>
        <div>
          Total Stock Quantity:
          <span>{{ displayValues.totalStockQty }}</span>
        </div>
        <button type="button" (click)="hide_stockDetailsDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_expStockDetailsDialog">
        <header>Expiring Stock Details</header>
        <div>
          <span>{{ stockController.selectedItem?.name }}</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Expiry Date</th>
              <th>Department</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            @for (s of stockController.selectedItemExpiaringStocks; track $index) {
              <tr>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
                </td>
                <td>
                    {{ s.department?.name }}
                </td>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
                </td>
              </tr>
            }
          </tbody>
        </table>
        <div>
          Total Expiaring Quentity by
          <span>{{ displayValues.shortExpiaryDate }}</span>
          :
          <span>{{ displayValues.expiaringStockQty }}</span>
        </div>
        <button type="button" (click)="hide_expStockDetailsDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_emailDialog">
        <header>Send Purchase Order Email</header>
        <div class="p-3">
          <div class="mb-3">
            <label>Supplier: </label>
            <span>{{ displayValues.name }}</span>
          </div>
          <div class="mb-3">
            <label for="emailRecipient" class="form-label">Email Address:</label>
            <input id="emailRecipient" type="text" formControlName="emailRecipient" class="w-100" placeholder="Enter email address" />
            <!-- TODO(widget-attributes): attributes bound to emailRecipient not reproduced: validation_message:requiredMessage -->
          </div>
          <div class="d-flex justify-content-end gap-2">
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
            <button type="button" (click)="sendPurchaseOrderEmail()" [disabled]="submitting()">Send Email</button>
          </div>
        </div>
        <button type="button" (click)="hide_emailDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_purchaseOrderConfigDialog">
        <header>Purchase Order Request Printer Configuration</header>
        <div class="row">
          <div class="col-md-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Purchase Order Paper Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="custom1Paper" class="ms-2">A4 Paper Custom Format 1</label>
                  <input id="custom1Paper" type="checkbox" formControlName="custom1Paper" />
                  <small class="form-text text-muted d-block">A4 purchase order format - Custom 1</small>
                </div>
                <div class="mb-3">
                  <label for="custom2Paper" class="ms-2">A4 Paper Custom Format 2</label>
                  <input id="custom2Paper" type="checkbox" formControlName="custom2Paper" />
                  <small class="form-text text-muted d-block">A4 purchase order format - Custom 2</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="purchaseOrderConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <button type="button" (click)="saveConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_purchaseOrderConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/pharmacy-purhcase-order-request" [queryParams]="conversation.carried()">pharmacy-purhcase-order-request</button>
      <!-- TODO(p:commandButton class=ui-button-icon-only mx-3 event=action process=&#64;this update=:form:itemHistoryAboveWrapper :form:itemHistoryBelowWrapper) bound to purchaseOrderRequestNativeSqlController.displayItemDetails: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=blur listener=#&#123;purchaseOrderRequestNativeSqlController.onEdit(bi)&#125; process=&#64;this price update=total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; &#64;this :#&#123;p:resolveFirstComponentWithId(&#39;pageMessages&#39;,view).clientId&#125;) bound to bi.billItemFinanceDetails.quantity: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;purchaseOrderRequestNativeSqlController.onEdit(bi)&#125; process=&#64;this price update=total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;  &#64;this :#&#123;p:resolveFirstComponentWithId(&#39;pageMessages&#39;,view).clientId&#125;) bound to bi.billItemFinanceDetails.freeQuantity: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;purchaseOrderRequestNativeSqlController.onEdit(bi)&#125; process=&#64;this qty update=total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to bi.billItemFinanceDetails.lineGrossRate: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=itemList tabindex=-1 update=itemList :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; :form:itemHistoryAboveWrapper :form:itemHistoryBelowWrapper) bound to purchaseOrderRequestNativeSqlController.removeItem: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event=itemSelect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;exDItem&#39;,view).clientId&#125;) bound to purchaseOrderRequestNativeSqlController.currentBill.toInstitution: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=po) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=duration) bound to paymentMethod: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=change process=po update=po exDItem exItem) bound to purchaseOrderRequestNativeSqlController.currentBill.departmentType: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=m-1 ui-button-success event=action process=exDItem &#64;this po update=exDItem :#&#123;p:resolveFirstComponentWithId(&#39;itemList&#39;,view).clientId&#125; tot po pageMessages) bound to purchaseOrderRequestNativeSqlController.addItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-success event=action process=exItem &#64;this po update=exItem :#&#123;p:resolveFirstComponentWithId(&#39;itemList&#39;,view).clientId&#125; tot po pageMessages) bound to purchaseOrderRequestNativeSqlController.addItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;purchaseOrderConfigDialog&#39;).show();) bound to offset:34593: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;emailDialog&#39;).show(); update=emailDialogForm) bound to purchaseOrderRequestNativeSqlController.prepareEmailDialog: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;emailDialog&#39;).hide();) bound to offset:42404: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;purchaseOrderConfigController.loadCurrentConfig&#125; update=purchaseOrderConfigForm) bound to offset:43192: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;purchaseOrderConfigDialog&#39;).hide(); return false;) bound to offset:46260: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;purchaseOrderConfigDialog&#39;).hide(); return false;) bound to offset:46260: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyPurhcaseOrderRequestNativeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForGrnOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly dealorItemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { netTotal: number; totalStockQty: number; shortExpiaryDate: string; expiaringStockQty: number; name: string } = { netTotal: 0, totalStockQty: 0, shortExpiaryDate: '', expiaringStockQty: 0, name: '' };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    creditDuration: [0],
    consignment: [false],
    comments: [''],
    item: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    emailRecipient: ['', [Validators.required]],
    custom1Paper: [false],
    custom2Paper: [false],
  });


  protected purchaseOrderRequestNativeSqlController: { dealorItems: Record<string, string>[]; emailRecipient: string | null } = { dealorItems: [], emailRecipient: null };

  protected stockController: { selectedItem: StockControllerSelectedItemView | null; totalStockQty: number | null; shortExpiaryDate: string | null; expiaringStockQty: number | null; selectedItemStocks: StockControllerSelectedItemStocksView[]; selectedItemExpiaringStocks: StockControllerSelectedItemExpiaringStocksView[] } = { selectedItem: null, totalStockQty: null, shortExpiaryDate: null, expiaringStockQty: null, selectedItemStocks: [], selectedItemExpiaringStocks: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly purchaseOrderRequestNativeSqlControllerApi: PurchaseOrderRequestNativeSqlControllerApi,
    private readonly stockControllerApi: StockControllerApi,
  ) {}
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_purhcase_order_request_native.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-purhcase-order-request-native-xhtml');
    this.purchaseOrderRequestNativeSqlControllerApi.getDealorItems().subscribe({
      next: (value) => { this.purchaseOrderRequestNativeSqlController.dealorItems = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('purchaseOrderRequestNativeSqlController.dealorItems', error); },
    });
    this.stockControllerApi.getSelectedItem().subscribe({
      next: (value) => { this.stockController.selectedItem = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('stockController.selectedItem', error); },
    });
    this.stockControllerApi.getTotalStockQty().subscribe({
      next: (value) => { this.stockController.totalStockQty = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('stockController.totalStockQty', error); },
    });
    this.stockControllerApi.getShortExpiaryDate().subscribe({
      next: (value) => { this.stockController.shortExpiaryDate = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('stockController.shortExpiaryDate', error); },
    });
    this.stockControllerApi.getExpiaringStockQty().subscribe({
      next: (value) => { this.stockController.expiaringStockQty = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('stockController.expiaringStockQty', error); },
    });
    this.purchaseOrderRequestNativeSqlControllerApi.getEmailRecipient().subscribe({
      next: (value) => { this.purchaseOrderRequestNativeSqlController.emailRecipient = value; if (value != null) { this.form.patchValue({ emailRecipient: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('purchaseOrderRequestNativeSqlController.emailRecipient', error); },
    });
    this.stockControllerApi.getSelectedItemStocks().subscribe({
      next: (value) => { this.stockController.selectedItemStocks = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('stockController.selectedItemStocks', error); },
    });
    this.stockControllerApi.getSelectedItemExpiaringStocks().subscribe({
      next: (value) => { this.stockController.selectedItemExpiaringStocks = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('stockController.selectedItemExpiaringStocks', error); },
    });
    this.enumControllerApi.getPaymentMethodsForGrn$1().subscribe({
      next: (value) => { this.paymentMethodsForGrnOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForGrn~1 items', error); },
    });
    this.purchaseOrderRequestNativeSqlControllerApi.getDealorItems().subscribe({
      next: (value) => { this.dealorItemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('purchaseOrderRequestNativeSqlController.dealorItems items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('item', this.dealorItemsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected saveRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: purchaseOrderRequestNativeSqlController.saveRequest
    // business logic not yet extracted for saveRequest — see eir::uir's module docs
    console.warn("saveRequest: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected finalizeRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: purchaseOrderRequestNativeSqlController.finalizeRequest
    // business logic not yet extracted for finalizeRequest — see eir::uir's module docs
    console.warn("finalizeRequest: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected resetBillValues(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: purchaseOrderRequestNativeSqlController.resetBillValues
    // business logic not yet extracted for resetBillValues — see eir::uir's module docs
    console.warn("resetBillValues: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addAllSupplierItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: purchaseOrderRequestNativeSqlController.addAllSupplierItems
    // business logic not yet extracted for addAllSupplierItems — see eir::uir's module docs
    console.warn("addAllSupplierItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addAllSupplierItemsBelowRol(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: purchaseOrderRequestNativeSqlController.addAllSupplierItemsBelowRol
    // business logic not yet extracted for addAllSupplierItemsBelowRol — see eir::uir's module docs
    console.warn("addAllSupplierItemsBelowRol: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: purchaseOrderRequestNativeSqlController.addItem
    // business logic not yet extracted for addItem — see eir::uir's module docs
    console.warn("addItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareEmailDialog(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: purchaseOrderRequestNativeSqlController.prepareEmailDialog
    // business logic not yet extracted for prepareEmailDialog — see eir::uir's module docs
    console.warn("prepareEmailDialog: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected sendPurchaseOrderEmail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().emailRecipient;
    this.purchaseOrderRequestNativeSqlControllerApi.sendPurchaseOrderEmail(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('sendPurchaseOrderEmail', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: purchaseOrderConfigController.saveConfig
    // business logic not yet extracted for saveConfig — see eir::uir's module docs
    console.warn("saveConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_stockDetailsDialog(): void {
    (document.getElementById('dlg_stockDetailsDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_stockDetailsDialog(): void {
    (document.getElementById('dlg_stockDetailsDialog') as HTMLDialogElement | null)?.close();
  }

  protected show_expStockDetailsDialog(): void {
    (document.getElementById('dlg_expStockDetailsDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_expStockDetailsDialog(): void {
    (document.getElementById('dlg_expStockDetailsDialog') as HTMLDialogElement | null)?.close();
  }

  protected show_emailDialog(): void {
    (document.getElementById('dlg_emailDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_emailDialog(): void {
    (document.getElementById('dlg_emailDialog') as HTMLDialogElement | null)?.close();
  }

  protected show_purchaseOrderConfigDialog(): void {
    (document.getElementById('dlg_purchaseOrderConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_purchaseOrderConfigDialog(): void {
    (document.getElementById('dlg_purchaseOrderConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
