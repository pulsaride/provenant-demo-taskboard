import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-online-settlement-multiple',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;cc.attrs.controller.calculatRemainForMultiplePaymentTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;balanceDisplay&#39;,view).clientId&#125;) bound to offset:1171: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:2288: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:3057: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:3754: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:4397: ajax_owner_not_emitted -->
    </form>
  `,
})
export class OnlineSettlementMultipleComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
