import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-payments-list-staff-welfare',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): table_source_not_modelled -->
      <!-- TODO(p:ajax event= process=checkSwSelected update=&#64;all) bound to offset:768: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=checkSwProofMissing update=&#64;all) bound to offset:1079: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PaymentsListStaffWelfareComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
