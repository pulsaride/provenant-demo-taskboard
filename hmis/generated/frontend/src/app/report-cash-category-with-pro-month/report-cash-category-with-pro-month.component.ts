import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { BookKeepingSummeryApi } from '../api/book-keeping-summery.api';
import { CashSummeryControllerExcel1Api } from '../api/cash-summery-controller-excel1.api';
import { BookKeepingSummeryCollections2HosView, BookKeepingSummeryFinalValuesView, BookKeepingSummeryVatTableOpdCashView, BookKeepingSummeryVatTableOpdCreditView, CashSummeryControllerExcel1BankingDataView } from '../api/models';

@Component({
  selector: 'app-report-cash-category-with-pro-month',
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass, validation_message:requiredMessage -->
      <button type="button" (click)="createCashCategoryWithProMonth()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="createCashCategoryWithProMonth2()" [disabled]="submitting()">Process OPD Done Only</button>
      <table>
        <tbody>
          @for (sm of bookKeepingSummery.vatTableOpdCash; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.vatTableOpdCash not emitted: not_modelled_in_repeat -->
              </td>
              <td>
              </td>
              <td>
              </td>
              <td>
              </td>
              <td>
              </td>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.vatTableOpdCash not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <table>
        <tbody>
          @for (sm of bookKeepingSummery.vatTableOpdCredit; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.vatTableOpdCredit not emitted: not_modelled_in_repeat -->
              </td>
              <td>
              </td>
              <td>
              </td>
              <td>
              </td>
              <td>
              </td>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.vatTableOpdCredit not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <table>
        <tbody>
          @for (sm of bookKeepingSummery.collections2Hos; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.collections2Hos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.collections2Hos not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <table>
        <tbody>
          @for (s of bookKeepingSummery.finalValues; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.finalValues not emitted: not_modelled_in_repeat -->
              </td>
              <td>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): element bound to bookKeepingSummery.finalValues not emitted: not_modelled_in_repeat -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <div>
        <label>Bank Deposit</label>
      </div>
      <table>
        <tbody>
          @for (b of cashSummeryControllerExcel1.bankingData; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to cashSummeryControllerExcel1.bankingData not emitted: not_modelled_in_repeat -->
              </td>
              <td>
                  <label>.......................</label>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </form>
  `,
})
export class ReportCashCategoryWithProMonthComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    institution: ['', [Validators.required]],
  });


  protected bookKeepingSummery: { fromDate: string | null; toDate: string | null; vatTableOpdCash: BookKeepingSummeryVatTableOpdCashView[]; vatTableOpdCredit: BookKeepingSummeryVatTableOpdCreditView[]; collections2Hos: BookKeepingSummeryCollections2HosView[]; finalValues: BookKeepingSummeryFinalValuesView[] } = { fromDate: null, toDate: null, vatTableOpdCash: [], vatTableOpdCredit: [], collections2Hos: [], finalValues: [] };

  protected cashSummeryControllerExcel1: { bankingData: CashSummeryControllerExcel1BankingDataView[] } = { bankingData: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bookKeepingSummeryApi: BookKeepingSummeryApi,
    private readonly cashSummeryControllerExcel1Api: CashSummeryControllerExcel1Api,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bookKeepingSummeryApi.getFromDate().subscribe({
      next: (value) => { this.bookKeepingSummery.fromDate = value; /* TODO(read): scalar_control_not_proven: bookKeepingSummery.fromDate */ },
      error: (error: unknown) => { console.error('bookKeepingSummery.fromDate', error); },
    });
    this.bookKeepingSummeryApi.getToDate().subscribe({
      next: (value) => { this.bookKeepingSummery.toDate = value; /* TODO(read): scalar_control_not_proven: bookKeepingSummery.toDate */ },
      error: (error: unknown) => { console.error('bookKeepingSummery.toDate', error); },
    });
    this.bookKeepingSummeryApi.getVatTableOpdCash().subscribe({
      next: (value) => { this.bookKeepingSummery.vatTableOpdCash = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.vatTableOpdCash', error); },
    });
    this.bookKeepingSummeryApi.getVatTableOpdCredit().subscribe({
      next: (value) => { this.bookKeepingSummery.vatTableOpdCredit = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.vatTableOpdCredit', error); },
    });
    this.bookKeepingSummeryApi.getCollections2Hos().subscribe({
      next: (value) => { this.bookKeepingSummery.collections2Hos = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.collections2Hos', error); },
    });
    this.bookKeepingSummeryApi.getFinalValues().subscribe({
      next: (value) => { this.bookKeepingSummery.finalValues = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.finalValues', error); },
    });
    this.cashSummeryControllerExcel1Api.getBankingData().subscribe({
      next: (value) => { this.cashSummeryControllerExcel1.bankingData = value;  },
      error: (error: unknown) => { console.error('cashSummeryControllerExcel1.bankingData', error); },
    });
  }

  protected createCashCategoryWithProMonth(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookKeepingSummery.createCashCategoryWithProMonth
    // business logic not yet extracted for createCashCategoryWithProMonth — see eir::uir's module docs
    console.warn("createCashCategoryWithProMonth: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createCashCategoryWithProMonth2(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookKeepingSummery.createCashCategoryWithProMonth2
    // business logic not yet extracted for createCashCategoryWithProMonth2 — see eir::uir's module docs
    console.warn("createCashCategoryWithProMonth2: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
