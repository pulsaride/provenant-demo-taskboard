import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-consumable-category-view',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <dialog id="dlg_ConsumableCategoryViewDialog">
        <header>View Consumable Category Title</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to consumableCategoryController.selected.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to consumableCategoryController.selected.parentCategory not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to consumableCategoryController.selected.code not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to consumableCategoryController.selected.id not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): command_text_not_carried -->
        <button type="button" (click)="hide_ConsumableCategoryViewDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:commandButton event=action onclick=ConsumableCategoryViewDialog.hide()) bound to offset:1517: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=ConsumableCategoryViewDialog.hide()) bound to offset:1517: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class ConsumableCategoryViewComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}

  protected show_ConsumableCategoryViewDialog(): void {
    (document.getElementById('dlg_ConsumableCategoryViewDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_ConsumableCategoryViewDialog(): void {
    (document.getElementById('dlg_ConsumableCategoryViewDialog') as HTMLDialogElement | null)?.close();
  }
}
