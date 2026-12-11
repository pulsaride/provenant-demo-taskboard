import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ItemControllerApi } from '../api/item-controller.api';

@Component({
  selector: 'app-item-fee-list',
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
      <button type="button" (click)="createItemFessForItemsWithoutFee()" [disabled]="submitting()">Add Fees For Selected Items </button>
      <button type="button" (click)="updateSelectedItemFees()" [disabled]="submitting()">Fix Items Totals </button>
      <button type="button" (click)="updateSelectedFeesForDiscountAllow()" [disabled]="submitting()">Fix Discount Allowed Property </button>
      <button type="button" (click)="fetchItemFeeList()" [disabled]="submitting()">Reload Items </button>
      <!-- TODO(widget): p:dataTable bound to itemController.itemFeesList not emitted: table_attributes_unsupported (column:headerText, column:selectionBox, column:sortBy, selectionMode) -->
    </form>
  `,
})
export class ItemFeeListComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}

  protected createItemFessForItemsWithoutFee(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.createItemFessForItemsWithoutFee().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createItemFessForItemsWithoutFee', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateSelectedItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.updateSelectedItemFees().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('updateSelectedItemFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateSelectedFeesForDiscountAllow(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.updateSelectedFeesForDiscountAllow().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('updateSelectedFeesForDiscountAllow', error);
        this.submitting.set(false);
      },
    });
  }

  protected fetchItemFeeList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): return_type_unsupported: itemController.fetchItemFeeList
    // business logic not yet extracted for fetchItemFeeList — see eir::uir's module docs
    console.warn("fetchItemFeeList: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_return_type_not_string (source: src/main/webapp/admin/pricing/item_fee_list.xhtml)
    this.submitting.set(false);
  }
}
