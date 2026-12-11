import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-doctor-create',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:header -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args,&#39;DoctorCreateDialog&#39;); update=display,:DoctorListForm:datalist,:growl) bound to doctorController.create: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args,&#39;DoctorCreateDialog&#39;); update=display,:DoctorListForm:datalist,:growl) bound to doctorController.create: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=DoctorCreateDialog.hide()) bound to offset:15665: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=DoctorCreateDialog.hide()) bound to offset:15665: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class DoctorCreateComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
