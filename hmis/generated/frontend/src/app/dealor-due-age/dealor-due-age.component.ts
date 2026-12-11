import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SupplierPaymentControllerApi } from '../api/supplier-payment-controller.api';
import { SupplierPaymentControllerDealorCreditAgeView } from '../api/models';

@Component({
  selector: 'app-dealor-due-age',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <button type="button" (click)="fillPharmacyDueAge()" [disabled]="submitting()">Process Pharmacy Due Age</button>
      <button type="button" (click)="fillStoreDueAge()" [disabled]="submitting()">Process Store Due Age</button>
      <button type="button" (click)="fillPharmacyStoreDueAge()" [disabled]="submitting()">Process All Due Age</button>
      <!-- TODO(widget): p:dataTable bound to supplierPaymentController.dealorCreditAge not emitted: table_attributes_unsupported (filteredValue) -->
    </form>
  `,
})
export class DealorDueAgeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected supplierPaymentController: { dealorCreditAge: SupplierPaymentControllerDealorCreditAgeView[] } = { dealorCreditAge: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly supplierPaymentControllerApi: SupplierPaymentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.supplierPaymentControllerApi.getDealorCreditAge().subscribe({
      next: (value) => { this.supplierPaymentController.dealorCreditAge = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.dealorCreditAge', error); },
    });
  }

  protected fillPharmacyDueAge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.fillPharmacyDueAge().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillPharmacyDueAge', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillStoreDueAge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.fillStoreDueAge().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillStoreDueAge', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillPharmacyStoreDueAge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.supplierPaymentControllerApi.fillPharmacyStoreDueAge().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillPharmacyStoreDueAge', error);
        this.submitting.set(false);
      },
    });
  }
}
