import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportControllerApi } from '../api/channel-report-controller.api';

@Component({
  selector: 'app-channel-payment-report-by-session',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createChannelDoctorPaymentTableBySession()" data-legacy-body>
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
            <table class="ui-panelgrid noPrintButton">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell"><label>From Date</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="fromDate" type="text" formControlName="fromDate" />
                    <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>To Date</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="toDate" type="text" formControlName="toDate" />
                    <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Consultant</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Session</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(widget): p:selectOneMenu bound to serviceSession not emitted: converter_custom (converter) -->
                  </td>
                </tr>
              </tbody>
            </table>
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <button type="submit" [disabled]="submitting()">Process Created Date </button>
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
          </div>
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><!-- TODO(ui_text): layout_id_not_carried --></span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): data_component_not_modelled -->
      <!-- TODO(widget): p:dataGrid bound to channelReportController.doctorPaymentSummeryRows not emitted: data_component_not_modelled -->
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;channelReportController.fillSessions&#125; process=scStaff update=lstSelect) bound to channelReportController.staff: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelPaymentReportBySessionComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected channelReportController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportControllerApi: ChannelReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-payment-report-by-session-xhtml');
    this.channelReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportController.fromDate', error); },
    });
    this.channelReportControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelReportController.toDate', error); },
    });
  }

  protected createChannelDoctorPaymentTableBySession(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: channelReportController.createChannelDoctorPaymentTableBySession
    // business logic not yet extracted for createChannelDoctorPaymentTableBySession — see eir::uir's module docs
    console.warn("createChannelDoctorPaymentTableBySession: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
