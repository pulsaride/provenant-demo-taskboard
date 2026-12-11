import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';

@Component({
  selector: 'app-channel-report-staff-booking-summery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createStaffBookingSummeryTable()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Staff Bokking Summary Report</label></span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-content">
                <table class="ui-panelgrid">
                  <tbody>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>From Date</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
                      </td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>To Date</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
                      </td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Paid Only</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="paid" type="checkbox" formControlName="paid" />
                      </td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>By Created Date</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="sessoinDate" type="checkbox" formControlName="sessoinDate" />
                      </td>
                    </tr>
                  </tbody>
                </table>
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <button type="submit" [disabled]="submitting()">Process</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
              </div>
            </div>
            <div class="ui-panel noBorder summeryBorder">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.staffBookingWithCounts not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class ChannelReportStaffBookingSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    paid: [false],
    sessoinDate: [false],
  });


  protected channelReportTemplateController: { fromDate: string | null; toDate: string | null; paid: boolean | null; sessoinDate: boolean | null } = { fromDate: null, toDate: null, paid: null, sessoinDate: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-staff-booking-summery-xhtml');
    this.channelReportTemplateControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTemplateController.fromDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.fromDate */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.fromDate', error); },
    });
    this.channelReportTemplateControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTemplateController.toDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.toDate */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.toDate', error); },
    });
    this.channelReportTemplateControllerApi.getPaid().subscribe({
      next: (value) => { this.channelReportTemplateController.paid = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.paid */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.paid', error); },
    });
    this.channelReportTemplateControllerApi.getSessoinDate().subscribe({
      next: (value) => { this.channelReportTemplateController.sessoinDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.sessoinDate */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.sessoinDate', error); },
    });
  }

  protected createStaffBookingSummeryTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: channelReportTemplateController.createStaffBookingSummeryTable
    // business logic not yet extracted for createStaffBookingSummeryTable — see eir::uir's module docs
    console.warn("createStaffBookingSummeryTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
