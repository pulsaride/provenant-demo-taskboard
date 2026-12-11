import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MakeControllerApi } from '../api/make-controller.api';
import { MakeControllerSelectedView } from '../api/models';

@Component({
  selector: 'app-make-edit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <dialog id="dlg_MakeEditDialog">
        <header>Edit Make</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="name" type="text" formControlName="name" />
        <!-- TODO(widget-attributes): attributes bound to name not reproduced: title -->
        <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
        <!-- TODO(ui_text): command_text_not_carried -->
        <!-- TODO(ui_text): command_text_not_carried -->
        <button type="button" (click)="hide_MakeEditDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args, &#39;MakeEditDialog&#39;); update=display,:MakeListForm:datalist,:growl) bound to offset:955: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args, &#39;MakeEditDialog&#39;); update=display,:MakeListForm:datalist,:growl) bound to offset:955: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=MakeEditDialog.hide()) bound to offset:1129: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=MakeEditDialog.hide()) bound to offset:1129: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class MakeEditComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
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
      next: (value) => { this.makeController.selected = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } },
      error: (error: unknown) => { console.error('makeController.selected', error); },
    });
  }

  protected show_MakeEditDialog(): void {
    (document.getElementById('dlg_MakeEditDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_MakeEditDialog(): void {
    (document.getElementById('dlg_MakeEditDialog') as HTMLDialogElement | null)?.close();
  }
}
