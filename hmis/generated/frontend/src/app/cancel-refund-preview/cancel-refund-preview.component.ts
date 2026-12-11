import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-cancel-refund-preview',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): ui:repeat bound to inwardSearch.bill.refundBills not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
    </form>
  `,
})
export class CancelRefundPreviewComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
