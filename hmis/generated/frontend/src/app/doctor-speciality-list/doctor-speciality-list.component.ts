import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-doctor-speciality-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
      <br>
      <br>
      <br>
      <br>
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): p:dataTable bound to doctorSpecialityController.items not emitted: table_attributes_unsupported (ajax, column:headerText, selection, selectionMode) -->
      <!-- TODO(p:ajax event=rowSelect update=createButton viewButton editButton deleteButton) bound to doctorSpecialityController.items: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect update=createButton viewButton editButton deleteButton) bound to doctorSpecialityController.items: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;DoctorSpecialityCreateDialog&#39;).show() update=:DoctorSpecialityCreateForm) bound to doctorSpecialityController.prepareCreate: ajax_update_target_unresolved::DoctorSpecialityCreateForm -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;DoctorSpecialityCreateDialog&#39;).show() update=:DoctorSpecialityCreateForm) bound to doctorSpecialityController.prepareCreate: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;DoctorSpecialityViewDialog&#39;).show() update=:DoctorSpecialityViewForm) bound to offset:2523: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;DoctorSpecialityViewDialog&#39;).show() update=:DoctorSpecialityViewForm) bound to offset:2523: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;DoctorSpecialityEditDialog&#39;).show() update=:DoctorSpecialityEditForm) bound to offset:2767: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;DoctorSpecialityEditDialog&#39;).show() update=:DoctorSpecialityEditForm) bound to offset:2767: ajax_script_not_carried:oncomplete -->
    </form>
  `,
})
export class DoctorSpecialityListComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
