import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { ChannelReportControllerApi } from '../api/channel-report-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ChannelReportControllerSummaryAbsentPatientsView, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-channel-report-absent-patients',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="processPatientAbsentReport()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Patient Absent Report</span></div>
          <div class="ui-panel-content">
            <table class="ui-panelgrid noPrintButton">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell"><label>From Date</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>To Date</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Consultant</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
                    <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Payment Method</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(widget): p:selectCheckboxMenu bound to paymentMethods not emitted: widget_not_proven -->
                  </td>
                </tr>
              </tbody>
            </table>
            <div class="d-flex align-items-center my-2">
              <button type="submit" [disabled]="submitting()">Process </button>
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(widget): p:fileDownload bound to patientAbsentReportAsPdf not emitted: widget_not_proven -->
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(widget): p:fileDownload bound to patientAbsentReportAsExcel not emitted: widget_not_proven -->
            </div>
          </div>
        </div>
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <span>{{ displayValues.fromDate }}</span>
        <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to channelReportController.absentPatients not emitted: table_attributes_unsupported (column:headerText, expandedRow) -->
      }
      <button type="button" routerLink="/channel-report-absent-patients-print" [queryParams]="conversation.carried()">channel-report-absent-patients-print</button>
    </form>
  `,
})
export class ChannelReportAbsentPatientsComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected channelReportController: { fromDate: string | null; toDate: string | null; paymentMethods: PaymentMethod[]; summaryAbsentPatients: ChannelReportControllerSummaryAbsentPatientsView | null } = { fromDate: null, toDate: null, paymentMethods: [], summaryAbsentPatients: null };

  protected enumController: { paymentMethodsForChannelAbsentReport: PaymentMethod[] } = { paymentMethodsForChannelAbsentReport: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly channelReportControllerApi: ChannelReportControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToViewBillSession(other): argument binding unproven, no call emitted (source: src/main/webapp/channel/channel_report_absent_patients.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-absent-patients-xhtml');
    this.channelReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportController.fromDate = value; /* TODO(read): scalar_control_not_proven: channelReportController.fromDate */ },
      error: (error: unknown) => { console.error('channelReportController.fromDate', error); },
    });
    this.channelReportControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportController.toDate = value; /* TODO(read): scalar_control_not_proven: channelReportController.toDate */ },
      error: (error: unknown) => { console.error('channelReportController.toDate', error); },
    });
    this.channelReportControllerApi.getPaymentMethods().subscribe({
      next: (value) => { this.channelReportController.paymentMethods = value;  },
      error: (error: unknown) => { console.error('channelReportController.paymentMethods', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelAbsentReport().subscribe({
      next: (value) => { this.enumController.paymentMethodsForChannelAbsentReport = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelAbsentReport', error); },
    });
    this.channelReportControllerApi.getSummaryAbsentPatients().subscribe({
      next: (value) => { this.channelReportController.summaryAbsentPatients = value;  },
      error: (error: unknown) => { console.error('channelReportController.summaryAbsentPatients', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected processPatientAbsentReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: channelReportController.processPatientAbsentReport
    // business logic not yet extracted for processPatientAbsentReport — see eir::uir's module docs
    console.warn("processPatientAbsentReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
