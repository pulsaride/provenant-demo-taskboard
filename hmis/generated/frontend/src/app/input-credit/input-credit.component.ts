import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-credit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Company Name : </label>
      <label>Credit Limit : </label>
      <label>Credit Used : </label>
      <label>Policy Number : </label>
      <label>Reference Number : </label>
      <!-- TODO(widget): call bound to admissionController.resetCreditDetail not emitted: endpoint_not_available -->
      <!-- TODO(f:ajax event=itemSelect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelCompanyDesc&#39;,view).clientId&#125;) bound to creditCompanyController.completeCredit: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InputCreditComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
