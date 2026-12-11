import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DoctorSpecialityControllerApi } from '../api/doctor-speciality-controller.api';
import { DoctorSpecialityControllerSelectedView, DoctorSpecialityControllerUpdateSelectedRequest } from '../api/models';

@Component({
  selector: 'app-doctor-speciality-edit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="updateSelected()" data-legacy-body>
      <dialog id="dlg_DoctorSpecialityEditDialog">
        <header>Edit Speciality</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="name" type="text" formControlName="name" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="code" type="text" formControlName="code" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="description" type="text" formControlName="description" />
        <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
        <button type="submit" [disabled]="submitting()">Save</button>
        <!-- TODO(ui_text): command_text_not_carried -->
        <button type="button" (click)="hide_DoctorSpecialityEditDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args, &#39;DoctorSpecialityEditDialog&#39;); update=display,:DoctorSpecialityListForm:datalist) bound to doctorSpecialityController.updateSelected: ajax_update_target_unresolved::DoctorSpecialityListForm:datalist -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args, &#39;DoctorSpecialityEditDialog&#39;); update=display,:DoctorSpecialityListForm:datalist) bound to doctorSpecialityController.updateSelected: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=DoctorSpecialityEditDialog.hide()) bound to offset:1673: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=DoctorSpecialityEditDialog.hide()) bound to offset:1673: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class DoctorSpecialityEditComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    code: [''],
    description: [''],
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

  protected updateSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCode: this.form.getRawValue().code, selectedDescription: this.form.getRawValue().description, selectedName: this.form.getRawValue().name } as unknown as DoctorSpecialityControllerUpdateSelectedRequest;
    this.doctorSpecialityControllerApi.updateSelected(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('updateSelected', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_DoctorSpecialityEditDialog(): void {
    (document.getElementById('dlg_DoctorSpecialityEditDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_DoctorSpecialityEditDialog(): void {
    (document.getElementById('dlg_DoctorSpecialityEditDialog') as HTMLDialogElement | null)?.close();
  }
}
