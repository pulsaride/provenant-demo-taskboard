import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-patient',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;cc.attrs.controller.dateChangeListen()&#125; process=&#64;this month day update=calNewPtDob) bound to offset:1554: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;cc.attrs.controller.dateChangeListen()&#125; process=&#64;this year day update=calNewPtDob) bound to offset:1841: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;cc.attrs.controller.dateChangeListen()&#125; process=&#64;this year month update=calNewPtDob) bound to offset:2130: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect) bound to offset:2991: ajax_owner_not_emitted -->
    </form>
  `,
})
export class NewPatientComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
