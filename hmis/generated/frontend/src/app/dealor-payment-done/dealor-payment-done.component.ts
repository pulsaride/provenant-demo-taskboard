import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SupplierPaymentControllerApi } from '../api/supplier-payment-controller.api';

@Component({
  selector: 'app-dealor-payment-done',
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <button type="button" (click)="fillDealorPaymentDone()" [disabled]="submitting()">List Pharmacy Dealor Payment Done</button>
      <button type="button" (click)="fillDealorPaymentCanceled()" [disabled]="submitting()">Search Canceled</button>
      <!-- TODO(widget): p:dataTable bound to supplierPaymentController.bills not emitted: table_attributes_unsupported (column:sortBy) -->
      <!-- TODO(widget): p:dataTable bound to supplierPaymentController.bills not emitted: table_attributes_unsupported (column:selectionBox, column:sortBy, selectionMode) -->
      <button type="button" routerLink="/reprint-bill-dealor">reprint-bill-dealor</button>
    </form>
  `,
})
export class DealorPaymentDoneComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected supplierPaymentController: { fromDate: string | null; toDate: string | null; netTotal: number | null } = { fromDate: null, toDate: null, netTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly supplierPaymentControllerApi: SupplierPaymentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.supplierPaymentControllerApi.getFromDate().subscribe({
      next: (value) => { this.supplierPaymentController.fromDate = value; /* TODO(read): scalar_control_not_proven: supplierPaymentController.fromDate */ },
      error: (error: unknown) => { console.error('supplierPaymentController.fromDate', error); },
    });
    this.supplierPaymentControllerApi.getToDate().subscribe({
      next: (value) => { this.supplierPaymentController.toDate = value; /* TODO(read): scalar_control_not_proven: supplierPaymentController.toDate */ },
      error: (error: unknown) => { console.error('supplierPaymentController.toDate', error); },
    });
    this.supplierPaymentControllerApi.getNetTotal().subscribe({
      next: (value) => { this.supplierPaymentController.netTotal = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.netTotal', error); },
    });
  }

  protected fillDealorPaymentDone(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: supplierPaymentController.fillDealorPaymentDone
    // business logic not yet extracted for fillDealorPaymentDone — see eir::uir's module docs
    console.warn("fillDealorPaymentDone: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillDealorPaymentCanceled(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: supplierPaymentController.fillDealorPaymentCanceled
    // business logic not yet extracted for fillDealorPaymentCanceled — see eir::uir's module docs
    console.warn("fillDealorPaymentCanceled: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
