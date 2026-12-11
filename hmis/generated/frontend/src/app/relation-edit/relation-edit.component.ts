import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-relation-edit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:header -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args, &#39;RelationEditDialog&#39;); update=display,:RelationListForm:datalist) bound to relationController.update: ajax_update_target_unresolved::RelationListForm:datalist -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args, &#39;RelationEditDialog&#39;); update=display,:RelationListForm:datalist) bound to relationController.update: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=RelationEditDialog.hide()) bound to offset:1694: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=RelationEditDialog.hide()) bound to offset:1694: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class RelationEditComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
