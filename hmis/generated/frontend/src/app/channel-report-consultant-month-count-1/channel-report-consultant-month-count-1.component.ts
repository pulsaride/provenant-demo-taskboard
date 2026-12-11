import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportTempControllerApi } from '../api/channel-report-temp-controller.api';

@Component({
  selector: 'app-channel-report-consultant-month-count-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Consultant Wise Appoinment Totals And Count(Can&#39;t Consider Appoinment Time)</label></span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
                <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
                <label>From Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
                <label>To Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(widget): au:completeSpeciality bound to speciality not emitted: widget_not_proven -->
                <label>By Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="byDate" type="checkbox" formControlName="byDate" />
                <label>By Specility</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="paid" type="checkbox" formControlName="paid" />
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
              </div>
            </div>
            <div class="ui-panel">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
                <!-- TODO(widget): p:dataTable bound to channelReportTempController.channelDoctorCountsRows not emitted: repeat_source_unproven -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(f:ajax event=change process=&#64;this update=pan1) bound to paid: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ChannelReportConsultantMonthCount1Component implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    byDate: [false],
    paid: [false],
  });


  protected channelReportTempController: { fromDate: string | null; toDate: string | null; byDate: boolean | null; paid: boolean | null } = { fromDate: null, toDate: null, byDate: null, paid: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportTempControllerApi: ChannelReportTempControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-consultant-month-count-1-xhtml');
    this.channelReportTempControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTempController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTempController.fromDate', error); },
    });
    this.channelReportTempControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTempController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTempController.toDate', error); },
    });
    this.channelReportTempControllerApi.getByDate().subscribe({
      next: (value) => { this.channelReportTempController.byDate = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.byDate */ },
      error: (error: unknown) => { console.error('channelReportTempController.byDate', error); },
    });
    this.channelReportTempControllerApi.getPaid().subscribe({
      next: (value) => { this.channelReportTempController.paid = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.paid */ },
      error: (error: unknown) => { console.error('channelReportTempController.paid', error); },
    });
  }
}
