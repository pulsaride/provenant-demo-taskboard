import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { ChannelReportControllerApi } from '../api/channel-report-controller.api';

@Component({
  selector: 'app-income-with-agent-bookings',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="fetchAgentSessionIncome()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Income By Institution with Agent Bookings</span></div>
          <div class="ui-panel-content">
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
              <option [ngValue]="null">Select Institution</option>
              @for (item of institutionForChannelReportsOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter -->
            <div class="form-group fp-label">
              <i class="fa-solid fa-circle-check"></i>
              <div class="fp-label-text"><label>Status</label></div>
            </div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="reportStatus" formControlName="reportStatus">
              <option value="Details">Details View</option>
              <option value="Summery">Summery View</option>
            </select>
            <div class="d-flex align-items-center my-2">
              <button type="submit" [disabled]="submitting()">Process</button>
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(widget): p:fileDownload bound to channelIncomeWithAgentBookingReportAsPdf not emitted: widget_not_proven -->
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(ui_text): command_text_not_carried -->
            </div>
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Income With Agent Booking</span></div>
              <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to channelReportController.dataBundle.reportTemplateRows not emitted: table_attributes_unsupported (ajax, column:class, column:headerText, column:rendered, column:sortBy, expandedRow) -->
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/income-with-agent-bookings-print" [queryParams]="conversation.carried()">income-with-agent-bookings-print</button>
      <!-- TODO(p:ajax event=page oncomplete=updateTotals()) bound to channelReportController.dataBundle.reportTemplateRows: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=page oncomplete=updateTotals()) bound to channelReportController.dataBundle.reportTemplateRows: ajax_script_not_carried:oncomplete -->
    </form>
  `,
})
export class IncomeWithAgentBookingsComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly institutionForChannelReportsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    reportStatus: [''],
  });


  protected channelReportController: { fromDate: string | null; toDate: string | null; reportStatus: string | null } = { fromDate: null, toDate: null, reportStatus: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly channelReportControllerApi: ChannelReportControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToViewBillSession(other): argument binding unproven, no call emitted (source: src/main/webapp/channel/income_with_agent_bookings.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-income-with-agent-bookings-xhtml');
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
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected fetchAgentSessionIncome(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: channelReportController.fetchAgentSessionIncome
    // business logic not yet extracted for fetchAgentSessionIncome — see eir::uir's module docs
    console.warn("fetchAgentSessionIncome: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_institution_change(): void {
    if (this.form.controls['institution'].invalid) {
      this.form.controls['institution'].markAsTouched();
      return;
    }
  }
}
