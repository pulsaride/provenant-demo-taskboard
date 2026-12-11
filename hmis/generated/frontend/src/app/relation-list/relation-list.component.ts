import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-relation-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): template_not_carried:template_not_captured -->
      <!-- TODO(ui_text): define_without_template -->
      <!-- TODO(widget): p:dataTable bound to relationController.items not emitted: table_attributes_unsupported (ajax, column:headerText, selection, selectionMode) -->
      <!-- TODO(p:ajax event=rowSelect update=createButton viewButton editButton deleteButton) bound to relationController.items: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect update=createButton viewButton editButton deleteButton) bound to relationController.items: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;RelationCreateDialog&#39;).show() update=:RelationCreateForm) bound to relationController.prepareCreate: ajax_update_target_unresolved::RelationCreateForm -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;RelationCreateDialog&#39;).show() update=:RelationCreateForm) bound to relationController.prepareCreate: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;RelationViewDialog&#39;).show() update=:RelationViewForm) bound to offset:2486: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;RelationViewDialog&#39;).show() update=:RelationViewForm) bound to offset:2486: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;RelationEditDialog&#39;).show() update=:RelationEditForm) bound to offset:2716: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;RelationEditDialog&#39;).show() update=:RelationEditForm) bound to offset:2716: ajax_script_not_carried:oncomplete -->
    </form>
  `,
})
export class RelationListComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
