import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-patient-portal-channelling-payment-status',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <h1><!-- TODO(ui_text): text_expression_not_carried --></h1>
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <h1><!-- TODO(ui_text): text_expression_not_carried --></h1>
    </form>
  `,
})
export class PatientPortalChannellingPaymentStatusComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
