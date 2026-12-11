import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-credit-compnay-bill-opd-all-by-voucher',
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
      <button type="button" (click)="settleBillViaVoucher()" [disabled]="submitting()">Settle</button>
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <label>Select Payment</label>
      <!-- TODO(widget): p:autoComplete bound to selectedBill not emitted: widget_type_mismatch -->
      <label>Voucher Total</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>Bill Total</label>
      <span>{{ displayValues.total }}</span>
      <label>Remaning Bill Balance</label>
      <span>{{ displayValues.balance }}</span>
      <label>Description</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100"></textarea>
      <button type="button" (click)="removeAll()" [disabled]="submitting()">Remove Selected</button>
      <span>{{ displayValues.name }}</span>
      <!-- TODO(widget): p:dataTable bound to cashRecieveBillController.billItems not emitted: table_attributes_unsupported (ajax, column:headerText, column:selectionBox, selection, selectionMode) -->
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;cashRecieveBillController.selectVoucherListener()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;items&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;ins&#39;,view).clientId&#125; tot tot1 tot2) bound to cashRecieveBillController.selectedBill: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;cashRecieveBillController.calTotalForVoucher&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tot1&#39;,view).clientId&#125;) bound to cashRecieveBillController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelectCheckbox listener=#&#123;cashRecieveBillController.calTotalForVoucher&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tot1&#39;,view).clientId&#125;) bound to cashRecieveBillController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselectCheckbox listener=#&#123;cashRecieveBillController.calTotalForVoucher&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tot1&#39;,view).clientId&#125;) bound to cashRecieveBillController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=toggleSelect listener=#&#123;cashRecieveBillController.calTotalForVoucher&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tot1&#39;,view).clientId&#125;) bound to cashRecieveBillController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;cashRecieveBillController.changeNetValueListenerForVoucher(b)&#125; process=&#64;this update=&#64;all) bound to b.netValue: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CreditCompnayBillOpdAllByVoucherComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { netTotal: number; total: number; balance: number; name: string } = { netTotal: 0, total: 0, balance: 0, name: '' };
  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
  });


  constructor(private readonly fb: FormBuilder) {}

  protected settleBillViaVoucher(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: cashRecieveBillController.settleBillViaVoucher
    // business logic not yet extracted for settleBillViaVoucher — see eir::uir's module docs
    console.warn("settleBillViaVoucher: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareNewBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: cashRecieveBillController.prepareNewBill
    // business logic not yet extracted for prepareNewBill — see eir::uir's module docs
    console.warn("prepareNewBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/credit/credit_compnay_bill_opd_all_by_voucher.xhtml)
    this.submitting.set(false);
  }

  protected removeAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: cashRecieveBillController.removeAll
    // business logic not yet extracted for removeAll — see eir::uir's module docs
    console.warn("removeAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
