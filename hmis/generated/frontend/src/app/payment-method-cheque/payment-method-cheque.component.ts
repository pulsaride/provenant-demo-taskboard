import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-payment-method-cheque',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(p:ajax event=keyup process=&#64;this) bound to offset:1083: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:1869: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:2444: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:3231: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:3833: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PaymentMethodChequeComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
