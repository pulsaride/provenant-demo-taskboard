import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-consumable-category-create',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="create()" data-legacy-body>
      <dialog id="dlg_ConsumableCategoryCreateDialog">
        <header>Cerate Comsumable Category</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="name" type="text" formControlName="name" />
        <!-- TODO(widget-attributes): attributes bound to name not reproduced: title -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="parentCategory" formControlName="parentCategory">
          <option [ngValue]="null">Select Parent Ctegory</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="code" type="text" formControlName="code" />
        <!-- TODO(widget-attributes): attributes bound to code not reproduced: title -->
        <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
        <button type="submit" [disabled]="submitting()">Save</button>
        <!-- TODO(ui_text): command_text_not_carried -->
        <button type="button" (click)="hide_ConsumableCategoryCreateDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args,&#39;ConsumableCategoryCreateDialog&#39;); update=display,:ConsumableCategoryListForm:datalist,:growl) bound to consumableCategoryController.create: ajax_update_target_unresolved::ConsumableCategoryListForm:datalist -->
      <!-- TODO(p:commandButton event=action oncomplete=handleSubmit(args,&#39;ConsumableCategoryCreateDialog&#39;); update=display,:ConsumableCategoryListForm:datalist,:growl) bound to consumableCategoryController.create: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=ConsumableCategoryCreateDialog.hide()) bound to offset:2084: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=ConsumableCategoryCreateDialog.hide()) bound to offset:2084: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class ConsumableCategoryCreateComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    parentCategory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    code: [''],
  });


  constructor(private readonly fb: FormBuilder) {}

  protected create(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: consumableCategoryController.create
    // business logic not yet extracted for create — see eir::uir's module docs
    console.warn("create: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_ConsumableCategoryCreateDialog(): void {
    (document.getElementById('dlg_ConsumableCategoryCreateDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_ConsumableCategoryCreateDialog(): void {
    (document.getElementById('dlg_ConsumableCategoryCreateDialog') as HTMLDialogElement | null)?.close();
  }
}
