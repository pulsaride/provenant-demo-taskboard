import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-agency-management-view-cc-bill-view',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): call bound to billSearch.navigateToViewCcBillRefund not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
      <button type="button" routerLink="/collecting-centre-bill-cancel">collecting-centre-bill-cancel</button>
    </form>
  `,
})
export class AgencyManagementViewCcBillViewComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome "/collecting_centre/cc_bill_return_print?faces-redirect=true" -> /cc-bill-return-print; action method navigateToViewCcBillRefund(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/agency_management/view/cc_bill_view.xhtml)
}
