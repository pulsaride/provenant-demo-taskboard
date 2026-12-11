import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-channel-bill-fees',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cc.attrs.bill.billFeesWIthoutZeroValue not emitted: repeat_source_unproven -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;channelBillController.calSettleTotal()&#125; process=&#64;this update=col1 col2 col3) bound to offset:1864: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelBillFeesComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
