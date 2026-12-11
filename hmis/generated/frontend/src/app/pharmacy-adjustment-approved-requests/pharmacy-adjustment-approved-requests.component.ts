import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { PharmacyAdjustmentControllerApi } from '../api/pharmacy-adjustment-controller.api';

@Component({
  selector: 'app-pharmacy-adjustment-approved-requests',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
      <br>
      <br>
      <br>
      <br>
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1531')) {
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <div class="d-flex align-items-end flex-wrap gap-2 mb-3">
          <div>
            <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
            <label class="d-block fw-semibold">Approved From</label>
            <!-- TODO(widget): p:calendar bound to approvedRequestsFromDate not emitted: widget_type_unproven (showIcon) -->
          </div>
          <div>
            <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
            <label class="d-block fw-semibold">Approved To</label>
            <!-- TODO(widget): p:calendar bound to approvedRequestsToDate not emitted: widget_type_unproven (showIcon) -->
          </div>
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
      <!-- TODO(widget): p:dataTable bound to pharmacyAdjustmentController.pendingApprovedAdjustmentRequests not emitted: endpoint_not_available -->
      }
      <!-- TODO(p:commandButton class=ui-button-primary event=action process=fromDate toDate update=tblApprovedAdjustmentRequests) bound to offset:1853: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyAdjustmentApprovedRequestsComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyAdjustmentController: { approvedRequestsFromDate: string | null; approvedRequestsToDate: string | null } = { approvedRequestsFromDate: null, approvedRequestsToDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyAdjustmentControllerApi: PharmacyAdjustmentControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method processApprovedAdjustment(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/adjustments/pharmacy_adjustment_approved_requests.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-adjustments-pharmacy-adjustment-approved-requests-xhtml');
    this.pharmacyAdjustmentControllerApi.getApprovedRequestsFromDate().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.approvedRequestsFromDate = value; /* TODO(read): scalar_control_not_proven: pharmacyAdjustmentController.approvedRequestsFromDate */ },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.approvedRequestsFromDate', error); },
    });
    this.pharmacyAdjustmentControllerApi.getApprovedRequestsToDate().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.approvedRequestsToDate = value; /* TODO(read): scalar_control_not_proven: pharmacyAdjustmentController.approvedRequestsToDate */ },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.approvedRequestsToDate', error); },
    });
  }
}
