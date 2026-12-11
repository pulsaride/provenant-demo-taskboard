import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';

@Component({
  selector: 'app-online-session-booking-count',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="generateOnlineSessionBookingsReport()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Online Session Bookings</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <div class="form-group fp-label">
              <span class="fa"></span>
              <div class="fp-label-text"><label>Speciality</label></div>
            </div>
            <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:force_selection_absent -->
            <div class="form-group fp-label">
              <span class="fa"></span>
              <div class="fp-label-text"><label>Doctor</label></div>
            </div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="staff" formControlName="staff">
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
            </select>
            <!-- TODO(widget-attributes): attributes bound to staff not reproduced: class, filter, filterMatchMode -->
            <div class="form-group fp-label">
              <span class="fa"></span>
              <div class="fp-label-text"><label>From Date</label></div>
            </div>
            <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showButtonBar, showTime, timeInput) -->
            <div class="form-group fp-label">
              <span class="fa"></span>
              <div class="fp-label-text"><label>To Date</label></div>
            </div>
            <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showButtonBar, showTime, timeInput) -->
            <div class="form-group fp-label">
              <span class="fa"></span>
              <div class="fp-label-text"><label>Institution</label></div>
            </div>
            <!-- TODO(widget): p:autoComplete bound to institution not emitted: widget_attributes_unsupported (rendered) -->
            <div class="form-group fp-label">
              <span class="fa"></span>
              <div class="fp-label-text"><label>Bill Type</label></div>
            </div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="selectedBillTypeInOBReport" formControlName="selectedBillTypeInOBReport">
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
              @for (item of billTypeInOBReportOptions(); track $index) {
                <option [ngValue]="item">{{ item }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to selectedBillTypeInOBReport not reproduced: class, filter, filterMatchMode -->
            <div class="form-group fp-label">
              <span class="fa"></span>
              <div class="fp-label-text"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>Report Type</label></div>
            </div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="selectedReportTypeInOBReport" formControlName="selectedReportTypeInOBReport">
              <!-- TODO(options): not emitted: item_mapping_unresolved -->
            </select>
            <!-- TODO(widget-attributes): attributes bound to selectedReportTypeInOBReport not reproduced: class -->
            <div class="d-flex align-items-center my-2">
              <button type="submit" [disabled]="submitting()">Process</button>
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(widget): p:fileDownload bound to onlineBookingReportAsPdf not emitted: widget_not_proven -->
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(widget): p:fileDownload bound to onlineBookingReportAsExcel not emitted: widget_not_proven -->
            </div>
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.onlineBookingDetialRows not emitted: table_attributes_unsupported (column:headerText) -->
          </div>
        </div>
      }
      <button type="button" routerLink="/online-session-booking-count-print" [queryParams]="conversation.carried()">online-session-booking-count-print</button>
      <!-- TODO(p:ajax event=itemSelect update=scStaff) bound to channelReportTemplateController.speciality: ajax_owner_not_emitted -->
    </form>
  `,
})
export class OnlineSessionBookingCountComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly billTypeInOBReportOptions = signal<ReadonlyArray<string>>([]);
  protected readonly form = this.fb.nonNullable.group({
    staff: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    selectedBillTypeInOBReport: [''],
    selectedReportTypeInOBReport: [''],
  });


  protected channelReportTemplateController: { fromDate: string | null; toDate: string | null; selectedBillTypeInOBReport: string | null; billTypeInOBReport: string[]; selectedReportTypeInOBReport: string | null; reportTypesInOBReport: string[]; generatedReportTypeInOBReport: string | null; totalNetTotalInOBReport: number | null } = { fromDate: null, toDate: null, selectedBillTypeInOBReport: null, billTypeInOBReport: [], selectedReportTypeInOBReport: null, reportTypesInOBReport: [], generatedReportTypeInOBReport: null, totalNetTotalInOBReport: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly channelReportTemplateControllerApi: ChannelReportTemplateControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToViewBillSession(other): argument binding unproven, no call emitted (source: src/main/webapp/channel/reports/online_session_booking_count.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-reports-online-session-booking-count-xhtml');
    this.channelReportTemplateControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTemplateController.fromDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelReportTemplateController.fromDate', error); },
    });
    this.channelReportTemplateControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTemplateController.toDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelReportTemplateController.toDate', error); },
    });
    this.channelReportTemplateControllerApi.getSelectedBillTypeInOBReport().subscribe({
      next: (value) => { this.channelReportTemplateController.selectedBillTypeInOBReport = value; if (value != null) { this.form.patchValue({ selectedBillTypeInOBReport: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelReportTemplateController.selectedBillTypeInOBReport', error); },
    });
    this.channelReportTemplateControllerApi.getBillTypeInOBReport().subscribe({
      next: (value) => { this.channelReportTemplateController.billTypeInOBReport = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelReportTemplateController.billTypeInOBReport', error); },
    });
    this.channelReportTemplateControllerApi.getSelectedReportTypeInOBReport().subscribe({
      next: (value) => { this.channelReportTemplateController.selectedReportTypeInOBReport = value; if (value != null) { this.form.patchValue({ selectedReportTypeInOBReport: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelReportTemplateController.selectedReportTypeInOBReport', error); },
    });
    this.channelReportTemplateControllerApi.getReportTypesInOBReport().subscribe({
      next: (value) => { this.channelReportTemplateController.reportTypesInOBReport = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelReportTemplateController.reportTypesInOBReport', error); },
    });
    this.channelReportTemplateControllerApi.getGeneratedReportTypeInOBReport().subscribe({
      next: (value) => { this.channelReportTemplateController.generatedReportTypeInOBReport = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelReportTemplateController.generatedReportTypeInOBReport', error); },
    });
    this.channelReportTemplateControllerApi.getTotalNetTotalInOBReport().subscribe({
      next: (value) => { this.channelReportTemplateController.totalNetTotalInOBReport = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelReportTemplateController.totalNetTotalInOBReport', error); },
    });
    this.channelReportTemplateControllerApi.getBillTypeInOBReport().subscribe({
      next: (value) => { this.billTypeInOBReportOptions.set(value as unknown as ReadonlyArray<string>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelReportTemplateController.billTypeInOBReport items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('selectedBillTypeInOBReport', this.billTypeInOBReportOptions(), (item) => item);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected generateOnlineSessionBookingsReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: channelReportTemplateController.generateOnlineSessionBookingsReport
    // business logic not yet extracted for generateOnlineSessionBookingsReport — see eir::uir's module docs
    console.warn("generateOnlineSessionBookingsReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
