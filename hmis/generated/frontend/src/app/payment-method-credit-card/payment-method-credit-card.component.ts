import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-payment-method-credit-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:840: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:1355: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:1772: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PaymentMethodCreditCardComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
