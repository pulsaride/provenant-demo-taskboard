import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-staff-credit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:718: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this) bound to staffController.completeStaff: ajax_owner_not_emitted -->
    </form>
  `,
})
export class StaffCreditComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
