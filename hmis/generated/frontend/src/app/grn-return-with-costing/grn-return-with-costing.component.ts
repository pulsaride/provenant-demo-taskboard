import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { EnumControllerApi } from '../api/enum-controller.api';
import { GrnReturnWithCostingControllerApi } from '../api/grn-return-with-costing-controller.api';
import { GrnReturnWithCostingControllerReturnBillView } from '../api/models';

@Component({
  selector: 'app-grn-return-with-costing',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="settleGrnReturn()" data-legacy-body>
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
      <!-- TODO(widget): p:dataTable bound to grnReturnWithCostingController.billItems not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
        <button type="submit" [disabled]="submitting()">Return</button>
        <label>Supplier : </label>
        <span>{{ displayValues.name }}</span>
        <label>Receivable Amount : </label>
        <span>{{ displayValues.netTotal }}</span>
        <label>Payment Received as : </label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod" (change)="ajax_paymentMethod_change()">
          @for (item of paymentMethodsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comments" formControlName="comments" class="w-100"></textarea>
        <!-- TODO(widget-attributes): attributes bound to comments not reproduced: validation_message:requiredMessage -->
        <!-- TODO(widget): f:setPropertyActionListener bound to bill not emitted: widget_not_proven -->
        <label>GRN Bill No :</label>
        <span>{{ displayValues.deptId }}</span>
        <label>GRN Net Total :</label>
        <span>{{ displayValues.netTotal }}</span>
        <label>GRN Date :</label>
        <span>{{ displayValues.invoiceDate }}</span>
        <label>Invoice No :</label>
        <span>{{ displayValues.deptId }}</span>
        <label>Invoice Date :</label>
        <span>{{ displayValues.invoiceDate }}</span>
      }
      <button type="button" routerLink="/pharmacy-reprint-purchase">pharmacy-reprint-purchase</button>
      <!-- TODO(p:ajax event=blur listener=#&#123;grnReturnWithCostingController.onReturnRateChange(ph)&#125; process=&#64;this update=&#64;this txtLineReturnValue &#64;form) bound to ph.billItemFinanceDetails.lineGrossRate: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;grnReturnWithCostingController.onReturningTotalQtyChange(ph)&#125; process=&#64;this update=txtLineReturnValue &#64;form) bound to ph.billItemFinanceDetails.quantity: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;grnReturnWithCostingController.onReturningQtyChange(ph)&#125; process=&#64;this update=txtLineReturnValue &#64;form) bound to ph.billItemFinanceDetails.quantity: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;grnReturnWithCostingController.onReturningFreeQtyChange(ph)&#125; process=&#64;this update=txtLineReturnValue &#64;form) bound to ph.billItemFinanceDetails.freeQuantity: ajax_owner_not_emitted -->
    </form>
  `,
})
export class GrnReturnWithCostingComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; netTotal: number; deptId: string; invoiceDate: string } = { name: '', netTotal: 0, deptId: '', invoiceDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: ['', [Validators.required]],
  });


  protected grnReturnWithCostingController: { returnBill: GrnReturnWithCostingControllerReturnBillView | null } = { returnBill: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly grnReturnWithCostingControllerApi: GrnReturnWithCostingControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/grn_return_with_costing.xhtml@17699)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-grn-return-with-costing-xhtml');
    this.grnReturnWithCostingControllerApi.getReturnBill().subscribe({
      next: (value) => { this.grnReturnWithCostingController.returnBill = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('grnReturnWithCostingController.returnBill', error); },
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

  protected settleGrnReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: grnReturnWithCostingController.settleGrnReturn
    // business logic not yet extracted for settleGrnReturn — see eir::uir's module docs
    console.warn("settleGrnReturn: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_paymentMethod_change(): void {
    if (this.form.controls['paymentMethod'].invalid) {
      this.form.controls['paymentMethod'].markAsTouched();
      return;
    }
  }
}
