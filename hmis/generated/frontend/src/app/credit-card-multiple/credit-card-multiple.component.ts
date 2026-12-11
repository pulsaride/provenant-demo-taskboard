import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-credit-card-multiple',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;cc.attrs.controller.calculatRemainForMultiplePaymentTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;balanceDisplay&#39;,view).clientId&#125;) bound to offset:1172: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur process=&#64;this) bound to offset:2345: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this) bound to offset:3049: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;cc.attrs.controller.calculatRemainForMultiplePaymentTotal()&#125; process=&#64;this) bound to offset:3974: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CreditCardMultipleComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
