import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-patient-conditions',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cc.attrs.conditions not emitted: repeat_source_unproven -->
      <!-- TODO(p:commandButton event=action onclick=if (!confirm(&#39;Are you sure you want to delete this diagnosis?&#39;)) return false; process=&#64;this update=tblDxx) bound to patientEncounterController.removeClinicalFindingValueForComposite: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PatientConditionsComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
