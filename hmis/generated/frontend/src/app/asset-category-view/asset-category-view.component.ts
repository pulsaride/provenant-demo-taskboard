import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-asset-category-view',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <dialog id="dlg_AssetCategoryViewDialog">
        <header>View Category</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to assetCategoryController.selected.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to assetCategoryController.selected.parentCategory.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to assetCategoryController.selected.code not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): command_text_not_carried -->
        <button type="button" (click)="hide_AssetCategoryViewDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:commandButton event=action onclick=AssetCategoryViewDialog.hide()) bound to offset:1453: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=AssetCategoryViewDialog.hide()) bound to offset:1453: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class AssetCategoryViewComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}

  protected show_AssetCategoryViewDialog(): void {
    (document.getElementById('dlg_AssetCategoryViewDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_AssetCategoryViewDialog(): void {
    (document.getElementById('dlg_AssetCategoryViewDialog') as HTMLDialogElement | null)?.close();
  }
}
