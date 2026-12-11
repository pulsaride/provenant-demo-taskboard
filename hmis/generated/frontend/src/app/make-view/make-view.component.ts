import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MakeControllerApi } from '../api/make-controller.api';
import { MakeControllerSelectedView } from '../api/models';

@Component({
  selector: 'app-make-view',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <dialog id="dlg_MakeViewDialog">
        <header>Make</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <span>{{ makeController.selected?.name }}</span>
        <!-- TODO(ui_text): command_text_not_carried -->
        <button type="button" (click)="hide_MakeViewDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:commandButton event=action onclick=MakeViewDialog.hide()) bound to offset:921: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=MakeViewDialog.hide()) bound to offset:921: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class MakeViewComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected makeController: { selected: MakeControllerSelectedView | null } = { selected: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly makeControllerApi: MakeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.makeControllerApi.getSelected().subscribe({
      next: (value) => { this.makeController.selected = value;  },
      error: (error: unknown) => { console.error('makeController.selected', error); },
    });
  }

  protected show_MakeViewDialog(): void {
    (document.getElementById('dlg_MakeViewDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_MakeViewDialog(): void {
    (document.getElementById('dlg_MakeViewDialog') as HTMLDialogElement | null)?.close();
  }
}
