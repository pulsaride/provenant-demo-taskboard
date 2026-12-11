import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-channel-recipt-24-2x9-3',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class ChannelRecipt242x93Component {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
