import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-relation-create',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:header -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args,&#39;RelationCreateDialog&#39;); update=display,:RelationListForm:datalist) bound to relationController.create: ajax_update_target_unresolved::RelationListForm:datalist -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args,&#39;RelationCreateDialog&#39;); update=display,:RelationListForm:datalist) bound to relationController.create: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=RelationCreateDialog.hide()) bound to offset:1627: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=RelationCreateDialog.hide()) bound to offset:1627: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class RelationCreateComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
