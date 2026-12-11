import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';

@Component({
  selector: 'app-pharmacy-tokens-called-sale-for-cashier',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.department not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): static_attribute_not_carried:style -->
      <!-- TODO(widget): ui:repeat bound to tokenController.currentTokensSaleForCashier not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to tokenController.inprogressTokensSaleForCashier not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
    </form>
  `,
})
export class PharmacyTokensCalledSaleForCashierComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
  ) {}
}
