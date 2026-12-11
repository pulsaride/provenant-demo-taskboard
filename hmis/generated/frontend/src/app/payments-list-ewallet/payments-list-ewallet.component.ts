import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-payments-list-ewallet',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): table_source_not_modelled -->
      <!-- TODO(p:ajax event= process=checkCardSelected update=&#64;all) bound to offset:2149: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=checkProofMissing update=&#64;all) bound to offset:2454: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PaymentsListEwalletComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
