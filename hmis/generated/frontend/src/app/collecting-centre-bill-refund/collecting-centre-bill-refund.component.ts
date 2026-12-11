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
import { ConversationContext } from '../api/conversation';
import { BillSearchApi } from '../api/bill-search.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-collecting-centre-bill-refund',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="refundCollectingCenterBill()" data-legacy-body>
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
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comment" type="text" formControlName="comment" class="p-2 w-100" placeholder="Enter Comments to Refund Bill" />
        <button type="submit" [disabled]="submitting()">Refund Bill</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          <option [ngValue]="null">Select paymentMethod</option>
          @for (item of paymentMethodsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget): p:selectOneMenu bound to paymentMethod not emitted: widget_attributes_unsupported (disabled) -->
        <label>Collecting Centre Name:</label>
        <span>{{ displayValues.name }}</span>
        <label>Collecting Centre Code:</label>
        <span>{{ displayValues.code }}</span>
        <label>Route :</label>
        <span>{{ displayValues.name }}</span>
        <label>Bill No :</label>
        <span>{{ displayValues.deptId }}</span>
        <label>Total :</label>
        <span>{{ displayValues.total }}</span>
        <label>Discount :</label>
        <span>{{ displayValues.discount }}</span>
        <label>Net Total :</label>
        <span>{{ displayValues.netTotal }}</span>
        <label>Total Refund</label>
        <span>{{ displayValues.refundAmount }}</span>
      <!-- TODO(widget): p:dataTable bound to billSearch.billItems not emitted: table_attributes_unsupported (ajax, column:selectionBox, selection, selectionMode) -->
        <label class="m-2">Paper Type</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="opdBillPaperType" formControlName="opdBillPaperType">
          <option [ngValue]="null">Please Select Paper Type</option>
          @for (item of paperTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to opdBillPaperType not reproduced: class -->
      }
      <!-- TODO(p:ajax event=rowSelectCheckbox listener=#&#123;billSearch.calculateRefundTotal()&#125; process=colSelect dtF update=:#&#123;p:resolveFirstComponentWithId(&#39;txtTotal&#39;,view).clientId&#125;) bound to billSearch.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselectCheckbox listener=#&#123;billSearch.calculateRefundTotal()&#125; process=colSelect dtF update=:#&#123;p:resolveFirstComponentWithId(&#39;txtTotal&#39;,view).clientId&#125;) bound to billSearch.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=toggleSelect listener=#&#123;billSearch.calculateRefundTotal()&#125; process=colSelect dtF update=:#&#123;p:resolveFirstComponentWithId(&#39;txtTotal&#39;,view).clientId&#125;) bound to billSearch.billItems: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CollectingCentreBillRefundComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; code: string; deptId: string; total: number; discount: number; netTotal: number; refundAmount: number } = { name: '', code: '', deptId: '', total: 0, discount: 0, netTotal: 0, refundAmount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    opdBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected billSearch: { comment: string | null; paymentMethod: PaymentMethod | null; refundAmount: number | null } = { comment: null, paymentMethod: null, refundAmount: null };

  protected enumController: { collectingCentrePaymentMethods: PaymentMethod[] } = { collectingCentrePaymentMethods: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly billSearchApi: BillSearchApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/collecting_centre/bill_refund.xhtml@10853)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-bill-refund-xhtml');
    this.billSearchApi.getComment().subscribe({
      next: (value) => { this.billSearch.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('billSearch.comment', error); },
    });
    this.billSearchApi.getPaymentMethod().subscribe({
      next: (value) => { this.billSearch.paymentMethod = value;  },
      error: (error: unknown) => { console.error('billSearch.paymentMethod', error); },
    });
    this.enumControllerApi.getCollectingCentrePaymentMethods().subscribe({
      next: (value) => { this.enumController.collectingCentrePaymentMethods = value;  },
      error: (error: unknown) => { console.error('enumController.collectingCentrePaymentMethods', error); },
    });
    this.billSearchApi.getRefundAmount().subscribe({
      next: (value) => { this.billSearch.refundAmount = value;  },
      error: (error: unknown) => { console.error('billSearch.refundAmount', error); },
    });
    this.enumControllerApi.getPaymentMethods$2().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~2 items', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  protected refundCollectingCenterBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: billSearch.refundCollectingCenterBill
    // business logic not yet extracted for refundCollectingCenterBill — see eir::uir's module docs
    console.warn("refundCollectingCenterBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/collecting_centre/bill_refund.xhtml)
    this.submitting.set(false);
  }
}
