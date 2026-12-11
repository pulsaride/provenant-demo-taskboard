import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-pending-acceptance-banner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): call bound to patientTransferController.navigateToPatientAcceptForAdmission not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to patientTransferController.navigateToTheatreStatusForRequest not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to patientTransferController.acceptReturnToWardForRequest not emitted: endpoint_not_available -->
    </form>
  `,
})
export class PendingAcceptanceBannerComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToPatientAcceptForAdmission(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/inward/pendingAcceptanceBanner.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToTheatreStatusForRequest(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/inward/pendingAcceptanceBanner.xhtml)
}
