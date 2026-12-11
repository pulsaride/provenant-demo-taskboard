import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DoctorSpecialityControllerApi } from '../api/doctor-speciality-controller.api';
import { DoctorSpecialityControllerSelectedView } from '../api/models';

@Component({
  selector: 'app-doctor-speciality-create',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:header -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args,&#39;DoctorSpecialityCreateDialog&#39;); update=display,:DoctorSpecialityListForm:datalist) bound to doctorSpecialityController.updateSelected: ajax_update_target_unresolved::DoctorSpecialityListForm:datalist -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args,&#39;DoctorSpecialityCreateDialog&#39;); update=display,:DoctorSpecialityListForm:datalist) bound to doctorSpecialityController.updateSelected: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=DoctorSpecialityCreateDialog.hide()) bound to offset:1680: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=DoctorSpecialityCreateDialog.hide()) bound to offset:1680: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class DoctorSpecialityCreateComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected doctorSpecialityController: { selected: DoctorSpecialityControllerSelectedView | null } = { selected: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly doctorSpecialityControllerApi: DoctorSpecialityControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.doctorSpecialityControllerApi.getSelected().subscribe({
      next: (value) => { this.doctorSpecialityController.selected = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } },
      error: (error: unknown) => { console.error('doctorSpecialityController.selected', error); },
    });
  }
}
