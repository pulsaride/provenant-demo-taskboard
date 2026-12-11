import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';

@Component({
  selector: 'app-channel-recipt-ruhunu-new',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Invoice</label>
      <label>Name</label>
      <label>:</label>
      <label>Ref. Number</label>
      <label>:</label>
      <span>{{ displayValues.code }}</span>
    </form>
  `,
})
export class ChannelReciptRuhunuNewComponent {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { code: string } = { code: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
  ) {}
}
