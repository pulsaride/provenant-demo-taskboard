import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-speciality-create',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:header -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args,&#39;SpecialityCreateDialog&#39;); update=display,:SpecialityListForm:datalist,:growl) bound to specialityController.create: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args,&#39;SpecialityCreateDialog&#39;); update=display,:SpecialityListForm:datalist,:growl) bound to specialityController.create: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=SpecialityCreateDialog.hide()) bound to offset:7083: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=SpecialityCreateDialog.hide()) bound to offset:7083: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class SpecialityCreateComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
