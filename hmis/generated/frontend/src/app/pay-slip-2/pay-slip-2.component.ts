import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-pay-slip-2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.transStaffSalaryComponantsAddition not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.transStaffSalaryComponantsSubtraction not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class PaySlip2Component {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
