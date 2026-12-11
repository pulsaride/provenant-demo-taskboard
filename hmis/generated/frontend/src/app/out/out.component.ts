import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-out',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(p:ajax event= process=acIns update=cmbDept) bound to institutionController.completeCompany: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=acIns update=cmbFDept) bound to institutionController.completeCompany: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=acIns update=cmbTDept) bound to institutionController.completeCompany: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=acIns update=cmbDept) bound to institutionController.completeCollectingCenter: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=acIns update=cmbDept) bound to institutionController.completeCreditCompany: ajax_owner_not_emitted -->
    </form>
  `,
})
export class OutComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
