import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';

@Component({
  selector: 'app-channel-report-patient-count-income-with-doc',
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
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-titlebar">
                <span class="ui-panel-title">
                  <span>{{ displayValues.name }}</span>
                  <br>
                  <label>Channel Hospital Income(Hosptal Fees With VAT(15%))</label>
                </span>
              </div>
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
                <label>Paid Only</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="paid" type="checkbox" formControlName="paid" />
                <label>Only Summary</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="summery" type="checkbox" formControlName="summery" />
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <button type="button" class="noPrintButton" (click)="createChannelHospitalIncomeByCreatedDateWithDoc()" [disabled]="submitting()">By Created Date</button>
                <button type="button" class="noPrintButton" (click)="createChannelHospitalIncomeBySessionDateWithDoc()" [disabled]="submitting()">By Session Date</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <div class="ui-panel">
                  <div class="ui-panel-content">
                    <!-- TODO(ui_text): layout_id_not_carried -->
                    <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.bookingCountSummryRows not emitted: repeat_source_unproven -->
                    <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.bookingCountSummryRowsScan not emitted: repeat_source_unproven -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class ChannelReportPatientCountIncomeWithDocComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    paid: [false],
    summery: [false],
  });


  protected channelReportTemplateController: { fromDate: string | null; toDate: string | null; paid: boolean | null; summery: boolean | null } = { fromDate: null, toDate: null, paid: null, summery: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly channelReportTemplateControllerApi: ChannelReportTemplateControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-patient-count-income-with-doc-xhtml');
    this.channelReportTemplateControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTemplateController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTemplateController.fromDate', error); },
    });
    this.channelReportTemplateControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTemplateController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTemplateController.toDate', error); },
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

  protected createChannelHospitalIncomeByCreatedDateWithDoc(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: channelReportTemplateController.createChannelHospitalIncomeByCreatedDateWithDoc
    // business logic not yet extracted for createChannelHospitalIncomeByCreatedDateWithDoc — see eir::uir's module docs
    console.warn("createChannelHospitalIncomeByCreatedDateWithDoc: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createChannelHospitalIncomeBySessionDateWithDoc(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: channelReportTemplateController.createChannelHospitalIncomeBySessionDateWithDoc
    // business logic not yet extracted for createChannelHospitalIncomeBySessionDateWithDoc — see eir::uir's module docs
    console.warn("createChannelHospitalIncomeBySessionDateWithDoc: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
