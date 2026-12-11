import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BhtSummeryFinalizedControllerApi } from '../api/bht-summery-finalized-controller.api';
import { BhtSummeryFinalizedControllerCreditPaymentView } from '../api/models';

@Component({
  selector: 'app-inward-bill-intrim-finalized',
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
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Clear</button>
      <!-- TODO(widget): admcc:admission_search bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="createTablesFinalized()" [disabled]="submitting()">Display </button>
      <span>{{ displayValues.total }}</span>
      <span>{{ displayValues.discount }}</span>
      <span>{{ displayValues.netTotal }}</span>
      <span>{{ displayValues.patientPaidAmount }}</span>
      <span>{{ displayValues.ccPaidAmount }}</span>
      <span>{{ displayValues.creditUsedAmount }}</span>
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.patientRooms not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.patientItems not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.billItems not emitted: table_attributes_unsupported (column:headerText, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.billFees not emitted: table_attributes_unsupported (column:headerText, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.storeItems not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.pharmacyItems not emitted: table_attributes_unsupported (column:headerText, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.outSideBills not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.allStaffBillFees not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.assistBillFee not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.paymentBills not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.creditPayment not emitted: table_attributes_unsupported (column:headerText) -->
      <button type="button" routerLink="/credit-inward-due-age-credit-company-detail">credit-inward-due-age-credit-company-detail</button>
    </form>
  `,
})
export class InwardBillIntrimFinalizedComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; discount: number; netTotal: number; patientPaidAmount: number; ccPaidAmount: number; creditUsedAmount: number } = { total: 0, discount: 0, netTotal: 0, patientPaidAmount: 0, ccPaidAmount: 0, creditUsedAmount: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected bhtSummeryFinalizedController: { patientPaidAmount: number | null; ccPaidAmount: number | null; paidbyPatientTotalValue: number | null; creditCompanyPaymentTotal: number | null; creditPayment: BhtSummeryFinalizedControllerCreditPaymentView[] } = { patientPaidAmount: null, ccPaidAmount: null, paidbyPatientTotalValue: null, creditCompanyPaymentTotal: null, creditPayment: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bhtSummeryFinalizedControllerApi: BhtSummeryFinalizedControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bhtSummeryFinalizedControllerApi.getPatientPaidAmount().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.patientPaidAmount = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.patientPaidAmount', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getCcPaidAmount().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.ccPaidAmount = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.ccPaidAmount', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getPaidbyPatientTotalValue().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.paidbyPatientTotalValue = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.paidbyPatientTotalValue', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getCreditCompanyPaymentTotal().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.creditCompanyPaymentTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.creditCompanyPaymentTotal', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getCreditPayment().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.creditPayment = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.creditPayment', error); },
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

  protected createTablesFinalized(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bhtSummeryFinalizedControllerApi.createTablesFinalized().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createTablesFinalized', error);
        this.submitting.set(false);
      },
    });
  }
}
