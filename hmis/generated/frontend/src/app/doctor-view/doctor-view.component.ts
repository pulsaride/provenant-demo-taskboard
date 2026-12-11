import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-doctor-view',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:header -->
      <!-- TODO(p:commandButton event=action onclick=DoctorViewDialog.hide()) bound to offset:10464: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=DoctorViewDialog.hide()) bound to offset:10464: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class DoctorViewComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
