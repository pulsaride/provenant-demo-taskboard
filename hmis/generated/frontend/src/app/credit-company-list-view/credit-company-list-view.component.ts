import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-credit-company-list-view',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cc.attrs.controller.encounterCreditCompanys not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class CreditCompanyListViewComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome (none) unresolved: action_method_unresolved; action method cc.attrs.controller.navigateToSendMailToCompany(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/inward/creditCompany/creditCompanyListView.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_unresolved; action method cc.attrs.controller.removeCreditCompany(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/inward/creditCompany/creditCompanyListView.xhtml)
}
