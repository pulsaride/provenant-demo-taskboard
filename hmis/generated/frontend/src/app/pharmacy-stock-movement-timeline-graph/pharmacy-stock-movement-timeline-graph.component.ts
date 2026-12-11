import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';

@Component({
  selector: 'app-pharmacy-stock-movement-timeline-graph',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): layout_attributes_unsupported:header -->
      <!-- TODO(ui_text): static_attribute_not_carried:id -->
      <!-- TODO(ui_text): text_expression_not_carried -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <div style="width:100%; height:400px;"></div>
      <!-- TODO(ui_text): table_source_not_modelled -->
      <!-- TODO(widget): call bound to pharmacyStockMovementAnalyticsController.applyBatchFilter not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:stockMovementForm:batchFilter :stockMovementForm:msg :stockMovementForm:resultsPanel) bound to pharmacyStockMovementAnalyticsController.applyBatchFilter: ajax_update_target_unresolved::stockMovementForm:batchFilter -->
    </form>
  `,
})
export class PharmacyStockMovementTimelineGraphComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
  ) {}
}
