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
import { PharmacyPurchaseControllerApi } from '../api/pharmacy-purchase-controller.api';

@Component({
  selector: 'app-pharmacy-wholesale-pharmacy-purchase',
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
        <input id="referenceInstitution" type="text" formControlName="referenceInstitution" (change)="ajax_referenceInstitution_valueChange()" />
        <!-- TODO(widget-attributes): attributes bound to referenceInstitution not reproduced: class, inputStyleClass -->
        <label>Invoice No </label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="invoiceNumber" type="text" formControlName="invoiceNumber" (change)="ajax_invoiceNumber_valueChange()" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to invoiceNumber not reproduced: autocomplete -->
        <label>Invoice Date</label>
        <!-- TODO(widget): p:calendar bound to invoiceDate not emitted: widget_type_unproven (inputStyleClass) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          @for (item of paymentMethodsForPoOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
        <button type="button" (click)="settle()" [disabled]="submitting()">Settle</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
        <label>Gross Total</label>
        <span>{{ displayValues.total }}</span>
        <label>Tax</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="tax" type="text" formControlName="tax" />
        <!-- TODO(widget-attributes): attributes bound to tax not reproduced: autocomplete -->
        <label>Discount</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="discount" type="text" formControlName="discount" (keyup)="ajax_discount_keyup()" />
        <!-- TODO(widget-attributes): attributes bound to discount not reproduced: autocomplete -->
        <label>Net Total</label>
        <span>{{ displayValues.netTotal }}</span>
        <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
        <button type="button" (click)="addItemWithLastRate()" [disabled]="submitting()">Process</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
        <label>Select Item</label>
        <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
        <label>Qty</label>
        <label>Free</label>
        <label>Purchase Rate</label>
        <label>Sale Price</label>
        <label>Wholesale Price</label>
        <label>Qty Free</label>
        <label>DOE(dd mm yy)</label>
        <label>Batch No</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="tmpQty" type="text" formControlName="tmpQty" (keyup)="ajax_tmpQty_keyup()" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to tmpQty not reproduced: autocomplete, onfocus -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="freeQty" type="text" formControlName="freeQty" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to freeQty not reproduced: autocomplete, onfocus -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="purchaseRate" type="text" formControlName="purchaseRate" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to purchaseRate not reproduced: autocomplete -->
        <!-- TODO(widget): p:inputText bound to retailRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <!-- TODO(widget): p:inputText bound to wholesaleRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <!-- TODO(widget): p:calendar bound to doe not emitted: widget_type_unproven -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="stringValue" type="text" formControlName="stringValue" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to stringValue not reproduced: autocomplete -->
        <button type="button" (click)="addItem()" [disabled]="submitting()">Add Item*</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyPurchaseController.billItems not emitted: endpoint_not_available -->
        <!-- TODO(widget): p:dataTable bound to pharmacyItemExcelManager.itemNamesFailedToImport not emitted: repeat_source_unproven -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
      }
      <!-- TODO(p:ajax event= process=&#64;this) bound to pharmacyPurchaseController.bill.fromInstitution: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=dateSelect process=&#64;this) bound to pharmacyPurchaseController.bill.invoiceDate: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacyPurchaseController.calNetTotal()&#125; process=gro tx dis update=net) bound to tax: ajax_process_target_unresolved:gro -->
      <!-- TODO(p:commandButton event=action process=PnlAdd update=itemList PnlAdd tot focusItem :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125;) bound to pharmacyPurchaseController.addItemWithLastRate: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;total&#39; -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;pharmacyPurchaseController.calculateSaleRate()&#125; process=&#64;this acItem txtQty txtFreeQty update=tmpRetail tmpWholesale) bound to freeQty: ajax_process_target_unresolved:acItem -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;pharmacyPurchaseController.calculateSaleRate()&#125; process=&#64;this acItem txtQty txtFreeQty update=tmpRetail tmpWholesale) bound to purchaseRate: ajax_process_target_unresolved:acItem -->
      <!-- TODO(f:ajax event=keyup process=&#64;this) bound to offset:16158: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;pharmacyPurchaseController.setBatch()&#125; process=&#64;this tmp update=tmp) bound to pharmacyPurchaseController.currentBillItem.pharmaceuticalBillItem.doe: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=acItem txtQty txtFreeQty txtPrate tmpRetail tmpWholesale txtQtyFree calDoe tmp btnAdd update=itemList itemselectgrid tot focusItem :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125;) bound to pharmacyPurchaseController.addItem: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event=blur listener=#&#123;pharmacyPurchaseController.onEdit(ph)&#125; process=item qty freeQty purchase retail update=item qty freeQty purchase retail total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to tmpQty: ajax_process_target_unresolved:item -->
      <!-- TODO(f:ajax event=blur listener=#&#123;pharmacyPurchaseController.onEdit(ph)&#125; process=item qty freeQty purchase retail update=wholeSaleRate item qty freeQty purchase retail total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to freeQty: ajax_process_target_unresolved:item -->
      <!-- TODO(f:ajax event=blur listener=#&#123;pharmacyPurchaseController.onEditPurchaseRate(ph)&#125; process=&#64;this qty item qty freeQty purchase retail update=wholeSaleRate profMargin &#64;this retail total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to purchaseRate: ajax_process_target_unresolved:item -->
      <!-- TODO(f:ajax event=blur listener=#&#123;pharmacyPurchaseController.onEdit(ph)&#125; process=item qty freeQty purchase retail update=profMargin &#64;this total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to retailRate: ajax_process_target_unresolved:item -->
      <!-- TODO(f:ajax event=blur listener=#&#123;pharmacyPurchaseController.onEdit(ph)&#125; process=&#64;this update=total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to stringValue: ajax_listener_unresolved -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;pharmacyPurchaseController.setBatch(ph)&#125; process=&#64;this update=txtBatch) bound to doe: ajax_listener_unresolved -->
    </form>
  `,
})
export class PharmacyWholesalePharmacyPurchaseComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForPoOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; netTotal: number } = { total: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    referenceInstitution: [''],
    invoiceNumber: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    tax: [0],
    discount: [0],
    tmpQty: [0],
    freeQty: [0],
    purchaseRate: [0],
    stringValue: [''],
  });


  protected enumController: { paymentMethodsForPo: Record<string, string>[] } = { paymentMethodsForPo: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly pharmacyPurchaseControllerApi: PharmacyPurchaseControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy_wholesale/pharmacy_purchase.xhtml@10281)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy_wholesale/pharmacy_purchase.xhtml@10711)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy_wholesale/pharmacy_purchase.xhtml@25017)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-wholesale-pharmacy-purchase-xhtml');
    this.enumControllerApi.getPaymentMethodsForPo().subscribe({
      next: (value) => { this.enumController.paymentMethodsForPo = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPo', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPo().subscribe({
      next: (value) => { this.paymentMethodsForPoOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPo items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsForPoOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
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
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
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

  protected ajax_referenceInstitution_valueChange(): void {
    if (this.form.controls['referenceInstitution'].invalid) {
      this.form.controls['referenceInstitution'].markAsTouched();
      return;
    }
  }

  protected ajax_invoiceNumber_valueChange(): void {
    if (this.form.controls['invoiceNumber'].invalid) {
      this.form.controls['invoiceNumber'].markAsTouched();
      return;
    }
  }

  protected ajax_discount_keyup(): void {
    if (this.form.controls['discount'].invalid) {
      this.form.controls['discount'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for pharmacyPurchaseController.calNetTotal
  }

  protected ajax_tmpQty_keyup(): void {
    if (this.form.controls['tmpQty'].invalid) {
      this.form.controls['tmpQty'].markAsTouched();
      return;
    }
  }
}
