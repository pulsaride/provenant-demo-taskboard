import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { ChannelReportTempControllerApi } from '../api/channel-report-temp-controller.api';

@Component({
  selector: 'app-channel-report-specility-month-count',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1527')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Specility Wise Appoinment Totals And Count</label></span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
                <label>From Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
                <label>To Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
                <label>Count</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="count" type="checkbox" formControlName="count" />
                <label>By Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="byDate" type="checkbox" formControlName="byDate" />
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                @if ((channelReportTempController.count !== true)) {
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="withOutDocPayment" type="checkbox" formControlName="withOutDocPayment" />
                }
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <button type="button" (click)="createSpecilityWiseAppoinmentCount()" [disabled]="submitting()">Count</button>
                <button type="button" (click)="createSpecilityWiseAppoinmentTotal()" [disabled]="submitting()">Totals</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
              </div>
            </div>
            <div class="ui-panel noBorder summeryBorder">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
      <!-- TODO(widget): p:dataTable bound to channelReportTempController.channelSummeryDateRangeBillTotalTables not emitted: table_attributes_unsupported (columnGroup, subTable) -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=change process=&#64;this update=pan1 pan2 :#&#123;p:resolveFirstComponentWithId(&#39;pan3&#39;,view).clientId&#125; pg1 ) bound to count: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;pan3&#39; -->
    </form>
  `,
})
export class ChannelReportSpecilityMonthCountComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    count: [false],
    byDate: [false],
    withOutDocPayment: [false],
  });


  protected channelReportTempController: { fromDate: string | null; toDate: string | null; count: boolean | null; byDate: boolean | null; withOutDocPayment: boolean | null } = { fromDate: null, toDate: null, count: null, byDate: null, withOutDocPayment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly channelReportTempControllerApi: ChannelReportTempControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-specility-month-count-xhtml');
    this.channelReportTempControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTempController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTempController.fromDate', error); },
    });
    this.channelReportTempControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTempController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTempController.toDate', error); },
    });
    this.channelReportTempControllerApi.getCount().subscribe({
      next: (value) => { this.channelReportTempController.count = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.count */ },
      error: (error: unknown) => { console.error('channelReportTempController.count', error); },
    });
    this.channelReportTempControllerApi.getByDate().subscribe({
      next: (value) => { this.channelReportTempController.byDate = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.byDate */ },
      error: (error: unknown) => { console.error('channelReportTempController.byDate', error); },
    });
    this.channelReportTempControllerApi.getWithOutDocPayment().subscribe({
      next: (value) => { this.channelReportTempController.withOutDocPayment = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.withOutDocPayment */ },
      error: (error: unknown) => { console.error('channelReportTempController.withOutDocPayment', error); },
    });
  }

  protected createSpecilityWiseAppoinmentCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: channelReportTempController.createSpecilityWiseAppoinmentCount
    // business logic not yet extracted for createSpecilityWiseAppoinmentCount — see eir::uir's module docs
    console.warn("createSpecilityWiseAppoinmentCount: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createSpecilityWiseAppoinmentTotal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: channelReportTempController.createSpecilityWiseAppoinmentTotal
    // business logic not yet extracted for createSpecilityWiseAppoinmentTotal — see eir::uir's module docs
    console.warn("createSpecilityWiseAppoinmentTotal: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
