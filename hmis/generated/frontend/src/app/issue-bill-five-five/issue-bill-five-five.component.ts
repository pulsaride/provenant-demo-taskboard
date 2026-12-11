import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';

@Component({
  selector: 'app-issue-bill-five-five',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <span>{{ displayValues.name }}</span>
      <label>-----------------------------------------------</label>
      <label class="billDetails">Date</label>
      <label class="billDetails">Time</label>
      <label class="billDetails">Issue No</label>
      <label>-----------------------------------------------</label>
      <label class="itemHeadings">ITEM</label>
      <label class="itemHeadings">QTY</label>
      <label>-----------------------------------------------</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <label>-----------------------------------------------</label>
      <label>Number of Items Count</label>
    </form>
  `,
})
export class IssueBillFiveFiveComponent {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
  ) {}
}
