import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';

@Component({
  selector: 'app-channel-report-all-booking-special',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="channelBillList()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Channel Bill List</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <label>From Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="fromDate" type="text" formControlName="fromDate" />
            <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
            <label>To Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="toDate" type="text" formControlName="toDate" />
            <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
            <label>Specility</label>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(widget): au:completeSpeciality bound to speciality not emitted: widget_not_proven -->
            <label>Doctor</label>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(widget): au:completeConsultant bound to staff not emitted: widget_not_proven -->
            <label>Area</label>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(widget): au:completeArea bound to area not emitted: widget_not_proven -->
            <label>By Created Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="sessoinDate" type="checkbox" formControlName="sessoinDate" />
            <label>Paid Only</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="paid" type="checkbox" formControlName="paid" />
            <label>Summary</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="summery" type="checkbox" formControlName="summery" />
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <button type="submit" [disabled]="submitting()">Process </button>
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
          </div>
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><!-- TODO(ui_text): layout_id_not_carried --></span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.channelBills not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.channelBillsCancelled not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.channelBillsRefunded not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class ChannelReportAllBookingSpecialComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    sessoinDate: [false],
    paid: [false],
    summery: [false],
  });


  protected channelReportTemplateController: { fromDate: string | null; toDate: string | null; sessoinDate: boolean | null; paid: boolean | null; summery: boolean | null } = { fromDate: null, toDate: null, sessoinDate: null, paid: null, summery: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportTemplateControllerApi: ChannelReportTemplateControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-all-booking-special-xhtml');
    this.channelReportTemplateControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTemplateController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTemplateController.fromDate', error); },
    });
    this.channelReportTemplateControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTemplateController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTemplateController.toDate', error); },
    });
    this.channelReportTemplateControllerApi.getSessoinDate().subscribe({
      next: (value) => { this.channelReportTemplateController.sessoinDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.sessoinDate */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.sessoinDate', error); },
    });
    this.channelReportTemplateControllerApi.getPaid().subscribe({
      next: (value) => { this.channelReportTemplateController.paid = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.paid */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.paid', error); },
    });
    this.channelReportTemplateControllerApi.getSummery().subscribe({
      next: (value) => { this.channelReportTemplateController.summery = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.summery */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.summery', error); },
    });
  }

  protected channelBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: channelReportTemplateController.channelBillList
    // business logic not yet extracted for channelBillList — see eir::uir's module docs
    console.warn("channelBillList: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
