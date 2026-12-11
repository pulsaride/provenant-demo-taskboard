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
  selector: 'app-pharmacy-wholesale-pharmacy-purchase-openning-stock',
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
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          @for (item of paymentMethodsForPoOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <label>Supplier</label>
        <!-- TODO(widget): p:autoComplete bound to fromInstitution not emitted: entity_converter_not_proven:converter_attribute (converter) -->
        <label>Purchasing Institution</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="referenceInstitution" type="text" formControlName="referenceInstitution" />
        <button type="button" (click)="settle()" [disabled]="submitting()">Settle</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
        <label>Select Item</label>
        <label>Qty</label>
        <label>Sale Rate</label>
        <label>Purchase Rate</label>
        <label>Wholesale Rate</label>
        <label>DOE(dd mm yy)</label>
        <label>Batch No</label>
        <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="tmpQty" type="text" formControlName="tmpQty" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to tmpQty not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="retailRate" type="text" formControlName="retailRate" (keyup)="ajax_retailRate_keyup()" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to retailRate not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="purchaseRate" type="text" formControlName="purchaseRate" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to purchaseRate not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="wholesaleRate" type="text" formControlName="wholesaleRate" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to wholesaleRate not reproduced: autocomplete -->
        <!-- TODO(widget): p:calendar bound to doe not emitted: widget_type_unproven -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="stringValue" type="text" formControlName="stringValue" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to stringValue not reproduced: autocomplete -->
        <button type="button" (click)="addItem()" [disabled]="submitting()">Add Item</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyPurchaseController.billItems not emitted: endpoint_not_available -->
        <label>Invoice No : </label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="invoiceNumber" type="text" formControlName="invoiceNumber" />
        <!-- TODO(widget-attributes): attributes bound to invoiceNumber not reproduced: autocomplete -->
        <label>Invoice Date</label>
        <!-- TODO(widget): p:calendar bound to invoiceDate not emitted: widget_type_unproven -->
        <label>Gross Total</label>
        <span>{{ displayValues.total }}</span>
        <label>Tax</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="tax" type="text" formControlName="tax" />
        <!-- TODO(widget-attributes): attributes bound to tax not reproduced: autocomplete -->
        <label>Discount</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="discount" type="text" formControlName="discount" />
        <!-- TODO(widget-attributes): attributes bound to discount not reproduced: autocomplete -->
        <label>Net Total</label>
        <span>{{ displayValues.netTotal }}</span>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
      }
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;pharmacyPurchaseController.setBatch()&#125; process=&#64;this update=tmp) bound to pharmacyPurchaseController.currentBillItem.pharmaceuticalBillItem.doe: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=itemselectgrid update=itemList itemselectgrid tot focusItem :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125;) bound to pharmacyPurchaseController.addItem: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;total&#39; -->
      <!-- TODO(p:ajax event=keyup process=gro tx dis update=net) bound to tax: ajax_process_target_unresolved:gro -->
      <!-- TODO(p:ajax event=keyup process=gro tx dis update=net) bound to discount: ajax_process_target_unresolved:gro -->
    </form>
  `,
})
export class PharmacyWholesalePharmacyPurchaseOpenningStockComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForPoOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; netTotal: number } = { total: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    referenceInstitution: [''],
    tmpQty: [0],
    retailRate: [0],
    purchaseRate: [0],
    wholesaleRate: [0],
    stringValue: [''],
    invoiceNumber: [''],
    tax: [0],
    discount: [0],
  });


  protected enumController: { paymentMethodsForPo: Record<string, string>[] } = { paymentMethodsForPo: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly pharmacyPurchaseControllerApi: PharmacyPurchaseControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy_wholesale/pharmacy_purchase_openning_stock.xhtml@2463)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy_wholesale/pharmacy_purchase_openning_stock.xhtml@12977)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-wholesale-pharmacy-purchase-openning-stock-xhtml');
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

  protected ajax_retailRate_keyup(): void {
    if (this.form.controls['retailRate'].invalid) {
      this.form.controls['retailRate'].markAsTouched();
      return;
    }
    this.pharmacyPurchaseControllerApi.calculatePurchaseRateAndWholesaleRateFromRetailRate().subscribe({
      next: () => {
        this.reload_txtPrate();
        this.reload_txtWholesale();
      },
      error: (error: unknown) => {
        console.error('calculatePurchaseRateAndWholesaleRateFromRetailRate', error);
      },
    });
  }

  private reload_txtPrate(): void {
  }

  private reload_txtWholesale(): void {
  }
}
