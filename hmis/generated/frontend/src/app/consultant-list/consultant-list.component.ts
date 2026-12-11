import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-consultant-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): template_not_carried:template_not_captured -->
      <!-- TODO(ui_text): define_without_template -->
      <!-- TODO(widget): p:dataTable bound to consultantController.items not emitted: table_attributes_unsupported (ajax, column:headerText, selection, selectionMode) -->
      <!-- TODO(p:ajax event=rowSelect update=createButton viewButton editButton deleteButton) bound to consultantController.items: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect update=createButton viewButton editButton deleteButton) bound to consultantController.items: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;ConsultantCreateDialog&#39;).show() update=:ConsultantCreateForm) bound to consultantController.prepareCreate: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;ConsultantCreateDialog&#39;).show() update=:ConsultantCreateForm) bound to consultantController.prepareCreate: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;ConsultantViewDialog&#39;).show() update=:ConsultantViewForm) bound to offset:15766: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;ConsultantViewDialog&#39;).show() update=:ConsultantViewForm) bound to offset:15766: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;ConsultantEditDialog&#39;).show() update=:ConsultantEditForm) bound to offset:16002: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;ConsultantEditDialog&#39;).show() update=:ConsultantEditForm) bound to offset:16002: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action update=:growl,datalist) bound to consultantController.destroy: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ConsultantListComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
