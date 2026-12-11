import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BookKeepingSummeryApi } from '../api/book-keeping-summery.api';
import { BookKeepingSummeryVatTableOpdCreditView } from '../api/models';

@Component({
  selector: 'app-report-credit-category',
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
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="incomeInstitution" type="text" formControlName="incomeInstitution" />
      <!-- TODO(widget-attributes): attributes bound to incomeInstitution not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompany" type="text" formControlName="creditCompany" />
      <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: class, inputStyleClass -->
      <button type="button" (click)="processCreditItems()" [disabled]="submitting()">Process Credit Items</button>
      <button type="button" (click)="processCreditPaidItems()" [disabled]="submitting()">Process Credit Items Paid</button>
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
    </form>
  `,
})
export class ReportCreditCategoryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    institution: [''],
    incomeInstitution: [''],
    creditCompany: [''],
  });


  protected bookKeepingSummery: { fromDate: string | null; toDate: string | null; vatTableOpdCredit: BookKeepingSummeryVatTableOpdCreditView[] } = { fromDate: null, toDate: null, vatTableOpdCredit: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bookKeepingSummeryApi: BookKeepingSummeryApi,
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
    this.bookKeepingSummeryApi.getVatTableOpdCredit().subscribe({
      next: (value) => { this.bookKeepingSummery.vatTableOpdCredit = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.vatTableOpdCredit', error); },
    });
  }

  protected processCreditItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookKeepingSummery.processCreditItems
    // business logic not yet extracted for processCreditItems — see eir::uir's module docs
    console.warn("processCreditItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected processCreditPaidItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookKeepingSummery.processCreditPaidItems
    // business logic not yet extracted for processCreditPaidItems — see eir::uir's module docs
    console.warn("processCreditPaidItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
