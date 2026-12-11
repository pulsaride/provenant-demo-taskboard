import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-doctor-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): template_not_carried:template_not_captured -->
      <!-- TODO(ui_text): define_without_template -->
      <!-- TODO(widget): p:dataTable bound to doctorController.items not emitted: table_attributes_unsupported (ajax, column:headerText, selection, selectionMode) -->
      <!-- TODO(p:ajax event=rowSelect update=createButton viewButton editButton deleteButton) bound to doctorController.items: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect update=createButton viewButton editButton deleteButton) bound to doctorController.items: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;DoctorCreateDialog&#39;).show() update=:DoctorCreateForm) bound to doctorController.prepareCreate: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;DoctorCreateDialog&#39;).show() update=:DoctorCreateForm) bound to doctorController.prepareCreate: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;DoctorViewDialog&#39;).show() update=:DoctorViewForm) bound to offset:15591: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;DoctorViewDialog&#39;).show() update=:DoctorViewForm) bound to offset:15591: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;DoctorEditDialog&#39;).show() update=:DoctorEditForm) bound to offset:15815: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;DoctorEditDialog&#39;).show() update=:DoctorEditForm) bound to offset:15815: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action update=:growl,datalist) bound to doctorController.destroy: ajax_owner_not_emitted -->
    </form>
  `,
})
export class DoctorListComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
