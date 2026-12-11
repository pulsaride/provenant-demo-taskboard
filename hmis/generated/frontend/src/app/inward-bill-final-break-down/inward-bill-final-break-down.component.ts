import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BhtSummeryFinalizedControllerApi } from '../api/bht-summery-finalized-controller.api';
import { BhtSummeryFinalizedControllerCreditPaymentView } from '../api/models';

@Component({
  selector: 'app-inward-bill-final-break-down',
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
      <!-- TODO(widget): p:autoComplete bound to patientEncounter not emitted: entity_converter_not_proven:converter_attribute (converter) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.pharmacyItems not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.storeItems not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.paymentBills not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.creditCompanyCommitments not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.creditPayment not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;bhtSummeryFinalizedController.createTablesFinalized()&#125; process=&#64;this update=data) bound to bhtSummeryFinalizedController.patientEncounter: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardBillFinalBreakDownComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected bhtSummeryFinalizedController: { paidbyPatientTotalValue: number | null; creditCompanyCommittedTotal: number | null; creditCompanyCommittedPaidTotal: number | null; creditCompanyPaymentTotal: number | null; creditPayment: BhtSummeryFinalizedControllerCreditPaymentView[] } = { paidbyPatientTotalValue: null, creditCompanyCommittedTotal: null, creditCompanyCommittedPaidTotal: null, creditCompanyPaymentTotal: null, creditPayment: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bhtSummeryFinalizedControllerApi: BhtSummeryFinalizedControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bhtSummeryFinalizedControllerApi.getPaidbyPatientTotalValue().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.paidbyPatientTotalValue = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.paidbyPatientTotalValue', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getCreditCompanyCommittedTotal().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.creditCompanyCommittedTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.creditCompanyCommittedTotal', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getCreditCompanyCommittedPaidTotal().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.creditCompanyCommittedPaidTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.creditCompanyCommittedPaidTotal', error); },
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
}
