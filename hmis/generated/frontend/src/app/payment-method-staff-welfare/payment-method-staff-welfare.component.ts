import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-payment-method-staff-welfare',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(p:ajax event= process=&#64;this update=welfareDetails) bound to offset:1102: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=welfareDetails) bound to staffController.completeStaff: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PaymentMethodStaffWelfareComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
