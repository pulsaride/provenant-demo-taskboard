import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-item-details-dialog',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <dialog id="dlg_dlg">
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <label>Code</label>
        <!-- TODO(ui_text): output_label_text_not_carried -->
        <label>Name</label>
        <!-- TODO(ui_text): output_label_text_not_carried -->
        <label>Type</label>
        <!-- TODO(ui_text): output_label_text_not_carried -->
        <label>Product</label>
        <!-- TODO(ui_text): output_label_text_not_carried -->
        <label>Stock Quentity</label>
        <!-- TODO(ui_text): output_label_text_not_carried -->
        <label>Expiry</label>
        <!-- TODO(ui_text): output_label_text_not_carried -->
        <label>Batch No</label>
        <!-- TODO(ui_text): output_label_text_not_carried -->
        <label>Sale Rate</label>
        <!-- TODO(ui_text): output_label_text_not_carried -->
        <button type="button" (click)="hide_dlg()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:class -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:onShow -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
    </form>
  `,
})
export class ItemDetailsDialogComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}

  protected show_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.close();
  }
}
