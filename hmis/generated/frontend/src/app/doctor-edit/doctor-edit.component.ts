import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-doctor-edit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:header -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args, &#39;DoctorEditDialog&#39;); update=display,:DoctorListForm:datalist,:growl) bound to doctorController.update: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args, &#39;DoctorEditDialog&#39;); update=display,:DoctorListForm:datalist,:growl) bound to doctorController.update: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=DoctorEditDialog.hide()) bound to offset:16771: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=DoctorEditDialog.hide()) bound to offset:16771: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class DoctorEditComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
