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
import { EnumControllerApi } from '../api/enum-controller.api';
import { PharmacyPurchaseControllerApi } from '../api/pharmacy-purchase-controller.api';
import { PharmacyPurchaseControllerBillExpensesView } from '../api/models';

@Component({
  selector: 'app-pharmacy-pharmacy-purchase',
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
        <div class="ui-growl ui-widget" id="msg">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="settle()" [disabled]="submitting()">Settle</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">New Direct Purchase Bill</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="warningMessage" formControlName="warningMessage" class="text-warning w-100" readonly></textarea>
        <label>Select Supplier</label>
        <!-- TODO(widget): p:autoComplete bound to fromInstitution not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
        <label>Purchasing Institution</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="referenceInstitution" type="text" formControlName="referenceInstitution" />
        <!-- TODO(widget-attributes): attributes bound to referenceInstitution not reproduced: class, inputStyleClass -->
        <label class="mb-2">Payment Method</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          <option [ngValue]="null">Select Payment Method</option>
          @for (item of paymentMethodsForGrnOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comments" type="text" formControlName="comments" class="mx-2" placeholder="Enter a Comment" />
        <label>Select Item</label>
        <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (maxResults, queryDelay) -->
        <label>Qty</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty" type="text" formControlName="qty" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to qty not reproduced: autocomplete, onfocus -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qtyPacks" type="text" formControlName="qtyPacks" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to qtyPacks not reproduced: autocomplete, onfocus -->
        <label>Free</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="freeQty" type="text" formControlName="freeQty" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to freeQty not reproduced: autocomplete, onfocus -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="freeQtyPacks" type="text" formControlName="freeQtyPacks" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to freeQtyPacks not reproduced: autocomplete, onfocus -->
        <label>Purchase Rate</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="purchaseRate" type="text" formControlName="purchaseRate" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to purchaseRate not reproduced: autocomplete, onfocus -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="purchaseRatePack" type="text" formControlName="purchaseRatePack" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to purchaseRatePack not reproduced: autocomplete, onfocus -->
        <label>Sale Price (Per Unit)</label>
        <!-- TODO(widget): p:inputText bound to retailRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <label>DOE(DD MM YY)</label>
        <!-- TODO(widget): p:calendar bound to doe not emitted: widget_type_unproven (inputStyleClass) -->
        <label>Batch No</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="stringValue" type="text" formControlName="stringValue" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to stringValue not reproduced: autocomplete -->
        <button type="button" (click)="addItem()" [disabled]="submitting()">Add</button>
        <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
        <button type="button" (click)="addItemWithLastRate()" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyPurchaseController.billItems not emitted: endpoint_not_available -->
        <label>Gross Total</label>
        <span>{{ displayValues.total }}</span>
        <label>Tax</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="tax" type="text" formControlName="tax" (keyup)="ajax_tax_keyup()" />
        <!-- TODO(widget-attributes): attributes bound to tax not reproduced: autocomplete -->
        <label>Discount</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="discount" type="text" formControlName="discount" (keyup)="ajax_discount_keyup()" />
        <!-- TODO(widget-attributes): attributes bound to discount not reproduced: autocomplete -->
        <label>Net Total</label>
        <span>{{ displayValues.netTotal }}</span>
        <label>Sale Value</label>
        <span>{{ displayValues.saleValue }}</span>
        <label>Invoice No </label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="invoiceNumber" type="text" formControlName="invoiceNumber" class="mx-4 w-100" />
        <!-- TODO(widget-attributes): attributes bound to invoiceNumber not reproduced: autocomplete -->
        <label>Invoice Date</label>
        <!-- TODO(widget): p:calendar bound to invoiceDate not emitted: widget_type_unproven (inputStyleClass) -->
        <label>Select Expense</label>
        <label>Value</label>
        <label>Description</label>
        <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="rate" type="text" formControlName="rate" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to rate not reproduced: autocomplete, onfocus -->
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
            </tr>
          </thead>
          <tbody>
            @for (be of pharmacyPurchaseController.billExpenses; track $index) {
              <tr>
                <td>
      <!-- TODO(widget): element bound to pharmacyPurchaseController.billExpenses not emitted: not_modelled_in_repeat -->
                </td>
                <td>
      <!-- TODO(widget): element bound to pharmacyPurchaseController.billExpenses not emitted: not_modelled_in_repeat -->
                </td>
                <td>
      <!-- TODO(widget): element bound to pharmacyPurchaseController.billExpenses not emitted: not_modelled_in_repeat -->
                </td>
              </tr>
            }
            @if ((pharmacyPurchaseController.billExpenses ?? []).length === 0) {
              <tr>
                <td colspan="3">No Bill Expenses</td>
              </tr>
            }
          </tbody>
        </table>
        <!-- TODO(widget): p:dataTable bound to pharmacyItemExcelManager.itemNamesFailedToImport not emitted: repeat_source_unproven -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
      }
      <!-- TODO(p:ajax event=change process=cmbPs update=paymentMethodDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacyPurchaseController.onItemSelect&#125; process=acItem update=txtQty txtFreeQty txtPrate txtRetailRate) bound to pharmacyPurchaseController.currentBillItem.item: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;pharmacyPurchaseController.setBatch()&#125; process=&#64;this tmp update=tmp) bound to pharmacyPurchaseController.currentBillItem.pharmaceuticalBillItem.doe: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=itemselectgrid update=itemList itemselectgrid tot focusItem :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totalSaleValue&#39;,view).clientId&#125; msg) bound to pharmacyPurchaseController.addItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-primary event=action process=PnlAdd update=itemList PnlAdd tot focusItem :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totalSaleValue&#39;,view).clientId&#125;) bound to pharmacyPurchaseController.addItemWithLastRate: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event=blur listener=#&#123;pharmacyPurchaseController.onEdit(ph)&#125; process=item qty amppfreeQty ampfreeQty purchase retail update=item ampqty amppqty amppfreeQty ampfreeQty purchase retail total totalSaleValue :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to qty: ajax_process_target_unresolved:item -->
      <!-- TODO(f:ajax event=blur listener=#&#123;pharmacyPurchaseController.onEdit(ph)&#125; process=item qty freeQty purchase retail update=item ampqty amppqty freeQty purchase retail total totalSaleValue :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to qtyPacks: ajax_process_target_unresolved:item -->
      <!-- TODO(f:ajax event=blur listener=#&#123;pharmacyPurchaseController.onEdit(ph)&#125; process=item qty ampfreeQty purchase retail update=item qty ampfreeQty purchase retail total totalSaleValue :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to freeQty: ajax_process_target_unresolved:item -->
      <!-- TODO(f:ajax event=blur listener=#&#123;pharmacyPurchaseController.onEdit(ph)&#125; process=item qty amppfreeQty ampfreeQty purchase retail update=item amppfreeQty qty ampfreeQty purchase retail total totalSaleValue :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to freeQtyPacks: ajax_process_target_unresolved:item -->
      <!-- TODO(f:ajax event=blur listener=#&#123;pharmacyPurchaseController.onEditPurchaseRate(ph)&#125; process=&#64;this qty item qty freeQty purchase retail update=itemList totalSaleValue :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to purchaseRate: ajax_process_target_unresolved:qty -->
      <!-- TODO(f:ajax event=blur listener=#&#123;pharmacyPurchaseController.onEdit(ph)&#125; process=item qty freeQty purchase retail update=itemList totalSaleValue :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to retailRate: ajax_process_target_unresolved:item -->
      <!-- TODO(f:ajax event=blur listener=#&#123;pharmacyPurchaseController.onEdit(ph)&#125; process=&#64;this update=total totalSaleValue :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to stringValue: ajax_listener_unresolved -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;pharmacyPurchaseController.setBatch(ph)&#125; process=&#64;this update=txtBatch) bound to doe: ajax_listener_unresolved -->
    </form>
  `,
})
export class PharmacyPharmacyPurchaseComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForGrnOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; netTotal: number; saleValue: number } = { total: 0, netTotal: 0, saleValue: 0 };
  protected readonly form = this.fb.nonNullable.group({
    warningMessage: [''],
    referenceInstitution: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
    qty: [0],
    qtyPacks: [0],
    freeQty: [0],
    freeQtyPacks: [0],
    purchaseRate: [0],
    purchaseRatePack: [0],
    stringValue: [''],
    tax: [0],
    discount: [0],
    invoiceNumber: [''],
    rate: [0],
    descreption: [''],
  });


  protected pharmacyPurchaseController: { warningMessage: string | null; billExpenses: PharmacyPurchaseControllerBillExpensesView[] } = { warningMessage: null, billExpenses: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly pharmacyPurchaseControllerApi: PharmacyPurchaseControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_purchase.xhtml@38583)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_purchase.xhtml@39765)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-purchase-xhtml');
    this.pharmacyPurchaseControllerApi.getWarningMessage().subscribe({
      next: (value) => { this.pharmacyPurchaseController.warningMessage = value;  },
      error: (error: unknown) => { console.error('pharmacyPurchaseController.warningMessage', error); },
    });
    this.pharmacyPurchaseControllerApi.getBillExpenses().subscribe({
      next: (value) => { this.pharmacyPurchaseController.billExpenses = value;  },
      error: (error: unknown) => { console.error('pharmacyPurchaseController.billExpenses', error); },
    });
    this.enumControllerApi.getPaymentMethodsForGrn$2().subscribe({
      next: (value) => { this.paymentMethodsForGrnOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForGrn~2 items', error); },
    });
  }

  protected settle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyPurchaseController.settle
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
    this.pharmacyPurchaseControllerApi.makeNull().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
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
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyPurchaseController.addItem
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
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyPurchaseController.addItemWithLastRate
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
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyPurchaseController.addExpense
    // business logic not yet extracted for addExpense — see eir::uir's module docs
    console.warn("addExpense: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_tax_keyup(): void {
    if (this.form.controls['tax'].invalid) {
      this.form.controls['tax'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for pharmacyPurchaseController.calNetTotal
  }

  protected ajax_discount_keyup(): void {
    if (this.form.controls['discount'].invalid) {
      this.form.controls['discount'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for pharmacyPurchaseController.calNetTotal
  }
}
