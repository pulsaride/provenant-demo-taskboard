import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';

@Component({
  selector: 'app-pvc-card-panel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): p:graphicImage bound to stream not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.department.name not emitted: endpoint_not_available -->
    </form>
  `,
})
export class PvcCardPanelComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
  ) {}
}
