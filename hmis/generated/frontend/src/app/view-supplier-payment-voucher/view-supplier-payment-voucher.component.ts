import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SupplierPaymentControllerApi } from '../api/supplier-payment-controller.api';

@Component({
  selector: 'app-view-supplier-payment-voucher',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="acPayeeOnly" type="checkbox" formControlName="acPayeeOnly" />
      <label for="acPayeeOnly">A/C Payee Only</label>
      <!-- TODO(widget-attributes): attributes bound to acPayeeOnly not reproduced: class, label -->
      <!-- TODO(p:ajax event= process=&#64;this update=&#64;all) bound to acPayeeOnly: ajax_update_search_expression:&#64;all -->
    </form>
  `,
})
export class ViewSupplierPaymentVoucherComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    acPayeeOnly: [false],
  });


  protected supplierPaymentController: { acPayeeOnly: boolean | null } = { acPayeeOnly: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly supplierPaymentControllerApi: SupplierPaymentControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/dealerPayment/view_supplier_payment_voucher.xhtml@622)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/dealerPayment/view_supplier_payment_voucher.xhtml@1348)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.supplierPaymentControllerApi.getAcPayeeOnly().subscribe({
      next: (value) => { this.supplierPaymentController.acPayeeOnly = value; /* TODO(read): scalar_control_not_proven: supplierPaymentController.acPayeeOnly */ },
      error: (error: unknown) => { console.error('supplierPaymentController.acPayeeOnly', error); },
    });
  }
}
