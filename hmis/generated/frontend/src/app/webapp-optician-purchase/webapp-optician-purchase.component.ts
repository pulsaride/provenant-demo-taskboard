import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-webapp-optician-purchase',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <div class="ui-growl ui-widget" id="panelError">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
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
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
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
      <input id="stringValue" type="text" formControlName="stringValue" />
      <!-- TODO(widget-attributes): attributes bound to stringValue not reproduced: autocomplete, size -->
      <button type="button" (click)="addItem()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
      <button type="button" (click)="addItemWithLastRate()" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to opticianPurchaseController.billItems not emitted: endpoint_not_available -->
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
      <!-- TODO(widget): p:dataTable bound to pharmacyItemExcelManager.itemNamesFailedToImport not emitted: repeat_source_unproven -->
      <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(f:ajax event=keyup listener=#&#123;opticianPurchaseController.calculateSaleRate()&#125; process=&#64;this acItem update=tmpRetail) bound to purchaseRate: ajax_process_target_unresolved:acItem -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;opticianPurchaseController.setBatch()&#125; process=&#64;this tmp update=tmp) bound to opticianPurchaseController.currentBillItem.pharmaceuticalBillItem.doe: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=itemselectgrid update=itemList itemselectgrid tot focusItem :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totalSaleValue&#39;,view).clientId&#125; msg) bound to opticianPurchaseController.addItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-primary event=action process=PnlAdd update=itemList PnlAdd tot focusItem :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;totalSaleValue&#39;,view).clientId&#125;) bound to opticianPurchaseController.addItemWithLastRate: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event=blur listener=#&#123;opticianPurchaseController.onEdit(ph)&#125; process=item qty freeQty purchase retail update=item qty freeQty purchase retail total totalSaleValue :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to tmpQty: ajax_process_target_unresolved:item -->
      <!-- TODO(f:ajax event=blur listener=#&#123;opticianPurchaseController.onEdit(ph)&#125; process=item qty freeQty purchase retail update=item qty freeQty purchase retail total totalSaleValue :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to freeQty: ajax_process_target_unresolved:item -->
      <!-- TODO(f:ajax event=blur listener=#&#123;opticianPurchaseController.onEditPurchaseRate(ph)&#125; process=&#64;this qty item qty freeQty purchase retail update=itemList totalSaleValue :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to purchaseRate: ajax_process_target_unresolved:item -->
      <!-- TODO(f:ajax event=blur listener=#&#123;opticianPurchaseController.onEdit(ph)&#125; process=item qty freeQty purchase retail update=itemList totalSaleValue :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to retailRate: ajax_process_target_unresolved:item -->
      <!-- TODO(f:ajax event=blur listener=#&#123;opticianPurchaseController.onEdit(ph)&#125; process=&#64;this update=total totalSaleValue :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to stringValue: ajax_listener_unresolved -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;opticianPurchaseController.setBatch(ph)&#125; process=&#64;this update=txtBatch) bound to doe: ajax_listener_unresolved -->
    </form>
  `,
})
export class WebappOpticianPurchaseComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForPoOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; netTotal: number; saleValue: number } = { total: 0, netTotal: 0, saleValue: 0 };
  protected readonly form = this.fb.nonNullable.group({
    referenceInstitution: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    tmpQty: [0],
    freeQty: [0],
    purchaseRate: [0],
    stringValue: [''],
    tax: [0],
    discount: [0],
    invoiceNumber: [''],
  });


  protected enumController: { paymentMethodsForPo: Record<string, string>[] } = { paymentMethodsForPo: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/optician/purchase.xhtml@26061)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/optician/purchase.xhtml@27647)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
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
    // TODO(call): form_body_not_proven:iteration_variable_written: opticianPurchaseController.settle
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
    // TODO(call): form_body_not_proven:iteration_variable_written: opticianPurchaseController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opticianPurchaseController.addItem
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
    // TODO(call): form_body_not_proven:iteration_variable_written: opticianPurchaseController.addItemWithLastRate
    // business logic not yet extracted for addItemWithLastRate — see eir::uir's module docs
    console.warn("addItemWithLastRate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_tax_keyup(): void {
    if (this.form.controls['tax'].invalid) {
      this.form.controls['tax'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for opticianPurchaseController.calNetTotal
  }

  protected ajax_discount_keyup(): void {
    if (this.form.controls['discount'].invalid) {
      this.form.controls['discount'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for opticianPurchaseController.calNetTotal
  }
}
