import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-medicine-dialog',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <dialog id="dlg_findAMP">
        <header>Search Any Medicine...</header>
        <!-- TODO(ui_text): output_label_text_not_carried -->
        <!-- TODO(ui_text): output_label_text_not_carried -->
        <!-- TODO(ui_text): output_label_text_not_carried -->
        <!-- TODO(ui_text): output_label_text_not_carried -->
        <button type="button" (click)="hide_findAMP()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:minHeight -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:position -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
    </form>
  `,
})
export class SearchMedicineDialogComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}

  protected show_findAMP(): void {
    (document.getElementById('dlg_findAMP') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_findAMP(): void {
    (document.getElementById('dlg_findAMP') as HTMLDialogElement | null)?.close();
  }
}
