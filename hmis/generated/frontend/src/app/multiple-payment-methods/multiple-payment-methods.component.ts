import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-multiple-payment-methods',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cc.attrs.controller.paymentMethodData.paymentMethodMultiple.multiplePaymentMethodComponentDetails not emitted: repeat_source_unproven -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=tblMultiplePayments balanceDisplay) bound to offset:3053: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=tblMultiplePayments balanceDisplay) bound to offset:3643: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;cc.attrs.controller.recieveRemainAmountAutomatically()&#125; process=pay update=multiplePaymentDetails tblMultiplePayments :#&#123;p:resolveFirstComponentWithId(&#39;balanceDisplay&#39;,view).clientId&#125;) bound to offset:4759: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=tblMultiplePayments :#&#123;p:resolveFirstComponentWithId(&#39;balanceDisplay&#39;,view).clientId&#125;) bound to offset:5916: ajax_owner_not_emitted -->
    </form>
  `,
})
export class MultiplePaymentMethodsComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome (none) unresolved: action_method_unresolved; action method cc.attrs.controller.paymentMethodData.paymentMethodMultiple.removePaymentDetail(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/paymentMethod/multiple_payment_methods.xhtml)
}
