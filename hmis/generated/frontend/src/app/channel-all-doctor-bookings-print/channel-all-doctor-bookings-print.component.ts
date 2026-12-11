import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';
import { ChannelReportTemplateControllerChannelConsultantCountDTOsView } from '../api/models';

@Component({
  selector: 'app-channel-all-doctor-bookings-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="paper">
          <div class="header">
            <div class="d-flex justify-content-center"> Doctor Appointments </div>
          </div>
          <table class="report-header-table">
            <tbody>
              <tr>
                <td>Appointment Date:</td>
                <td><!-- TODO(ui_text): text_expression_not_carried --></td>
              </tr>
              <tr>
                <td>Speciality:</td>
                <td><!-- TODO(ui_text): text_expression_not_carried --></td>
              </tr>
              <tr>
                <td>Doctor:</td>
                <td><!-- TODO(ui_text): text_expression_not_carried --></td>
              </tr>
              <tr>
                <td>Institution:</td>
                <td><!-- TODO(ui_text): text_expression_not_carried --></td>
              </tr>
              <tr>
                <td>Department:</td>
                <td><!-- TODO(ui_text): text_expression_not_carried --></td>
              </tr>
            </tbody>
          </table>
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.channelConsultantCountDTOs not emitted: table_attributes_unsupported (column:headerText) -->
        </div>
      }
      <button type="button" routerLink="/channel-all-doctor-bookings">channel-all-doctor-bookings</button>
    </form>
  `,
})
export class ChannelAllDoctorBookingsPrintComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected channelReportTemplateController: { channelConsultantCountDTOs: ChannelReportTemplateControllerChannelConsultantCountDTOsView[] } = { channelConsultantCountDTOs: [] };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-all-doctor-bookings-print-xhtml');
    this.channelReportTemplateControllerApi.getChannelConsultantCountDTOs().subscribe({
      next: (value) => { this.channelReportTemplateController.channelConsultantCountDTOs = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.channelConsultantCountDTOs', error); },
    });
  }
}
