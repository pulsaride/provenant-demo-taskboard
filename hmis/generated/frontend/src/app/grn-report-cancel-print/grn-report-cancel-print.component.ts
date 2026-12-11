import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';

@Component({
  selector: 'app-grn-report-cancel-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateBackToGeneratedGrnDetailedRportTable()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Back </button>
      <!-- TODO(widget): ui:repeat bound to pharmacyController.bills not emitted: endpoint_not_available -->
      <span>{{ displayValues.totalPurchase }}</span>
      <span>{{ displayValues.totalSaleValue }}</span>
    </form>
  `,
})
export class GrnReportCancelPrintComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalPurchase: number; totalSaleValue: number } = { totalPurchase: 0, totalSaleValue: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyController: { totalPurchase: number | null; totalSaleValue: number | null } = { totalPurchase: null, totalSaleValue: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly pharmacyControllerApi: PharmacyControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyControllerApi.getTotalPurchase().subscribe({
      next: (value) => { this.pharmacyController.totalPurchase = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalPurchase', error); },
    });
    this.pharmacyControllerApi.getTotalSaleValue().subscribe({
      next: (value) => { this.pharmacyController.totalSaleValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalSaleValue', error); },
    });
  }

  protected navigateBackToGeneratedGrnDetailedRportTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateBackToGeneratedGrnDetailedRportTable().subscribe({
      next: () => {
        void this.router.navigateByUrl('/grn-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateBackToGeneratedGrnDetailedRportTable', error);
        this.submitting.set(false);
      },
    });
  }
}
