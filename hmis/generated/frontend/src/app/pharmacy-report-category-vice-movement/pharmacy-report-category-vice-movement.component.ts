import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PharmacySaleReportControllerApi } from '../api/pharmacy-sale-report-controller.api';
import { PharmacySaleReportControllerCategoryMovementReportDtosView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-category-vice-movement',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createCategoryMovementReportNew()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(widget): p:autoComplete bound to category not emitted: entity_converter_not_proven:source_shape (rendered) -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <div>
        <label>CATEGORY - WISE MOVEMENT REPORT</label>
        &#160;
        <label>From</label>
        &#160;
        <span>{{ displayValues.name }}</span>
        &#160;
        <label>From Date : </label>
        <span>{{ displayValues.fromDate }}</span>
        <label class="mx-2"> To Date :</label>
        <span>{{ displayValues.toDate }}</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>Serial</th>
            <th>Item</th>
            <th>Code</th>
            <th>Type</th>
            <th>Quantity</th>
            <th>Opd Sale</th>
            <th>Wholesale</th>
            <th>Inward Issue</th>
            <th>Department Issue</th>
            <th>Total</th>
            <th>Purchase Value</th>
            <th>Margin</th>
            <th>Disposal Quantity</th>
            <th>Disposal (Purchase Value)</th>
            <th>Transfer Receive (Purchase Value)</th>
          </tr>
        </thead>
        <tbody>
          @for (i of pharmacySaleReportController.categoryMovementReportDtos; track $index) {
            <tr>
              <td>
                  <!-- TODO(ui_text): output_label_text_not_carried -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacySaleReportController.categoryMovementReportDtos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacySaleReportController.categoryMovementReportDtos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacySaleReportController.categoryMovementReportDtos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacySaleReportController.categoryMovementReportDtos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacySaleReportController.categoryMovementReportDtos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacySaleReportController.categoryMovementReportDtos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacySaleReportController.categoryMovementReportDtos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacySaleReportController.categoryMovementReportDtos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacySaleReportController.categoryMovementReportDtos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacySaleReportController.categoryMovementReportDtos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacySaleReportController.categoryMovementReportDtos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacySaleReportController.categoryMovementReportDtos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacySaleReportController.categoryMovementReportDtos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to pharmacySaleReportController.categoryMovementReportDtos not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
        <tfoot>
          <tr>
            <td></td>
            <td></td>
            <td></td>
            <td>
              <label>Net</label>
            </td>
            <td>
              <span>{{ displayValues.totalQty }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalOpdSale }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalWholesale }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalInwardIssue }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalDepartmentIssue }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalTatalValue }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalPurchaseValue }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalMargineValue }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalDisposalQty }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalDisposal }}</span>
            </td>
            <td>
              <span>{{ displayValues.totalTransferReceive }}</span>
            </td>
          </tr>
        </tfoot>
      </table>
    </form>
  `,
})
export class PharmacyReportCategoryViceMovementComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string; totalQty: number; totalOpdSale: number; totalWholesale: number; totalInwardIssue: number; totalDepartmentIssue: number; totalTatalValue: number; totalPurchaseValue: number; totalMargineValue: number; totalDisposalQty: number; totalDisposal: number; totalTransferReceive: number } = { name: '', fromDate: '', toDate: '', totalQty: 0, totalOpdSale: 0, totalWholesale: 0, totalInwardIssue: 0, totalDepartmentIssue: 0, totalTatalValue: 0, totalPurchaseValue: 0, totalMargineValue: 0, totalDisposalQty: 0, totalDisposal: 0, totalTransferReceive: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected pharmacySaleReportController: { fromDate: string | null; toDate: string | null; totalQty: number | null; totalOpdSale: number | null; totalWholesale: number | null; totalInwardIssue: number | null; totalDepartmentIssue: number | null; totalTatalValue: number | null; totalPurchaseValue: number | null; totalMargineValue: number | null; totalDisposalQty: number | null; totalDisposal: number | null; totalTransferReceive: number | null; categoryMovementReportDtos: PharmacySaleReportControllerCategoryMovementReportDtosView[] } = { fromDate: null, toDate: null, totalQty: null, totalOpdSale: null, totalWholesale: null, totalInwardIssue: null, totalDepartmentIssue: null, totalTatalValue: null, totalPurchaseValue: null, totalMargineValue: null, totalDisposalQty: null, totalDisposal: null, totalTransferReceive: null, categoryMovementReportDtos: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacySaleReportControllerApi: PharmacySaleReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacySaleReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacySaleReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySaleReportController.fromDate', error); },
    });
    this.pharmacySaleReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacySaleReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySaleReportController.toDate', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalQty().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalQty = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalQty', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalOpdSale().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalOpdSale = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalOpdSale', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalWholesale().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalWholesale = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalWholesale', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalInwardIssue().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalInwardIssue = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalInwardIssue', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalDepartmentIssue().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalDepartmentIssue = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalDepartmentIssue', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalTatalValue().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalTatalValue = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalTatalValue', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPurchaseValue().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPurchaseValue = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPurchaseValue', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalMargineValue().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalMargineValue = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalMargineValue', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalDisposalQty().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalDisposalQty = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalDisposalQty', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalDisposal().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalDisposal = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalDisposal', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalTransferReceive().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalTransferReceive = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalTransferReceive', error); },
    });
    this.pharmacySaleReportControllerApi.getCategoryMovementReportDtos().subscribe({
      next: (value) => { this.pharmacySaleReportController.categoryMovementReportDtos = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.categoryMovementReportDtos', error); },
    });
  }

  protected createCategoryMovementReportNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: pharmacySaleReportController.createCategoryMovementReportNew
    // business logic not yet extracted for createCategoryMovementReportNew — see eir::uir's module docs
    console.warn("createCategoryMovementReportNew: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
