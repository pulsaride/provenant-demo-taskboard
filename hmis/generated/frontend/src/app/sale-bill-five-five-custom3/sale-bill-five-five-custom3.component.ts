import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-sale-bill-five-five-custom3',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <span>{{ displayValues.bhtNo }}</span>
      <label>BILL NO</label>
      <label>:</label>
      <label>BILL DATE</label>
      <label>:</label>
      <label>PAY TYPE</label>
      <label>AMOUNT Rs.</label>
      <label>TOTAL AMOUNT</label>
      <label>NET AMOUNT (LKR)</label>
    </form>
  `,
})
export class SaleBillFiveFiveCustom3Component {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { bhtNo: string } = { bhtNo: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
