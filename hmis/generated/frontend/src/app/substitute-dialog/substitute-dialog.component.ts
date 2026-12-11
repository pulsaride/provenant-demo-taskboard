import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-substitute-dialog',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <dialog id="dlg_substituteDialog">
        <header>Alternatives</header>
        <div class="mb-3 p-3 bg-light border rounded"><label class="fw-bold text-primary">Selected Item: </label><!-- TODO(ui_text): text_expression_not_carried --></div>
        <!-- TODO(widget): p:dataTable bound to ctrl.substituteStocks not emitted: repeat_source_unproven -->
        <button type="button" (click)="hide_substituteDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:fitViewport -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:position -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;substituteDialog&#39;).hide(); process=&#64;this update=#&#123;updateTarget&#125;) bound to offset:2850: ajax_owner_not_emitted -->
    </form>
  `,
})
export class SubstituteDialogComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}

  protected show_substituteDialog(): void {
    (document.getElementById('dlg_substituteDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_substituteDialog(): void {
    (document.getElementById('dlg_substituteDialog') as HTMLDialogElement | null)?.close();
  }
}
