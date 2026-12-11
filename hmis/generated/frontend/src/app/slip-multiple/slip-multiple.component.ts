import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-slip-multiple',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;cc.attrs.controller.calculatRemainForMultiplePaymentTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;balanceDisplay&#39;,view).clientId&#125;) bound to offset:1136: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this) bound to offset:2302: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=dateSelect process=&#64;this) bound to offset:3244: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:4053: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:4723: ajax_owner_not_emitted -->
    </form>
  `,
})
export class SlipMultipleComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
