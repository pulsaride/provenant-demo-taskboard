import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BhtSummeryFinalizedControllerApi } from '../api/bht-summery-finalized-controller.api';

@Component({
  selector: 'app-inward-bill-intrim-finalized-error-correction',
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
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Clear</button>
      <!-- TODO(widget): admcc:admission_search bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="calculateService()" [disabled]="submitting()">Calculate</button>
      <button type="button" (click)="updateAllBillItems()" [disabled]="submitting()">Update BillItems</button>
      <button type="button" (click)="updateAllBillFees()" [disabled]="submitting()">Update BillFess</button>
      <span>{{ displayValues.billItemGross }}</span>
      <span>{{ displayValues.billItemMargin }}</span>
      <span>{{ displayValues.billItemDiscount }}</span>
      <span>{{ displayValues.billItemNetValue }}</span>
      <span>{{ displayValues.billFeeGross }}</span>
      <span>{{ displayValues.billFeeMargin }}</span>
      <span>{{ displayValues.billFeeDiscount }}</span>
      <span>{{ displayValues.billFeeNetValue }}</span>
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.billItems not emitted: table_attributes_unsupported (column:headerText, filteredValue, sortBy) -->
      <button type="button" (click)="calculatePharmacy()" [disabled]="submitting()">Calculate</button>
      <span>{{ displayValues.billItemGrossPharmacy }}</span>
      <span>{{ displayValues.billItemMarginPharmacy }}</span>
      <span>{{ displayValues.billItemDiscountPharmacy }}</span>
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.pharmacyItems not emitted: table_attributes_unsupported (column:headerText, sortBy) -->
      <button type="button" (click)="calculateStore()" [disabled]="submitting()">Calculate</button>
      <span>{{ displayValues.billItemGrossPharmacy }}</span>
      <span>{{ displayValues.billItemMarginPharmacy }}</span>
      <span>{{ displayValues.billItemDiscountPharmacy }}</span>
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.storeItems not emitted: table_attributes_unsupported (column:headerText, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.patientItems not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.outSideBills not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.allStaffBillFees not emitted: table_attributes_unsupported (column:headerText, filteredValue) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.assistBillFee not emitted: table_attributes_unsupported (column:headerText, filteredValue) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.paymentBills not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.patientRooms not emitted: endpoint_not_available -->
    </form>
  `,
})
export class InwardBillIntrimFinalizedErrorCorrectionComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { billItemGross: number; billItemMargin: number; billItemDiscount: number; billItemNetValue: number; billFeeGross: number; billFeeMargin: number; billFeeDiscount: number; billFeeNetValue: number; billItemGrossPharmacy: number; billItemMarginPharmacy: number; billItemDiscountPharmacy: number } = { billItemGross: 0, billItemMargin: 0, billItemDiscount: 0, billItemNetValue: 0, billFeeGross: 0, billFeeMargin: 0, billFeeDiscount: 0, billFeeNetValue: 0, billItemGrossPharmacy: 0, billItemMarginPharmacy: 0, billItemDiscountPharmacy: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected bhtSummeryFinalizedController: { billItemGross: number | null; billItemMargin: number | null; billItemDiscount: number | null; billItemNetValue: number | null; billFeeGross: number | null; billFeeMargin: number | null; billFeeDiscount: number | null; billFeeNetValue: number | null; billItemGrossPharmacy: number | null; billItemMarginPharmacy: number | null; billItemDiscountPharmacy: number | null } = { billItemGross: null, billItemMargin: null, billItemDiscount: null, billItemNetValue: null, billFeeGross: null, billFeeMargin: null, billFeeDiscount: null, billFeeNetValue: null, billItemGrossPharmacy: null, billItemMarginPharmacy: null, billItemDiscountPharmacy: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bhtSummeryFinalizedControllerApi: BhtSummeryFinalizedControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bhtSummeryFinalizedControllerApi.getBillItemGross().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.billItemGross = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.billItemGross', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getBillItemMargin().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.billItemMargin = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.billItemMargin', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getBillItemDiscount().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.billItemDiscount = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.billItemDiscount', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getBillItemNetValue().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.billItemNetValue = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.billItemNetValue', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getBillFeeGross().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.billFeeGross = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.billFeeGross', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getBillFeeMargin().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.billFeeMargin = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.billFeeMargin', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getBillFeeDiscount().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.billFeeDiscount = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.billFeeDiscount', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getBillFeeNetValue().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.billFeeNetValue = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.billFeeNetValue', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getBillItemGrossPharmacy().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.billItemGrossPharmacy = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.billItemGrossPharmacy', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getBillItemMarginPharmacy().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.billItemMarginPharmacy = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.billItemMarginPharmacy', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getBillItemDiscountPharmacy().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.billItemDiscountPharmacy = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.billItemDiscountPharmacy', error); },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bhtSummeryFinalizedControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected calculateService(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryFinalizedController.calculateService
    // business logic not yet extracted for calculateService — see eir::uir's module docs
    console.warn("calculateService: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updateAllBillItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryFinalizedController.updateAllBillItems
    // business logic not yet extracted for updateAllBillItems — see eir::uir's module docs
    console.warn("updateAllBillItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updateAllBillFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryFinalizedController.updateAllBillFees
    // business logic not yet extracted for updateAllBillFees — see eir::uir's module docs
    console.warn("updateAllBillFees: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected calculatePharmacy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryFinalizedController.calculatePharmacy
    // business logic not yet extracted for calculatePharmacy — see eir::uir's module docs
    console.warn("calculatePharmacy: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected calculateStore(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryFinalizedController.calculateStore
    // business logic not yet extracted for calculateStore — see eir::uir's module docs
    console.warn("calculateStore: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
