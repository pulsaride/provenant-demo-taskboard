import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-staff-welfare-multiple',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;cc.attrs.controller.calculatRemainForMultiplePaymentTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;balanceDisplay&#39;,view).clientId&#125; welfareDetails) bound to offset:1327: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=welfareDetails :#&#123;p:resolveFirstComponentWithId(&#39;balanceDisplay&#39;,view).clientId&#125;) bound to staffController.completeStaff: ajax_owner_not_emitted -->
    </form>
  `,
})
export class StaffWelfareMultipleComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
