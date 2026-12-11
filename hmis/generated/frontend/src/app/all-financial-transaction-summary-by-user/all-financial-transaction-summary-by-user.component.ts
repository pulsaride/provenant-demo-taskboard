import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SearchControllerApi } from '../api/search-controller.api';
import { WebUserControllerApi } from '../api/web-user-controller.api';

@Component({
  selector: 'app-all-financial-transaction-summary-by-user',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processAllFinancialTransactionalSummary()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="webUser" formControlName="webUser">
        <option [ngValue]="null">Select a user</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to webUser not reproduced: class, filter -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to searchController.billSummaryRows not emitted: endpoint_not_available -->
    </form>
  `,
})
export class AllFinancialTransactionSummaryByUserComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    webUser: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected searchController: { fromDate: string | null; toDate: string | null; grossTotal: number | null; discount: number | null; netTotal: number | null } = { fromDate: null, toDate: null, grossTotal: null, discount: null, netTotal: null };

  protected webUserController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly webUserControllerApi: WebUserControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; /* TODO(read): scalar_control_not_proven: searchController.fromDate */ },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; /* TODO(read): scalar_control_not_proven: searchController.toDate */ },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.webUserControllerApi.getItems().subscribe({
      next: (value) => { this.webUserController.items = value;  },
      error: (error: unknown) => { console.error('webUserController.items', error); },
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
    this.webUserControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('webUserController.items items', error); },
    });
  }

  protected processAllFinancialTransactionalSummary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.processAllFinancialTransactionalSummary
    // business logic not yet extracted for processAllFinancialTransactionalSummary — see eir::uir's module docs
    console.warn("processAllFinancialTransactionalSummary: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
