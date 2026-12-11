import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-resources-bill-staff-bill',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): h:dataTable bound to cc.attrs.controller.billItems not emitted: repeat_source_unproven -->
      <!-- TODO(widget): h:dataTable bound to cc.attrs.controller.billItems not emitted: repeat_source_unproven -->
      <!-- TODO(widget): h:dataTable bound to cc.attrs.controller.billItems not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class ResourcesBillStaffBillComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
