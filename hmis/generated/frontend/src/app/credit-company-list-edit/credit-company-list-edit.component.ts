import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-credit-company-list-edit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cc.attrs.controller.encounterCreditCompanys not emitted: repeat_source_unproven -->
      <!-- TODO(p:commandButton class=w-100 ui-button-success event=action process=gpAddForm update=gpAddForm tblCom) bound to offset:2506: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=tblCom update=tblCom) bound to offset:4300: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=tblCom update=tblCom) bound to offset:4638: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CreditCompanyListEditComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome (none) unresolved: action_method_unresolved; action method cc.attrs.controller.removeCreditCompany(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/inward/creditCompany/creditCompanyListEdit.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_unresolved; action method cc.attrs.controller.saveEncounterCreditCompany(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/inward/creditCompany/creditCompanyListEdit.xhtml)
}
