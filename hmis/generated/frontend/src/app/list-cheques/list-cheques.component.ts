import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PaymentControllerApi } from '../api/payment-controller.api';
import { PaymentControllerListAllChequesRequest, PaymentControllerListChequesRealizedRequest, PaymentControllerListChequesToMarkAsRealizedRequest, PaymentControllerListChequesToPayRequest, PaymentControllerNavigateToPaySelectedChequesRequest } from '../api/models';

@Component({
  selector: 'app-list-cheques',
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
      <label for="fromDate">From Date:</label>
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
      <label for="toDate">To Date:</label>
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
      <button type="button" (click)="listAllCheques()" [disabled]="submitting()">List All Cheques</button>
      <button type="button" (click)="listChequesToPay()" [disabled]="submitting()">List Cheques to Pay</button>
      <button type="button" (click)="listChequesToMarkAsRealized()" [disabled]="submitting()">List Cheques to Realize</button>
      <button type="button" (click)="listChequesRealized()" [disabled]="submitting()">List Realized Cheques</button>
      <button type="button" (click)="navigateToPaySelectedCheques()" [disabled]="submitting()">To Pay Selected Cheques</button>
      <!-- TODO(widget): p:dataTable bound to paymentController.items not emitted: table_attributes_unsupported (column:selectionBox, column:sortBy, filterDelay, lazy, liveScroll, selection, selectionMode, sortMode) -->
    </form>
  `,
})
export class ListChequesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected paymentController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly paymentControllerApi: PaymentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.paymentControllerApi.getFromDate().subscribe({
      next: (value) => { this.paymentController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('paymentController.fromDate', error); },
    });
    this.paymentControllerApi.getToDate().subscribe({
      next: (value) => { this.paymentController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('paymentController.toDate', error); },
    });
  }

  protected listAllCheques(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as PaymentControllerListAllChequesRequest;
    this.paymentControllerApi.listAllCheques(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('listAllCheques', error);
        this.submitting.set(false);
      },
    });
  }

  protected listChequesToPay(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as PaymentControllerListChequesToPayRequest;
    this.paymentControllerApi.listChequesToPay(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('listChequesToPay', error);
        this.submitting.set(false);
      },
    });
  }

  protected listChequesToMarkAsRealized(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as PaymentControllerListChequesToMarkAsRealizedRequest;
    this.paymentControllerApi.listChequesToMarkAsRealized(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('listChequesToMarkAsRealized', error);
        this.submitting.set(false);
      },
    });
  }

  protected listChequesRealized(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as PaymentControllerListChequesRealizedRequest;
    this.paymentControllerApi.listChequesRealized(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('listChequesRealized', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPaySelectedCheques(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/payments/cheque/list_cheques.xhtml)
    // TODO(nav): outcome "/payments/cheque/pay_cheques?faces-redirect=true" -> /pay-cheques; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/payments/cheque/list_cheques.xhtml)
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as PaymentControllerNavigateToPaySelectedChequesRequest;
    this.paymentControllerApi.navigateToPaySelectedCheques(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPaySelectedCheques', error);
        this.submitting.set(false);
      },
    });
  }
}
