import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { EnumControllerApi } from '../api/enum-controller.api';
import { GrnControllerApi } from '../api/grn-controller.api';

@Component({
  selector: 'app-pharmacy-grn-wh',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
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
      <!-- TODO(widget): p:dataTable bound to grnController.billItems not emitted: table_attributes_unsupported (ajax, column:selectionMode, editable, selection) -->
        <label>Invoice No : </label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="invoiceNumber" type="text" formControlName="invoiceNumber" />
        <!-- TODO(widget-attributes): attributes bound to invoiceNumber not reproduced: autocomplete -->
        <label>Invoice Date</label>
        <!-- TODO(widget): p:calendar bound to invoiceDate not emitted: widget_type_unproven -->
        <label>Gross Total</label>
        <label>Discount</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="discount" type="text" formControlName="discount" (keyup)="ajax_discount_keyup()" />
        <!-- TODO(widget-attributes): attributes bound to discount not reproduced: autocomplete -->
        <label>Net Total</label>
        <span>{{ displayValues.netTotal }}</span>
        <label>Invoice Total</label>
        <!-- TODO(widget): p:inputText bound to insTotal not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <label>Difference</label>
        <!-- TODO(widget): p:inputText bound to difference not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="viewPoList()" [disabled]="submitting()">Back to PO List</button>
      }
      <button type="button" routerLink="/pharmacy-purchase-order-list-for-recieve-dto">pharmacy-purchase-order-list-for-recieve-dto</button>
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;grnController.onEdit&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to grnController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;grnController.onEdit&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to grnController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger mx-1 event=action process=:#&#123;p:resolveFirstComponentWithId(&#39;itemList&#39;,view).clientId&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;itemList&#39;,view).clientId&#125; ) bound to grnController.duplicateItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;grnController.calDifference()&#125; process=&#64;this update=diff) bound to grnController.insTotal: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyGrnWhComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForPoOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { netTotal: number } = { netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    referenceInstitution: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    invoiceNumber: [''],
    discount: [0],
  });


  protected enumController: { paymentMethodsForPo: Record<string, string>[] } = { paymentMethodsForPo: [] };

  protected grnController: { insTotal: number | null; difference: number | null } = { insTotal: null, difference: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly grnControllerApi: GrnControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_grn_wh.xhtml@15576)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-grn-wh-xhtml');
    this.enumControllerApi.getPaymentMethodsForPo().subscribe({
      next: (value) => { this.enumController.paymentMethodsForPo = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPo', error); },
    });
    this.grnControllerApi.getInsTotal().subscribe({
      next: (value) => { this.grnController.insTotal = value; /* TODO(read): scalar_control_not_proven: grnController.insTotal */ },
      error: (error: unknown) => { console.error('grnController.insTotal', error); },
    });
    this.grnControllerApi.getDifference().subscribe({
      next: (value) => { this.grnController.difference = value;  },
      error: (error: unknown) => { console.error('grnController.difference', error); },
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
    // TODO(call): form_body_not_proven:iteration_variable_written: grnController.settle
    // business logic not yet extracted for settle — see eir::uir's module docs
    console.warn("settle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected viewPoList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.grnControllerApi.viewPoList().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('viewPoList', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_discount_keyup(): void {
    if (this.form.controls['discount'].invalid) {
      this.form.controls['discount'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_needs_form_body for grnController.netDiscount
  }
}
