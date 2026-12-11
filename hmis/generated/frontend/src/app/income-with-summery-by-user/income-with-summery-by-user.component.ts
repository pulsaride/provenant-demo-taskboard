import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { ChannelReportControllerApi } from '../api/channel-report-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { WebUserControllerApi } from '../api/web-user-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-income-with-summery-by-user',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="fetchChannelIncomeSummeryByUserWise()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1527')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Income By User for Bookings</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-12">
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <div class="form-group fp-label">
                  <span class="fa"></span>
                  <div class="fp-label-text"><label>From</label></div>
                </div>
                <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showButtonBar, showTime, timeInput) -->
                <div class="form-group fp-label">
                  <span class="fa"></span>
                  <div class="fp-label-text"><label>To</label></div>
                </div>
                <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showButtonBar, showTime, timeInput) -->
                <div class="form-group fp-label">
                  <span class="fa"></span>
                  <div class="fp-label-text"><label>Institution</label></div>
                </div>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="institution" formControlName="institution" (change)="ajax_institution_change()">
                  <option [ngValue]="null">All Institutions</option>
                  @for (item of institutionForChannelReportsOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter -->
                <div class="form-group fp-label">
                  <span class="fa-solid"></span>
                  <div class="fp-label-text"><label>Report Status</label></div>
                </div>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="reportStatus" formControlName="reportStatus">
                  <option value="Summery">Summary View</option>
                  <option value="Details">Details View</option>
                </select>
                <div class="form-group fp-label">
                  <span class="fa"></span>
                  <div class="fp-label-text"><label>User</label></div>
                </div>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="webUser" formControlName="webUser">
                  <option [ngValue]="null">All Users</option>
                  @for (item of itemsOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to webUser not reproduced: filter -->
                <div class="form-group fp-label">
                  <span class="fa"></span>
                  <div class="fp-label-text"><label>Category</label></div>
                </div>
                <!-- TODO(widget): p:selectCheckboxMenu bound to categoryList not emitted: widget_not_proven -->
                <div class="form-group"><label class="mx-3">Payment Method</label></div>
                <!-- TODO(widget): p:selectCheckboxMenu bound to paymentMethods not emitted: widget_not_proven -->
              </div>
            </div>
            <div class="d-flex align-items-center my-2">
              <button type="submit" [disabled]="submitting()">Process</button>
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(widget): p:fileDownload bound to channelIncomeDailySummaryReportAsPdf not emitted: widget_not_proven -->
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(widget): p:fileDownload bound to channelIncomeDailySummaryReportAsExcel not emitted: widget_not_proven -->
            </div>
            <div class="ui-panel">
              <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to channelReportController.wrapperDto.incomeDtos not emitted: table_attributes_unsupported (expandedRow) -->
                <hr>
      <!-- TODO(widget): p:dataTable bound to channelReportController.wrapperDto.summeryDtos not emitted: table_attributes_unsupported (columns, expandedRow) -->
                <br>
                <table style="width: 100%; border-collapse: collapse; font-weight: bold; font-size: 14px; text-align: left;">
                  <div style="font-weight: bold" class="text-center">
                    <span>{{ displayValues.name }}</span>
                    <br>
                    <label>Channeling Income Summery Report</label>
                  </div>
                  <hr>
                  <div class="d-flex align-item-center justify-content-between" style="font-weight: bold">
                    <label>From : </label>
                    <span>{{ displayValues.fromDate }}</span>
                    <label>  To :</label>
                    <span>{{ displayValues.toDate }}</span>
                    <label>  Processed By :</label>
                    <span>{{ displayValues.processedBy }}</span>
                    <label>  Processed At :</label>
                    <span>{{ displayValues.processDate }}</span>
                  </div>
                  <hr>
      <!-- TODO(widget): ui:repeat bound to channelReportController.wrapperDto.collections not emitted: endpoint_not_available -->
                  <tr>
                    <td style="border: 2px solid #ccc; padding: 6px;"> Grand Total Collection </td>
                    <td style="border: 2px solid #ccc; padding: 6px; text-align: right;"> <!-- TODO(widget): output bound to channelReportController.wrapperDto.grandCollectionTotal not emitted: endpoint_not_available --> </td>
                  </tr>
                  <tr>
                    <td style="border: 2px solid #ccc; padding: 6px;"> Total Valid Appointments </td>
                    <td style="border: 2px solid #ccc; padding: 6px; text-align: right;"> <!-- TODO(widget): output bound to channelReportController.wrapperDto.totalValidAppoinments not emitted: endpoint_not_available --> </td>
                  </tr>
                  <tr>
                    <td style="border: 2px solid #ccc; padding: 6px;"> Cancel and Refund Collection </td>
                    <td style="border: 2px solid #ccc; padding: 6px; text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  </tr>
                  <tr>
                    <td style="border: 2px solid #ccc; padding: 6px;"> Total Cancel Appointments </td>
                    <td style="border: 2px solid #ccc; padding: 6px; text-align: right;"> <!-- TODO(widget): output bound to channelReportController.wrapperDto.allCancelAppoinments not emitted: endpoint_not_available --> </td>
                  </tr>
                  <tr>
                    <td style="border: 2px solid #ccc; padding: 6px;"> Total Refund Appointments </td>
                    <td style="border: 2px solid #ccc; padding: 6px; text-align: right;"> <!-- TODO(widget): output bound to channelReportController.wrapperDto.allRefundAppoinments not emitted: endpoint_not_available --> </td>
                  </tr>
                  <tr>
                    <td style="border: 2px solid #ccc; padding: 6px;"> Total Cancel And Refund Appointments </td>
                    <td style="border: 2px solid #ccc; padding: 6px; text-align: right;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  </tr>
                </table>
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/income-with-summery-by-user-print" [queryParams]="conversation.carried()">income-with-summery-by-user-print</button>
    </form>
  `,
})
export class IncomeWithSummeryByUserComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly institutionForChannelReportsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string; processedBy: string; processDate: string } = { name: '', fromDate: '', toDate: '', processedBy: '', processDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    reportStatus: [''],
    webUser: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected channelReportController: { fromDate: string | null; toDate: string | null; reportStatus: string | null; paymentMethods: PaymentMethod[] } = { fromDate: null, toDate: null, reportStatus: null, paymentMethods: [] };

  protected enumController: { paymentMethodsForChannelSettling: Record<string, string>[] } = { paymentMethodsForChannelSettling: [] };

  protected webUserController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly channelReportControllerApi: ChannelReportControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly webUserControllerApi: WebUserControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-income-with-summery-by-user-xhtml');
    this.channelReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportController.fromDate = value; /* TODO(read): scalar_control_not_proven: channelReportController.fromDate */ },
      error: (error: unknown) => { console.error('channelReportController.fromDate', error); },
    });
    this.channelReportControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportController.toDate = value; /* TODO(read): scalar_control_not_proven: channelReportController.toDate */ },
      error: (error: unknown) => { console.error('channelReportController.toDate', error); },
    });
    this.channelReportControllerApi.getReportStatus().subscribe({
      next: (value) => { this.channelReportController.reportStatus = value; if (value != null) { this.form.patchValue({ reportStatus: value }); } },
      error: (error: unknown) => { console.error('channelReportController.reportStatus', error); },
    });
    this.webUserControllerApi.getItems().subscribe({
      next: (value) => { this.webUserController.items = value;  },
      error: (error: unknown) => { console.error('webUserController.items', error); },
    });
    this.channelReportControllerApi.getPaymentMethods().subscribe({
      next: (value) => { this.channelReportController.paymentMethods = value;  },
      error: (error: unknown) => { console.error('channelReportController.paymentMethods', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelSettling().subscribe({
      next: (value) => { this.enumController.paymentMethodsForChannelSettling = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelSettling', error); },
    });
    this.webUserControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('webUserController.items items', error); },
    });
  }

  protected fetchChannelIncomeSummeryByUserWise(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: channelReportController.fetchChannelIncomeSummeryByUserWise
    // business logic not yet extracted for fetchChannelIncomeSummeryByUserWise — see eir::uir's module docs
    console.warn("fetchChannelIncomeSummeryByUserWise: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_institution_change(): void {
    if (this.form.controls['institution'].invalid) {
      this.form.controls['institution'].markAsTouched();
      return;
    }
  }
}
