import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { BillSearchApi } from '../api/bill-search.api';

@Component({
  selector: 'app-collecting-centre-view-cc-bill-view',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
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
      <button type="button" (click)="navigateToCcOriginalBillPrint()" [disabled]="submitting()">Print to Original Bill</button>
      <button type="button" (click)="navigateToCancelCollectingCentreBill()" [disabled]="submitting()">To Cancel </button>
      <button type="button" (click)="navigateToRefundCollectingCentreBill()" [disabled]="submitting()">To Refund</button>
      <button type="button" (click)="clear()" [disabled]="submitting()">To Return <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <button type="button" (click)="navigateToReturnCCBill()" [disabled]="submitting()">To Return</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to bill not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to patientInvestigationController.navigateToSampleManagementFromOPDBatchBillView not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
      <button type="button" routerLink="/collecting-centre-search-bill-own">collecting-centre-search-bill-own</button>
    </form>
  `,
})
export class CollectingCentreViewCcBillViewComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly billSearchApi: BillSearchApi,
  ) {}
  // TODO(nav): outcome "/inward/inward_lab_dashboard?faces-redirect=true" -> /inward-lab-dashboard; action method navigateToSampleManagementFromOPDBatchBillView(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/collecting_centre/view/cc_bill_view.xhtml)
  // TODO(nav): outcome "/lab/generate_barcode_p?faces-redirect=true" -> /generate-barcode-p; action method navigateToSampleManagementFromOPDBatchBillView(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/collecting_centre/view/cc_bill_view.xhtml)
  // TODO(nav): outcome "/lab/laboratory_management_dashboard?faces-redirect=true" -> /laboratory-management-dashboard; action method navigateToSampleManagementFromOPDBatchBillView(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/collecting_centre/view/cc_bill_view.xhtml)

  protected navigateToCcOriginalBillPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billSearchApi.navigateToCcOriginalBillPrint().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cc-original-bill-reprint');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCcOriginalBillPrint', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCancelCollectingCentreBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billSearch.navigateToCancelCollectingCentreBill
    // business logic not yet extracted for navigateToCancelCollectingCentreBill — see eir::uir's module docs
    console.warn("navigateToCancelCollectingCentreBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/collecting_centre/view/cc_bill_view.xhtml)
    this.submitting.set(false);
  }

  protected navigateToRefundCollectingCentreBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billSearch.navigateToRefundCollectingCentreBill
    // business logic not yet extracted for navigateToRefundCollectingCentreBill — see eir::uir's module docs
    console.warn("navigateToRefundCollectingCentreBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/collecting_centre/view/cc_bill_view.xhtml)
    this.submitting.set(false);
  }

  protected clear(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billReturnController.clear
    // business logic not yet extracted for clear — see eir::uir's module docs
    console.warn("clear: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToReturnCCBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billReturnController.navigateToReturnCCBill
    // business logic not yet extracted for navigateToReturnCCBill — see eir::uir's module docs
    console.warn("navigateToReturnCCBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/collecting_centre/view/cc_bill_view.xhtml)
    // TODO(nav): outcome "/collecting_centre/bill_return?faces-redirect=true" -> /collecting-centre-bill-return; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/collecting_centre/view/cc_bill_view.xhtml)
    this.submitting.set(false);
  }
}
