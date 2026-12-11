import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';

@Component({
  selector: 'app-channel-recipt-ruhunu',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Channel Receipt</label>
      <label>--------------------------</label>
      <label>Number</label>
      <label>:</label>
      <label>Name</label>
      <label>:</label>
      <label>Ref. Number</label>
      <label>:</label>
      <label>Phone</label>
      <label>:</label>
      <label>Consultant</label>
      <label>:</label>
      <label>App. Date</label>
      <label>:</label>
      <label>App. Time</label>
      <label>:</label>
      <label>Hospital Fee</label>
      <label>:</label>
      <label>Doctor Fee</label>
      <label>:</label>
      <label>Vat(15%)</label>
      <label>:</label>
      <label>Total</label>
      <label>:</label>
      <label>Billed At</label>
      <label>:</label>
      <label>Cashier Name</label>
      <label>:</label>
      <span>{{ displayValues.code }}</span>
    </form>
  `,
})
export class ChannelReciptRuhunuComponent {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { code: string } = { code: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
  ) {}
}
