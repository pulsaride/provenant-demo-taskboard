import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ItemControllerApi } from '../api/item-controller.api';
import { ItemControllerAddSessionNumberTypeRequest, ItemControllerMarkSelectedItemsAsDiscountableAtBillingRequest, ItemControllerMarkSelectedItemsAsPrintSessionNumberRequest, ItemControllerMarkSelectedItemsFeesChangableAtBillingRequest, ItemControllerMarkSelectedItemsForPrintSeparateFeesRequest, ItemControllerMarkSelectedItemsForRatesvisibleduringInwardBillingRequest, ItemControllerMarkSelectedItemsForRequestForQuentityRequest, ItemControllerMarkSelectedItemsToAllowCalculatedRequerdRequest, ItemControllerMarkSelectedItemsToAllowPriorityMarkingWhenBillingRequest, ItemControllerMarkSelectedItemsToAllowSnedSMSRequest, ItemControllerUnMarkSelectedItemsForPrintSeparateFeesRequest, ItemControllerUnMarkSelectedItemsForRatesvisibleduringInwardBillingRequest, ItemControllerUnMarkSelectedItemsForRequestForQuentityRequest, ItemControllerUnMarkSelectedItemsToAllowCalculatedRequerdRequest, ItemControllerUnMarkSelectedItemsToAllowPriorityMarkingWhenBillingRequest, ItemControllerUnMarkSelectedItemsToAllowSnedSMSRequest, ItemControllerUnmarkSelectedItemsAsDiscountableAtBillingRequest, ItemControllerUnmarkSelectedItemsAsNotToPrintSessionNumberRequest, ItemControllerUnmarkSelectedItemsFeesChangableAtBillingRequest, ItemControllerUpdateSelectedItemCategoryRequest } from '../api/models';

