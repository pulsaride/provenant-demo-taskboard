import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PharmacyErrorCheckingApi } from '../api/pharmacy-error-checking.api';
import { PharmacyErrorCheckingBinCardEntriesView } from '../api/models';

@Component({
  selector: 'app-bin-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processBinCard()" data-legacy-body>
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
      <button type="submit" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:dataTable bound to pharmacyErrorChecking.binCardEntries not emitted: table_attributes_unsupported (column:class, column:rendered) -->
    </form>
  `,
})
export class BinCardComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyErrorChecking: { fromDate: string | null; toDate: string | null; binCardEntries: PharmacyErrorCheckingBinCardEntriesView[] } = { fromDate: null, toDate: null, binCardEntries: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacyErrorCheckingApi: PharmacyErrorCheckingApi,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToViewStockHistoryById(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/bin_card.xhtml)
  // TODO(nav): outcome "/analytics/pharmacy/stock_history?faces-redirect=true" -> /stock-history; action method navigateToViewStockHistoryById(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/bin_card.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyErrorCheckingApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyErrorChecking.fromDate = value; /* TODO(read): scalar_control_not_proven: pharmacyErrorChecking.fromDate */ },
      error: (error: unknown) => { console.error('pharmacyErrorChecking.fromDate', error); },
    });
    this.pharmacyErrorCheckingApi.getToDate().subscribe({
      next: (value) => { this.pharmacyErrorChecking.toDate = value; /* TODO(read): scalar_control_not_proven: pharmacyErrorChecking.toDate */ },
      error: (error: unknown) => { console.error('pharmacyErrorChecking.toDate', error); },
    });
    this.pharmacyErrorCheckingApi.getBinCardEntries().subscribe({
      next: (value) => { this.pharmacyErrorChecking.binCardEntries = value;  },
      error: (error: unknown) => { console.error('pharmacyErrorChecking.binCardEntries', error); },
    });
  }

  protected processBinCard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyErrorChecking.processBinCard
    // business logic not yet extracted for processBinCard — see eir::uir's module docs
    console.warn("processBinCard: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
