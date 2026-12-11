import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';

@Component({
  selector: 'app-cbss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <div>
        <div class="container-fluid my-5 d-sm-flex justify-content-center">
          <div class="card px-2">
            <div class="card-header bg-white" style="text-align: center"><label class="h5">Channeling Live Tracker</label></div>
            <div class="card-body">
              <div class="media flex-column flex-sm-row">
                <div class="media-body ">
                  <h5 class="bold"><!-- TODO(widget): output bound to bookingControllerViewScope.selectedBillSession.sessionInstance.staff.person.nameWithTitle not emitted: endpoint_not_available --></h5>
                  <p class="text-muted"><!-- TODO(widget): output bound to bookingControllerViewScope.selectedBillSession.sessionInstance.name not emitted: endpoint_not_available -->  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:content_not_static --></p>
                  <p class="text-muted">
                    <span>{{ displayValues.sessionDate }}</span>
                    &#64;
                    <span>{{ displayValues.sessionTime }}</span>
                    <br>
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  </p>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <span>{{ displayValues.serialNo }}</span>
                  <div class="mt-2" style="padding: none">
                    <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(widget): output bound to bookingControllerViewScope.selectedBillSession.institution.name not emitted: endpoint_not_available -->
                    <!-- TODO(widget): output bound to bookingControllerViewScope.selectedBillSession.institution.phone not emitted: endpoint_not_available -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(widget): output bound to bookingControllerViewScope.selectedBillSession.serialNo not emitted: endpoint_not_available -->
                    <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                    <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                    <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                    <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                  </div>
                  <p class="text-muted mt-5" style="font-size: 9px">Tracking Status on: <span class="Today"><!-- TODO(ui_text): text_expression_not_carried --></span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  `,
})
export class CbssComponent {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { sessionDate: string; sessionTime: string; serialNo: number } = { sessionDate: '', sessionTime: '', serialNo: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
  ) {}
}