@Component({
  selector: 'app-multiple-item-edit',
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
      <button type="button" class="ui-button-success" (click)="markSelectedItemsFeesChangableAtBilling()" [disabled]="submitting()">Make Selected Items&#39; Fees Changable at Billing </button>
      <button type="button" class="ui-button-danger" (click)="unmarkSelectedItemsFeesChangableAtBilling()" [disabled]="submitting()">Unmark Selected Items&#39; Fees Changable at Billing </button>
      <button type="button" class="ui-button-success" (click)="markSelectedItemsAsDiscountableAtBilling()" [disabled]="submitting()">Make Selected Items Discountable at Billing </button>
      <button type="button" class="ui-button-danger" (click)="unmarkSelectedItemsAsDiscountableAtBilling()" [disabled]="submitting()">Unmark Selected Items Discountable at Billing </button>
      <button type="button" class="ui-button-success" (click)="markSelectedItemsAsPrintSessionNumber()" [disabled]="submitting()">Make Selected Items To Print Session Numbers </button>
      <button type="button" class="ui-button-danger" (click)="unmarkSelectedItemsAsNotToPrintSessionNumber()" [disabled]="submitting()">Unmark Selected Items Not to Print SessionNumbers </button>
      <button type="button" class="ui-button-success" (click)="markSelectedItemsForPrintSeparateFees()" [disabled]="submitting()">Mark Selected Items for Print Separate Fees </button>
      <button type="button" class="ui-button-danger" (click)="unMarkSelectedItemsForPrintSeparateFees()" [disabled]="submitting()">Unmark Selected Items for Print Separate Fees </button>
      <button type="button" class="ui-button-success" (click)="markSelectedItemsForRequestForQuentity()" [disabled]="submitting()">Mark Selected Items for Request for Quantity </button>
      <button type="button" class="ui-button-danger" (click)="unMarkSelectedItemsForRequestForQuentity()" [disabled]="submitting()">Unmark Selected Items for Request for Quantity </button>
      <button type="button" class="ui-button-success" (click)="markSelectedItemsForRatesvisibleduringInwardBilling()" [disabled]="submitting()">Mark Selected Items for Rates visible during Inward Billing </button>
      <button type="button" class="ui-button-danger" (click)="unMarkSelectedItemsForRatesvisibleduringInwardBilling()" [disabled]="submitting()">Unmark Selected Items for Rates visible during Inward Billing </button>
      <button type="button" class="ui-button-success" (click)="markSelectedItemsToAllowPriorityMarkingWhenBilling()" [disabled]="submitting()">Mark selected items to allow priority marking when billing. </button>
      <button type="button" class="ui-button-danger" (click)="unMarkSelectedItemsToAllowPriorityMarkingWhenBilling()" [disabled]="submitting()">Unmark selected items to allow priority marking when billing. </button>
      <button type="button" class="ui-button-success" (click)="markSelectedItemsToAllowSnedSMS()" [disabled]="submitting()">Mark selected items allow to Send SMS. </button>
      <button type="button" class="ui-button-danger" (click)="unMarkSelectedItemsToAllowSnedSMS()" [disabled]="submitting()">Unmark selected items allow to Send SMS </button>
      <button type="button" class="ui-button-success" (click)="markSelectedItemsToAllowCalculatedRequerd()" [disabled]="submitting()">Mark selected items allow to Calculated Requerd. </button>
      <button type="button" class="ui-button-danger" (click)="unMarkSelectedItemsToAllowCalculatedRequerd()" [disabled]="submitting()">Unmark selected items allow to Calculated Requerd. </button>
      <button type="button" class="ui-button-danger" (click)="addSessionNumberType()" [disabled]="submitting()">Add Session Number Type </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="selectedCategory" formControlName="selectedCategory">
        <option [ngValue]="null">Please select a category</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to selectedCategory not reproduced: class, filter, filterMatchMode -->
      <button type="button" class="ui-button-success" (click)="updateSelectedItemCategory()" [disabled]="submitting()">Update Selected Item Category </button>
      <!-- TODO(widget): p:dataTable bound to itemController.items not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:selectionBox, column:sortBy, selection, selectionMode) -->
    </form>
  `,
})
export class MultipleItemEditComponent {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<InvestigationCategory>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    selectedCategory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}

  protected markSelectedItemsFeesChangableAtBilling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerMarkSelectedItemsFeesChangableAtBillingRequest;
    this.itemControllerApi.markSelectedItemsFeesChangableAtBilling(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markSelectedItemsFeesChangableAtBilling', error);
        this.submitting.set(false);
      },
    });
  }

  protected unmarkSelectedItemsFeesChangableAtBilling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerUnmarkSelectedItemsFeesChangableAtBillingRequest;
    this.itemControllerApi.unmarkSelectedItemsFeesChangableAtBilling(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('unmarkSelectedItemsFeesChangableAtBilling', error);
        this.submitting.set(false);
      },
    });
  }

  protected markSelectedItemsAsDiscountableAtBilling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerMarkSelectedItemsAsDiscountableAtBillingRequest;
    this.itemControllerApi.markSelectedItemsAsDiscountableAtBilling(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markSelectedItemsAsDiscountableAtBilling', error);
        this.submitting.set(false);
      },
    });
  }

  protected unmarkSelectedItemsAsDiscountableAtBilling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerUnmarkSelectedItemsAsDiscountableAtBillingRequest;
    this.itemControllerApi.unmarkSelectedItemsAsDiscountableAtBilling(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('unmarkSelectedItemsAsDiscountableAtBilling', error);
        this.submitting.set(false);
      },
    });
  }

  protected markSelectedItemsAsPrintSessionNumber(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerMarkSelectedItemsAsPrintSessionNumberRequest;
    this.itemControllerApi.markSelectedItemsAsPrintSessionNumber(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markSelectedItemsAsPrintSessionNumber', error);
        this.submitting.set(false);
      },
    });
  }

  protected unmarkSelectedItemsAsNotToPrintSessionNumber(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerUnmarkSelectedItemsAsNotToPrintSessionNumberRequest;
    this.itemControllerApi.unmarkSelectedItemsAsNotToPrintSessionNumber(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('unmarkSelectedItemsAsNotToPrintSessionNumber', error);
        this.submitting.set(false);
      },
    });
  }

  protected markSelectedItemsForPrintSeparateFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerMarkSelectedItemsForPrintSeparateFeesRequest;
    this.itemControllerApi.markSelectedItemsForPrintSeparateFees(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markSelectedItemsForPrintSeparateFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected unMarkSelectedItemsForPrintSeparateFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerUnMarkSelectedItemsForPrintSeparateFeesRequest;
    this.itemControllerApi.unMarkSelectedItemsForPrintSeparateFees(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('unMarkSelectedItemsForPrintSeparateFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected markSelectedItemsForRequestForQuentity(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerMarkSelectedItemsForRequestForQuentityRequest;
    this.itemControllerApi.markSelectedItemsForRequestForQuentity(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markSelectedItemsForRequestForQuentity', error);
        this.submitting.set(false);
      },
    });
  }

  protected unMarkSelectedItemsForRequestForQuentity(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerUnMarkSelectedItemsForRequestForQuentityRequest;
    this.itemControllerApi.unMarkSelectedItemsForRequestForQuentity(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('unMarkSelectedItemsForRequestForQuentity', error);
        this.submitting.set(false);
      },
    });
  }

  protected markSelectedItemsForRatesvisibleduringInwardBilling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerMarkSelectedItemsForRatesvisibleduringInwardBillingRequest;
    this.itemControllerApi.markSelectedItemsForRatesvisibleduringInwardBilling(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markSelectedItemsForRatesvisibleduringInwardBilling', error);
        this.submitting.set(false);
      },
    });
  }

  protected unMarkSelectedItemsForRatesvisibleduringInwardBilling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerUnMarkSelectedItemsForRatesvisibleduringInwardBillingRequest;
    this.itemControllerApi.unMarkSelectedItemsForRatesvisibleduringInwardBilling(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('unMarkSelectedItemsForRatesvisibleduringInwardBilling', error);
        this.submitting.set(false);
      },
    });
  }

  protected markSelectedItemsToAllowPriorityMarkingWhenBilling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerMarkSelectedItemsToAllowPriorityMarkingWhenBillingRequest;
    this.itemControllerApi.markSelectedItemsToAllowPriorityMarkingWhenBilling(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markSelectedItemsToAllowPriorityMarkingWhenBilling', error);
        this.submitting.set(false);
      },
    });
  }

  protected unMarkSelectedItemsToAllowPriorityMarkingWhenBilling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerUnMarkSelectedItemsToAllowPriorityMarkingWhenBillingRequest;
    this.itemControllerApi.unMarkSelectedItemsToAllowPriorityMarkingWhenBilling(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('unMarkSelectedItemsToAllowPriorityMarkingWhenBilling', error);
        this.submitting.set(false);
      },
    });
  }

  protected markSelectedItemsToAllowSnedSMS(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerMarkSelectedItemsToAllowSnedSMSRequest;
    this.itemControllerApi.markSelectedItemsToAllowSnedSMS(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markSelectedItemsToAllowSnedSMS', error);
        this.submitting.set(false);
      },
    });
  }

  protected unMarkSelectedItemsToAllowSnedSMS(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerUnMarkSelectedItemsToAllowSnedSMSRequest;
    this.itemControllerApi.unMarkSelectedItemsToAllowSnedSMS(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('unMarkSelectedItemsToAllowSnedSMS', error);
        this.submitting.set(false);
      },
    });
  }

  protected markSelectedItemsToAllowCalculatedRequerd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerMarkSelectedItemsToAllowCalculatedRequerdRequest;
    this.itemControllerApi.markSelectedItemsToAllowCalculatedRequerd(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markSelectedItemsToAllowCalculatedRequerd', error);
        this.submitting.set(false);
      },
    });
  }

  protected unMarkSelectedItemsToAllowCalculatedRequerd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerUnMarkSelectedItemsToAllowCalculatedRequerdRequest;
    this.itemControllerApi.unMarkSelectedItemsToAllowCalculatedRequerd(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('unMarkSelectedItemsToAllowCalculatedRequerd', error);
        this.submitting.set(false);
      },
    });
  }

  protected addSessionNumberType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerAddSessionNumberTypeRequest;
    this.itemControllerApi.addSessionNumberType(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('addSessionNumberType', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateSelectedItemCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCategory: this.form.getRawValue().selectedCategory } as unknown as ItemControllerUpdateSelectedItemCategoryRequest;
    this.itemControllerApi.updateSelectedItemCategory(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('updateSelectedItemCategory', error);
        this.submitting.set(false);
      },
    });
  }
}
