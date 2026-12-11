import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MakeControllerApi } from '../api/make-controller.api';
import { MakeControllerCreateRequest, MakeControllerSelectedView } from '../api/models';

@Component({
  selector: 'app-make-create',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="create()" data-legacy-body>
      <dialog id="dlg_MakeCreateDialog">
        <header>Create Make</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="name" type="text" formControlName="name" />
        <!-- TODO(widget-attributes): attributes bound to name not reproduced: title -->
        <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
        <button type="submit" [disabled]="submitting()">Save</button>
        <!-- TODO(ui_text): command_text_not_carried -->
        <button type="button" (click)="hide_MakeCreateDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args,&#39;MakeCreateDialog&#39;); update=display,:MakeListForm:datalist,:growl) bound to makeController.create: ajax_update_target_unresolved::MakeListForm:datalist -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args,&#39;MakeCreateDialog&#39;); update=display,:MakeListForm:datalist,:growl) bound to makeController.create: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=MakeCreateDialog.hide()) bound to offset:1157: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=MakeCreateDialog.hide()) bound to offset:1157: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class MakeCreateComponent implements OnInit {
  protected readonly submitting = signal(false);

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

  protected create(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedName: this.form.getRawValue().name } as unknown as MakeControllerCreateRequest;
    this.makeControllerApi.create(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('create', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_MakeCreateDialog(): void {
    (document.getElementById('dlg_MakeCreateDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_MakeCreateDialog(): void {
    (document.getElementById('dlg_MakeCreateDialog') as HTMLDialogElement | null)?.close();
  }
}
