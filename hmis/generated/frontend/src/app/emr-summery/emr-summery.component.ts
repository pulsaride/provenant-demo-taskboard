import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-emr-summery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <label>First Registered</label>
      <span>{{ displayValues.createdAt }}</span>
      <label>Last Visit</label>
      <label>Allergies</label>
      <!-- TODO(widget): ui:repeat bound to patientEncounterController.patientAllergies not emitted: endpoint_not_available -->
      <label>Disease Conditions</label>
      <!-- TODO(widget): ui:repeat bound to patientEncounterController.patientDiagnoses not emitted: endpoint_not_available -->
      <label>Medicines</label>
      <!-- TODO(widget): ui:repeat bound to patientEncounterController.patientMedicines not emitted: endpoint_not_available -->
    </form>
  `,
})
export class EmrSummeryComponent {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { createdAt: string } = { createdAt: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
