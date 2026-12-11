import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-speciality-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): template_not_carried:template_not_captured -->
      <!-- TODO(ui_text): define_without_template -->
      <!-- TODO(widget): p:dataTable bound to specialityController.items not emitted: table_attributes_unsupported (ajax, column:headerText, selection, selectionMode) -->
      <!-- TODO(p:ajax event=rowSelect update=createButton viewButton editButton deleteButton) bound to specialityController.items: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect update=createButton viewButton editButton deleteButton) bound to specialityController.items: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;SpecialityCreateDialog&#39;).show() update=:SpecialityCreateForm) bound to specialityController.prepareCreate: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;SpecialityCreateDialog&#39;).show() update=:SpecialityCreateForm) bound to specialityController.prepareCreate: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;SpecialityViewDialog&#39;).show() update=:SpecialityViewForm) bound to offset:8519: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;SpecialityViewDialog&#39;).show() update=:SpecialityViewForm) bound to offset:8519: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;SpecialityEditDialog&#39;).show() update=:SpecialityEditForm) bound to offset:8755: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;SpecialityEditDialog&#39;).show() update=:SpecialityEditForm) bound to offset:8755: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action update=:growl,datalist) bound to specialityController.destroy: ajax_owner_not_emitted -->
    </form>
  `,
})
export class SpecialityListComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
