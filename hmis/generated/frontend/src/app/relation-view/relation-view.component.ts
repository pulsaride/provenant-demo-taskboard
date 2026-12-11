import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-relation-view',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:header -->
      <!-- TODO(p:commandButton event=action onclick=RelationViewDialog.hide()) bound to offset:1371: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=RelationViewDialog.hide()) bound to offset:1371: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class RelationViewComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
