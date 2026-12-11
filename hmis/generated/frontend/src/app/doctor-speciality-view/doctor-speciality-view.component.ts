import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DoctorSpecialityControllerApi } from '../api/doctor-speciality-controller.api';
import { DoctorSpecialityControllerSelectedView } from '../api/models';

@Component({
  selector: 'app-doctor-speciality-view',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <dialog id="dlg_DoctorSpecialityViewDialog">
        <header>View Speciality</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <table>
          <tbody>
            <tr>
              <td>Name</td>
              <td>{{ doctorSpecialityController.selected?.name }}</td>
            </tr>
            <tr>
              <td>Code</td>
              <td>{{ doctorSpecialityController.selected?.code }}</td>
            </tr>
            <tr>
              <td>Description</td>
              <td>{{ doctorSpecialityController.selected?.description }}</td>
            </tr>
          </tbody>
        </table>
        <!-- TODO(ui_text): command_text_not_carried -->
        <button type="button" (click)="hide_DoctorSpecialityViewDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:commandButton event=action onclick=DoctorSpecialityViewDialog.hide()) bound to offset:1244: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=DoctorSpecialityViewDialog.hide()) bound to offset:1244: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class DoctorSpecialityViewComponent implements OnInit {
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
      next: (value) => { this.doctorSpecialityController.selected = value;  },
      error: (error: unknown) => { console.error('doctorSpecialityController.selected', error); },
    });
  }

  protected show_DoctorSpecialityViewDialog(): void {
    (document.getElementById('dlg_DoctorSpecialityViewDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_DoctorSpecialityViewDialog(): void {
    (document.getElementById('dlg_DoctorSpecialityViewDialog') as HTMLDialogElement | null)?.close();
  }
}
