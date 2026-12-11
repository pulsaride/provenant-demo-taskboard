import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-all-cashier-summary-preview',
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
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1519')) {
      <!-- TODO(widget): p:dataTable bound to searchController.bundle.reportTemplateRows not emitted: table_attributes_unsupported (column:class, column:rendered) -->
        <table class="mt-3 w-100">
          <tbody>
            <tr>
              <td><span>Collection Total includes: {{ searchController.allCashierCollectionIncludedLabels }}</span></td>
            </tr>
            <tr>
              <td><span>Total NOT included in Collection Total: {{ searchController.allCashierCollectionExcludedLabels }}</span></td>
            </tr>
          </tbody>
        </table>
      }
    </form>
  `,
})
export class AllCashierSummaryPreviewComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected searchController: { allCashierCollectionIncludedLabels: string | null; allCashierCollectionExcludedLabels: string | null } = { allCashierCollectionIncludedLabels: null, allCashierCollectionExcludedLabels: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-cashier-reports-all-cashier-summary-preview-xhtml');
    this.searchControllerApi.getAllCashierCollectionIncludedLabels().subscribe({
      next: (value) => { this.searchController.allCashierCollectionIncludedLabels = value;  },
      error: (error: unknown) => { console.error('searchController.allCashierCollectionIncludedLabels', error); },
    });
    this.searchControllerApi.getAllCashierCollectionExcludedLabels().subscribe({
      next: (value) => { this.searchController.allCashierCollectionExcludedLabels = value;  },
      error: (error: unknown) => { console.error('searchController.allCashierCollectionExcludedLabels', error); },
    });
  }
}
