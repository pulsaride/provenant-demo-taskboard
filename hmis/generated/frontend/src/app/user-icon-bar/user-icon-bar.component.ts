import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';

@Component({
  selector: 'app-user-icon-bar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to sessionController.userIcons not emitted: endpoint_not_available -->
    </form>
  `,
})
export class UserIconBarComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method getActionForIcon(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/user_icon_bar.xhtml)
  // TODO(nav): outcome "/patient_deposit/index?faces-redirect=true" -> /webapp-patient-deposit-index; action method getActionForIcon(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/user_icon_bar.xhtml)
}
