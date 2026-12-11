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
import { GoodsReturnControllerApi } from '../api/goods-return-controller.api';
import { GoodsReturnControllerBillView } from '../api/models';

@Component({
  selector: 'app-pharmacy-return-good',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="settle()" data-legacy-body>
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
      <!-- TODO(widget): p:dataTable bound to goodsReturnController.billItems not emitted: table_attributes_unsupported (ajax, editable) -->
        <label class="w-100">Supplier : </label>
        <!-- TODO(widget): p:autoComplete bound to toInstitution not emitted: entity_converter_not_proven:converter_attribute (converter) -->
        <label>Comments</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comments" formControlName="comments" class="w-100" placeholder="Enter Comments to Return Bill"></textarea>
        <label class="w-100">Recievable Amount</label>
        <span>{{ displayValues.total }}</span>
        <label class=" my-2">Original Payment Method :</label>
        <span>{{ displayValues.paymentMethod }}</span>
        <label>Rerutn Payment Method : </label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          @for (item of paymentMethodsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="creditCardRefNo" type="text" formControlName="creditCardRefNo" />
        <!-- TODO(widget-attributes): attributes bound to creditCardRefNo not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="chequeRefNo" type="text" formControlName="chequeRefNo" />
        <!-- TODO(widget-attributes): attributes bound to chequeRefNo not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="bank" formControlName="bank">
          <option [ngValue]="null">Select Bank</option>
          @for (item of banksOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="paymentMemo" type="text" formControlName="paymentMemo" />
        <!-- TODO(widget-attributes): attributes bound to paymentMemo not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="bank" formControlName="bank">
          <option [ngValue]="null">Select Bank</option>
          @for (item of banksOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <button type="submit" [disabled]="submitting()">Return</button>
      }
      <button type="button" routerLink="/pharmacy-grn-list-for-return">pharmacy-grn-list-for-return</button>
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;goodsReturnController.onEdit(ph)&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to goodsReturnController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;goodsReturnController.onEdit(ph)&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to goodsReturnController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=cmbPs update=paymentDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class PharmacyReturnGoodComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly banksOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; paymentMethod: unknown } = { total: 0, paymentMethod: null };
  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    creditCardRefNo: [''],
    chequeRefNo: [''],
    bank: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMemo: [''],
  });


  protected goodsReturnController: { bill: GoodsReturnControllerBillView | null } = { bill: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly goodsReturnControllerApi: GoodsReturnControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_return_good.xhtml@13547)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-return-good-xhtml');
    this.goodsReturnControllerApi.getBill().subscribe({
      next: (value) => { this.goodsReturnController.bill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('goodsReturnController.bill', error); },
    });
    this.enumControllerApi.getPaymentMethods$2().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~2 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsOptions(), (item) => item.value);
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
    // TODO(call): form_body_not_proven:iteration_variable_written: goodsReturnController.settle
    // business logic not yet extracted for settle — see eir::uir's module docs
    console.warn("settle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
