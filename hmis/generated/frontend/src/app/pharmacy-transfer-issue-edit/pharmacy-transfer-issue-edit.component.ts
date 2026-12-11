import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-pharmacy-transfer-issue-edit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Transfer Issue Note</label>
      <label>Location To : </label>
      <label>.name&#125;</label>
      <label>Issued Date Time : </label>
      <!-- TODO(widget): p:dataTable bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class PharmacyTransferIssueEditComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
