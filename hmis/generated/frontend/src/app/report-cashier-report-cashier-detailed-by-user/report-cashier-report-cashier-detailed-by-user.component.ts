import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { ChannelReportControllerApi } from '../api/channel-report-controller.api';
import { ChannelReportControllerChannelSummaryView } from '../api/models';

@Component({
  selector: 'app-report-cashier-report-cashier-detailed-by-user',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createChannelCashierBillList()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <button type="submit" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to channelReportController.billedBillList.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to channelReportController.canceledBillList.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to channelReportController.refundBillList.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <div>
        <label>Channel Cashier Summary</label>
      </div>
      <table>
        <tbody>
          @for (i of channelReportController.channelSummary; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to channelReportController.channelSummary not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to channelReportController.channelSummary not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <span>{{ displayValues.name }}</span>
    </form>
  `,
})
export class ReportCashierReportCashierDetailedByUserComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected channelReportController: { fromDate: string | null; toDate: string | null; channelSummary: ChannelReportControllerChannelSummaryView[] } = { fromDate: null, toDate: null, channelSummary: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly channelReportControllerApi: ChannelReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.channelReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportController.fromDate', error); },
    });
    this.channelReportControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelReportController.toDate', error); },
    });
    this.channelReportControllerApi.getChannelSummary().subscribe({
      next: (value) => { this.channelReportController.channelSummary = value;  },
      error: (error: unknown) => { console.error('channelReportController.channelSummary', error); },
    });
  }

  protected createChannelCashierBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: channelReportController.createChannelCashierBillList
    // business logic not yet extracted for createChannelCashierBillList — see eir::uir's module docs
    console.warn("createChannelCashierBillList: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
