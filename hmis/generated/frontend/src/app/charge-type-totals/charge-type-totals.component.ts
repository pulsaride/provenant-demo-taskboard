import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BhtSummeryFinalizedControllerApi } from '../api/bht-summery-finalized-controller.api';
import { BhtSummeryFinalizedControllerChargeTypeTotalsView } from '../api/models';

@Component({
  selector: 'app-charge-type-totals',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <div>
        <label>Charge Type Totals (as on the final bill)</label>
      </div>
      <table>
        <thead>
          <tr>
            <th>Charge Type</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          @for (ct of bhtSummeryFinalizedController.chargeTypeTotals; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to bhtSummeryFinalizedController.chargeTypeTotals not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to bhtSummeryFinalizedController.chargeTypeTotals not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
          @if ((bhtSummeryFinalizedController.chargeTypeTotals ?? []).length === 0) {
            <tr>
              <td colspan="2">No charges</td>
            </tr>
          }
        </tbody>
        <tfoot>
          <tr>
            <td></td>
            <td>
              <label>Discount: </label>
              <span>{{ displayValues.finalBillDiscount }}</span>
              <label> Net: </label>
              <span>{{ displayValues.finalBillNetTotal }}</span>
            </td>
          </tr>
        </tfoot>
      </table>
    </form>
  `,
})
export class ChargeTypeTotalsComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { finalBillDiscount: number; finalBillNetTotal: number } = { finalBillDiscount: 0, finalBillNetTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected bhtSummeryFinalizedController: { finalBillDiscount: number | null; finalBillNetTotal: number | null; chargeTypeTotals: BhtSummeryFinalizedControllerChargeTypeTotalsView[] } = { finalBillDiscount: null, finalBillNetTotal: null, chargeTypeTotals: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bhtSummeryFinalizedControllerApi: BhtSummeryFinalizedControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bhtSummeryFinalizedControllerApi.getFinalBillDiscount().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.finalBillDiscount = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.finalBillDiscount', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getFinalBillNetTotal().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.finalBillNetTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.finalBillNetTotal', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getChargeTypeTotals().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.chargeTypeTotals = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.chargeTypeTotals', error); },
    });
  }
}
