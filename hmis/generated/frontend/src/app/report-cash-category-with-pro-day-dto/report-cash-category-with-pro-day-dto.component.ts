import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { BookKeepingSummeryApi } from '../api/book-keeping-summery.api';
import { SessionControllerApi } from '../api/session-controller.api';
import { BookKeepingSummeryChannelBillsDtoListView, BookKeepingSummeryInwardCollectionsDtoListView, BookKeepingSummeryOpdCashDtoListView, BookKeepingSummeryOpdCreditDtoListView, BookKeepingSummeryPharmacySalesDtoListView, BookKeepingSummeryPharmacyWholeSalesDtoListView } from '../api/models';

@Component({
  selector: 'app-report-cash-category-with-pro-day-dto',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (child:f:passThroughAttribute, inputStyleClass) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (child:f:passThroughAttribute, inputStyleClass) -->
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: widget_attributes_unsupported (child:f:passThroughAttribute) -->
      <button type="button" (click)="createCashCategoryWithProDayDto()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="downloadBookKeepingExcel()" [disabled]="submitting()">Excel</button>
      <button type="button" (click)="downloadBookKeepingPdf()" [disabled]="submitting()">PDF</button>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Total Value</th>
            <th>Bill Count</th>
          </tr>
        </thead>
        <tbody>
          @for (dto of bookKeepingSummery.opdCashDtoList; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.opdCashDtoList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.opdCashDtoList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.opdCashDtoList not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
          @if ((bookKeepingSummery.opdCashDtoList ?? []).length === 0) {
            <tr>
              <td colspan="3">No data available</td>
            </tr>
          }
        </tbody>
      </table>
      <div>
        <!-- TODO(ui_text): output_label_text_not_carried -->
      </div>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Total Value</th>
            <th>Bill Count</th>
          </tr>
        </thead>
        <tbody>
          @for (dto of bookKeepingSummery.opdCreditDtoList; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.opdCreditDtoList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.opdCreditDtoList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.opdCreditDtoList not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
          @if ((bookKeepingSummery.opdCreditDtoList ?? []).length === 0) {
            <tr>
              <td colspan="3">No data available</td>
            </tr>
          }
        </tbody>
      </table>
      <div>
        <!-- TODO(ui_text): output_label_text_not_carried -->
      </div>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Total Value</th>
            <th>Bill Count</th>
          </tr>
        </thead>
        <tbody>
          @for (dto of bookKeepingSummery.pharmacySalesDtoList; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.pharmacySalesDtoList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.pharmacySalesDtoList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.pharmacySalesDtoList not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
          @if ((bookKeepingSummery.pharmacySalesDtoList ?? []).length === 0) {
            <tr>
              <td colspan="3">No data available</td>
            </tr>
          }
        </tbody>
      </table>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Total Value</th>
            <th>Bill Count</th>
          </tr>
        </thead>
        <tbody>
          @for (dto of bookKeepingSummery.pharmacyWholeSalesDtoList; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.pharmacyWholeSalesDtoList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.pharmacyWholeSalesDtoList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.pharmacyWholeSalesDtoList not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
          @if ((bookKeepingSummery.pharmacyWholeSalesDtoList ?? []).length === 0) {
            <tr>
              <td colspan="3">No data available</td>
            </tr>
          }
        </tbody>
      </table>
      <div>
        <!-- TODO(ui_text): output_label_text_not_carried -->
      </div>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Total Value</th>
            <th>Bill Count</th>
          </tr>
        </thead>
        <tbody>
          @for (dto of bookKeepingSummery.channelBillsDtoList; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.channelBillsDtoList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.channelBillsDtoList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.channelBillsDtoList not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
          @if ((bookKeepingSummery.channelBillsDtoList ?? []).length === 0) {
            <tr>
              <td colspan="3">No data available</td>
            </tr>
          }
        </tbody>
      </table>
      <div>
        <!-- TODO(ui_text): output_label_text_not_carried -->
      </div>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Total Value</th>
            <th>Bill Count</th>
          </tr>
        </thead>
        <tbody>
          @for (dto of bookKeepingSummery.inwardCollectionsDtoList; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.inwardCollectionsDtoList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.inwardCollectionsDtoList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to bookKeepingSummery.inwardCollectionsDtoList not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
          @if ((bookKeepingSummery.inwardCollectionsDtoList ?? []).length === 0) {
            <tr>
              <td colspan="3">No data available</td>
            </tr>
          }
        </tbody>
      </table>
      <div>
        <!-- TODO(ui_text): output_label_text_not_carried -->
      </div>
      <!-- TODO(widget): p:dataTable bound to bookKeepingSummery.agentCollections not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bookKeepingSummery.collectingCentreCollections not emitted: endpoint_not_available -->
      <span>{{ displayValues.grandDtoTotal }}</span>
      <!-- TODO(widget): output bound to bookKeepingSummery.institution.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.fromDate }}</span>
      <!-- TODO(widget): output bound to sessionController.loggedUser.webUserPerson.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.toDate }}</span>
      <span>{{ displayValues.currentDate }}</span>
      <!-- TODO(widget): ui:repeat bound to sec.rows not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to sec.bills not emitted: repeat_source_unproven -->
      <span>{{ displayValues.grandDtoTotal }}</span>
      <button type="button" routerLink="/report-cash-category-with-pro-day" [queryParams]="conversation.carried()">report-cash-category-with-pro-day</button>
    </form>
  `,
})
export class ReportCashCategoryWithProDayDtoComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { grandDtoTotal: number; fromDate: string; toDate: string; currentDate: string } = { grandDtoTotal: 0, fromDate: '', toDate: '', currentDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected bookKeepingSummery: { fromDate: string | null; toDate: string | null; grandDtoTotal: number | null; opdCashDtoList: BookKeepingSummeryOpdCashDtoListView[]; opdCreditDtoList: BookKeepingSummeryOpdCreditDtoListView[]; pharmacySalesDtoList: BookKeepingSummeryPharmacySalesDtoListView[]; pharmacyWholeSalesDtoList: BookKeepingSummeryPharmacyWholeSalesDtoListView[]; channelBillsDtoList: BookKeepingSummeryChannelBillsDtoListView[]; inwardCollectionsDtoList: BookKeepingSummeryInwardCollectionsDtoListView[] } = { fromDate: null, toDate: null, grandDtoTotal: null, opdCashDtoList: [], opdCreditDtoList: [], pharmacySalesDtoList: [], pharmacyWholeSalesDtoList: [], channelBillsDtoList: [], inwardCollectionsDtoList: [] };

  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly bookKeepingSummeryApi: BookKeepingSummeryApi,
    private readonly sessionControllerApi: SessionControllerApi,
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
    this.bookKeepingSummeryApi.getGrandDtoTotal().subscribe({
      next: (value) => { this.bookKeepingSummery.grandDtoTotal = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.grandDtoTotal', error); },
    });
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
    this.bookKeepingSummeryApi.getOpdCashDtoList().subscribe({
      next: (value) => { this.bookKeepingSummery.opdCashDtoList = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.opdCashDtoList', error); },
    });
    this.bookKeepingSummeryApi.getOpdCreditDtoList().subscribe({
      next: (value) => { this.bookKeepingSummery.opdCreditDtoList = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.opdCreditDtoList', error); },
    });
    this.bookKeepingSummeryApi.getPharmacySalesDtoList().subscribe({
      next: (value) => { this.bookKeepingSummery.pharmacySalesDtoList = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.pharmacySalesDtoList', error); },
    });
    this.bookKeepingSummeryApi.getPharmacyWholeSalesDtoList().subscribe({
      next: (value) => { this.bookKeepingSummery.pharmacyWholeSalesDtoList = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.pharmacyWholeSalesDtoList', error); },
    });
    this.bookKeepingSummeryApi.getChannelBillsDtoList().subscribe({
      next: (value) => { this.bookKeepingSummery.channelBillsDtoList = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.channelBillsDtoList', error); },
    });
    this.bookKeepingSummeryApi.getInwardCollectionsDtoList().subscribe({
      next: (value) => { this.bookKeepingSummery.inwardCollectionsDtoList = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.inwardCollectionsDtoList', error); },
    });
  }

  protected createCashCategoryWithProDayDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookKeepingSummery.createCashCategoryWithProDayDto
    // business logic not yet extracted for createCashCategoryWithProDayDto — see eir::uir's module docs
    console.warn("createCashCategoryWithProDayDto: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadBookKeepingExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookKeepingSummery.downloadBookKeepingExcel
    // business logic not yet extracted for downloadBookKeepingExcel — see eir::uir's module docs
    console.warn("downloadBookKeepingExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadBookKeepingPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookKeepingSummery.downloadBookKeepingPdf
    // business logic not yet extracted for downloadBookKeepingPdf — see eir::uir's module docs
    console.warn("downloadBookKeepingPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
