import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-consultant-create',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:header -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args,&#39;ConsultantCreateDialog&#39;); update=display,:ConsultantListForm:datalist,:growl) bound to consultantController.create: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args,&#39;ConsultantCreateDialog&#39;); update=display,:ConsultantListForm:datalist,:growl) bound to consultantController.create: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=ConsultantCreateDialog.hide()) bound to offset:16141: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=ConsultantCreateDialog.hide()) bound to offset:16141: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class ConsultantCreateComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
