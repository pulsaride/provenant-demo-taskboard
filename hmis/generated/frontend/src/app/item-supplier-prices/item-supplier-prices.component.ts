import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AmpControllerApi } from '../api/amp-controller.api';

@Component({
  selector: 'app-item-supplier-prices',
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
      <button type="button" (click)="fillItemsForItemSupplierPrices()" [disabled]="submitting()">Fill Items </button>
      <button type="button" (click)="fillPricesForItemSupplierPrices()" [disabled]="submitting()">Fill Prices For Items </button>
      <button type="button" (click)="fillSuppliersForItemSupplierPrices()" [disabled]="submitting()">Fill Suppliers For Items </button>
      <!-- TODO(widget): p:dataTable bound to ampController.itemSupplierPrices not emitted: table_attributes_unsupported (column:sortBy) -->
    </form>
  `,
})
export class ItemSupplierPricesComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly ampControllerApi: AmpControllerApi,
  ) {}

  protected fillItemsForItemSupplierPrices(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.ampControllerApi.fillItemsForItemSupplierPrices().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillItemsForItemSupplierPrices', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillPricesForItemSupplierPrices(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.ampControllerApi.fillPricesForItemSupplierPrices().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillPricesForItemSupplierPrices', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillSuppliersForItemSupplierPrices(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.ampControllerApi.fillSuppliersForItemSupplierPrices().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillSuppliersForItemSupplierPrices', error);
        this.submitting.set(false);
      },
    });
  }
}
