import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SearchControllerApi } from '../api/search-controller.api';
import { PaymentMethod, SearchControllerProcessAllFinancialTransactionalSummarybySingleUserByIdsRequest } from '../api/models';

@Component({
  selector: 'app-cashier-shift-end-summary-breakdown',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processAllFinancialTransactionalSummarybySingleUserByIds()" data-legacy-body>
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
      <span>{{ displayValues.nameWithTitle }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="startBillId" type="text" formControlName="startBillId" class="w-100 mx-4" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="endBillId" type="text" formControlName="endBillId" class="w-100 mx-4" />
      <!-- TODO(widget): p:selectCheckboxMenu bound to paymentMethods not emitted: widget_not_proven -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to searchController.billSummaryRows not emitted: endpoint_not_available -->
    </form>
  `,
})
export class CashierShiftEndSummaryBreakdownComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string } = { nameWithTitle: '' };
  protected readonly form = this.fb.nonNullable.group({
    startBillId: [0],
    endBillId: [0],
  });


  protected searchController: { startBillId: number | null; endBillId: number | null; paymentMethods: PaymentMethod[]; totalBillCount: number | null; grossTotal: number | null; discount: number | null; netTotal: number | null } = { startBillId: null, endBillId: null, paymentMethods: [], totalBillCount: null, grossTotal: null, discount: null, netTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.searchControllerApi.getStartBillId().subscribe({
      next: (value) => { this.searchController.startBillId = value; /* TODO(read): scalar_control_not_proven: searchController.startBillId */ },
      error: (error: unknown) => { console.error('searchController.startBillId', error); },
    });
    this.searchControllerApi.getEndBillId().subscribe({
      next: (value) => { this.searchController.endBillId = value; /* TODO(read): scalar_control_not_proven: searchController.endBillId */ },
      error: (error: unknown) => { console.error('searchController.endBillId', error); },
    });
    this.searchControllerApi.getPaymentMethods().subscribe({
      next: (value) => { this.searchController.paymentMethods = value;  },
      error: (error: unknown) => { console.error('searchController.paymentMethods', error); },
    });
    this.searchControllerApi.getTotalBillCount().subscribe({
      next: (value) => { this.searchController.totalBillCount = value;  },
      error: (error: unknown) => { console.error('searchController.totalBillCount', error); },
    });
    this.searchControllerApi.getGrossTotal().subscribe({
      next: (value) => { this.searchController.grossTotal = value;  },
      error: (error: unknown) => { console.error('searchController.grossTotal', error); },
    });
    this.searchControllerApi.getDiscount().subscribe({
      next: (value) => { this.searchController.discount = value;  },
      error: (error: unknown) => { console.error('searchController.discount', error); },
    });
    this.searchControllerApi.getNetTotal().subscribe({
      next: (value) => { this.searchController.netTotal = value;  },
      error: (error: unknown) => { console.error('searchController.netTotal', error); },
    });
  }

  protected processAllFinancialTransactionalSummarybySingleUserByIds(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { endBillId: this.form.getRawValue().endBillId, startBillId: this.form.getRawValue().startBillId } as unknown as SearchControllerProcessAllFinancialTransactionalSummarybySingleUserByIdsRequest;
    this.searchControllerApi.processAllFinancialTransactionalSummarybySingleUserByIds(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('processAllFinancialTransactionalSummarybySingleUserByIds', error);
        this.submitting.set(false);
      },
    });
  }
}
