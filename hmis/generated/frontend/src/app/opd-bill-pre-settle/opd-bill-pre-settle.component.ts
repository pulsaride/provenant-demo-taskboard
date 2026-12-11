import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { ConfigOptionControllerApi } from '../api/config-option-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { OpdPreSettleControllerApi } from '../api/opd-pre-settle-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { OpdPreSettleControllerCalculateDiscountRequest, OpdPreSettleControllerPreBillView } from '../api/models';

@Component({
  selector: 'app-opd-bill-pre-settle',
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
        <button type="button" (click)="createOpdPreTable()" [disabled]="submitting()">Back To Search</button>
        <button type="button" (click)="settleOpdBatchBill()" [disabled]="submitting()">Accept Payment &amp; Settle</button>
        <label class="mt-2">Payment Method</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          @for (item of paymentMethodsForOpdBillingOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
        <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
        <label class="mt-2">Discount Schema </label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentScheme" formControlName="paymentScheme" (change)="ajax_paymentScheme_change()">
          <option [ngValue]="null">Select Discount Scheme</option>
          @for (item of paymentSchemesForOPDOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <span>{{ displayValues.total }}</span>
        <span>{{ displayValues.discount }}</span>
        <span>{{ displayValues.netTotal }}</span>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="cashPaid" type="text" formControlName="cashPaid" class="h5" />
        <!-- TODO(widget-attributes): attributes bound to cashPaid not reproduced: autocomplete, onfocus -->
      <!-- TODO(widget): ui:repeat bound to opdPreSettleController.billsOfBatchBillPre not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="searchOpdBatchBillsToSettleAtCashier()" [disabled]="submitting()">Search Unsettled Bills</button>
        <button type="button" (click)="searchOpdBatchBillsSettledOrNotSettled()" [disabled]="submitting()">Search All Bills</button>
        <button type="button" (click)="searchOpdBatchBillsSettledAtCashier()" [disabled]="submitting()">Search Settled Bills</button>
        <label class="fs-5 m-2">Paper Type</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="opdBillPaperType" formControlName="opdBillPaperType">
          <option [ngValue]="null">Please Select Paper Type</option>
          @for (item of paperTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to opdBillPaperType not reproduced: class -->
      <!-- TODO(widget): ui:repeat bound to opdPreSettleController.billsOfBatchBilledBill not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to opdPreSettleController.billsOfBatchBilledBill not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to opdPreSettleController.billsOfBatchBilledBill not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to opdPreSettleController.billsOfBatchBilledBill not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to opdPreSettleController.billsOfBatchBilledBill not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to opdPreSettleController.billsOfBatchBilledBill not emitted: endpoint_not_available -->
      }
      <!-- TODO(p:ajax event=change listener=#&#123;opdPreSettleController.listnerForPaymentMethodChange()&#125; process=&#64;this cmbPs update=:#&#123;p:resolveFirstComponentWithId(&#39;payDetails&#39;,view).clientId&#125; pBillDetails) bound to paymentMethod: ajax_process_search_expression:&#64;this cmbPs -->
      <!-- TODO(p:ajax event=keyup process=total dis netTotal paid update=balance netTotal) bound to cashPaid: ajax_process_target_unresolved:total -->
    </form>
  `,
})
export class OpdBillPreSettleComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForOpdBillingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentSchemesForOPDOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; discount: number; netTotal: number } = { total: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    cashPaid: [0],
    opdBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected opdPreSettleController: { preBill: OpdPreSettleControllerPreBillView | null; cashPaid: number | null } = { preBill: null, cashPaid: null };

  protected paymentSchemeController: { paymentSchemesForOPD: Record<string, string>[] } = { paymentSchemesForOPD: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly configOptionControllerApi: ConfigOptionControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly opdPreSettleControllerApi: OpdPreSettleControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "/opd/opd_search_pre_bill" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/opd/opd_bill_pre_settle.xhtml@1058)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-opd-bill-pre-settle-xhtml');
    this.opdPreSettleControllerApi.getPreBill().subscribe({
      next: (value) => { this.opdPreSettleController.preBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdPreSettleController.preBill', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForOPD().subscribe({
      next: (value) => { this.paymentSchemeController.paymentSchemesForOPD = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForOPD', error); },
    });
    this.opdPreSettleControllerApi.getCashPaid().subscribe({
      next: (value) => { this.opdPreSettleController.cashPaid = value; /* TODO(read): scalar_control_not_proven: opdPreSettleController.cashPaid */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdPreSettleController.cashPaid', error); },
    });
    this.configOptionControllerApi.getPaymentMethodsForOpdBilling$2().subscribe({
      next: (value) => { this.paymentMethodsForOpdBillingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('configOptionController.paymentMethodsForOpdBilling~2 items', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForOPD().subscribe({
      next: (value) => { this.paymentSchemesForOPDOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForOPD items', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsForOpdBillingOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected createOpdPreTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.createOpdPreTable().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createOpdPreTable', error);
        this.submitting.set(false);
      },
    });
  }

  protected settleOpdBatchBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: opdPreSettleController.settleOpdBatchBill
    // business logic not yet extracted for settleOpdBatchBill — see eir::uir's module docs
    console.warn("settleOpdBatchBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchOpdBatchBillsToSettleAtCashier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.searchOpdBatchBillsToSettleAtCashier().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-search-pre-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('searchOpdBatchBillsToSettleAtCashier', error);
        this.submitting.set(false);
      },
    });
  }

  protected searchOpdBatchBillsSettledOrNotSettled(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.searchOpdBatchBillsSettledOrNotSettled().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-search-pre-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('searchOpdBatchBillsSettledOrNotSettled', error);
        this.submitting.set(false);
      },
    });
  }

  protected searchOpdBatchBillsSettledAtCashier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.searchOpdBatchBillsSettledAtCashier().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-search-pre-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('searchOpdBatchBillsSettledAtCashier', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_paymentScheme_change(): void {
    if (this.form.controls['paymentScheme'].invalid) {
      this.form.controls['paymentScheme'].markAsTouched();
      return;
    }
    const body = { paymentScheme: this.form.getRawValue().paymentScheme } as unknown as OpdPreSettleControllerCalculateDiscountRequest;
    this.opdPreSettleControllerApi.calculateDiscount(body).subscribe({
      next: () => {
        this.reload_pBillDetails();
      },
      error: (error: unknown) => {
        console.error('calculateDiscount', error);
      },
    });
  }

  private reload_pBillDetails(): void {
    this.opdPreSettleControllerApi.getCashPaid().subscribe({
      next: (value) => { this.opdPreSettleController.cashPaid = value; /* TODO(read): scalar_control_not_proven: opdPreSettleController.cashPaid */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdPreSettleController.cashPaid', error); },
    });
    this.opdPreSettleControllerApi.getPreBill().subscribe({
      next: (value) => { this.opdPreSettleController.preBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opdPreSettleController.preBill', error); },
    });
  }
}
