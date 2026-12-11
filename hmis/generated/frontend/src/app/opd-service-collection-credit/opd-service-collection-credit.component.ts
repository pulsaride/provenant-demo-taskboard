import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-opd-service-collection-credit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bundle.reportTemplateRows not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class OpdServiceCollectionCreditComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToOpdBillItemList(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/bundles/opdServiceCollectionCredit.xhtml)
}
