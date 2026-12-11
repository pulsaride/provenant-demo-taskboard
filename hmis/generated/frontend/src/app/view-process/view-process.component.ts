import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-view-process',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
      <label>Process</label>
      <span>{{ displayValues.name }}</span>
      <label>Status</label>
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <label>Initiated By</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label>Initiated At</label>
      <span>{{ displayValues.createdAt }}</span>
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <span>{{ displayValues.completedBy }}</span>
      <label>Completed At</label>
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <span>{{ displayValues.completedAt }}</span>
      <label>Initiated By</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label>Initiated At</label>
      <span>{{ displayValues.createdAt }}</span>
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <span>{{ displayValues.completedBy }}</span>
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <span>{{ displayValues.completedAt }}</span>
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <span>{{ displayValues.cancelledBy }}</span>
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <span>{{ displayValues.cancelledAt }}</span>
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <span>{{ displayValues.rejectedBy }}</span>
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <span>{{ displayValues.rejectedAt }}</span>
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <span>{{ displayValues.pausedBy }}</span>
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <span>{{ displayValues.pausedAt }}</span>
      <!-- TODO(widget): p:dataTable bound to processController.processStepInstances not emitted: endpoint_not_available -->
    </form>
  `,
})
export class ViewProcessComponent {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; nameWithTitle: string; createdAt: string; completedBy: unknown; completedAt: string; cancelledBy: unknown; cancelledAt: string; rejectedBy: unknown; rejectedAt: string; pausedBy: unknown; pausedAt: string } = { name: '', nameWithTitle: '', createdAt: '', completedBy: null, completedAt: '', cancelledBy: null, cancelledAt: '', rejectedBy: null, rejectedAt: '', pausedBy: null, pausedAt: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToCompleteProcessStepInstance(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/process/view_process.xhtml)
}
