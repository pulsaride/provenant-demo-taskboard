import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';

@Component({
  selector: 'app-pharmacy-tokens-called',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <div class="navBar p-2">
        <div>
          <div>
            <!-- TODO(ui_text): static_attribute_not_carried:not_listed -->
            Queue Management &amp; Token System
            <div style="font-size: 15pt; font-weight: bold;position: fixed;z-index: 0000"><span id="date"></span>&ngsp;<span id="time"></span></div>
          </div>
        </div>
        <div class="p-2">
          <h5><!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --></h5>
          <h6><!-- TODO(widget): output bound to sessionController.institution.address not emitted: endpoint_not_available --></h6>
          <div class="d-flex align-items-center justify-content-center">
            <h6 class="mx-2"><!-- TODO(widget): output bound to sessionController.institution.email not emitted: endpoint_not_available --> / </h6>
            <h6><!-- TODO(widget): output bound to sessionController.institution.phone not emitted: endpoint_not_available --></h6>
          </div>
          <h6><!-- TODO(widget): output bound to sessionController.institution.web not emitted: endpoint_not_available --></h6>
        </div>
      </div>
      <div class="container-fluid" style="margin-top: 180px">
      <!-- TODO(widget): ui:repeat bound to tokenController.currentTokens not emitted: endpoint_not_available -->
      </div>
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
    </form>
  `,
})
export class PharmacyTokensCalledComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
  ) {}
}
