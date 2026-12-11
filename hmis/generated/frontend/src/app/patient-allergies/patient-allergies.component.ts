import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-patient-allergies',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cc.attrs.allergies not emitted: repeat_source_unproven -->
      <!-- TODO(p:commandButton class=ml-5 event=action onclick=if (!confirm(&#39;Are you sure you want to delete this allergy?&#39;))                                 return false; process=&#64;this update=tblAllergies) bound to patientEncounterController.removeClinicalFindingValueForComposite: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class PatientAllergiesComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
