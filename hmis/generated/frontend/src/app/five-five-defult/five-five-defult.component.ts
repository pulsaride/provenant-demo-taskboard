import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-five-five-defult',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Name : </label>
      <label>Sex : </label>
      <label>Age : </label>
      <label>Test : </label>
      <label>Bill Id : </label>
      <label>Bill At : </label>
      <label>Sample At : </label>
      <label>Col. At : </label>
      <label>Sample Id : </label>
      <label>Macroscopy</label>
      <label>................................................................................................</label>
      <label>Microscopy</label>
      <label>........................................................................</label>
      <label>Colony Count</label>
      <label>........................................................................</label>
      <label>Comments</label>
      <label>........................................................................</label>
      <!-- TODO(widget): p:dataGrid bound to antibioticController.items not emitted: data_component_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.patientInvestigation.investigation.reportItems not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class FiveFiveDefultComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
