import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';

@Component({
  selector: 'app-channel-report-area-with-count',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createAreaWithCountTable()" data-legacy-body>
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
                  <td class="ui-panelgrid-cell"><label>Created Date</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="sessoinDate" type="checkbox" formControlName="sessoinDate" />
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Summary</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="summery" type="checkbox" formControlName="summery" />
                  </td>
                </tr>
              </tbody>
            </table>
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <button type="submit" [disabled]="submitting()">Process </button>
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
          </div>
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><!-- TODO(ui_text): layout_id_not_carried --></span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.areaWithCount not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.staffWithAreaRows not emitted: table_attributes_unsupported (subTable) -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(f:ajax event=change process=&#64;this update=p1) bound to summery: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ChannelReportAreaWithCountComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    sessoinDate: [false],
    summery: [false],
  });


  protected channelReportTemplateController: { fromDate: string | null; toDate: string | null; sessoinDate: boolean | null; summery: boolean | null; total: number | null } = { fromDate: null, toDate: null, sessoinDate: null, summery: null, total: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-area-with-count-xhtml');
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
    this.channelReportTemplateControllerApi.getSummery().subscribe({
      next: (value) => { this.channelReportTemplateController.summery = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.summery */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.summery', error); },
    });
    this.channelReportTemplateControllerApi.getTotal().subscribe({
      next: (value) => { this.channelReportTemplateController.total = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.total', error); },
    });
  }

  protected createAreaWithCountTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: channelReportTemplateController.createAreaWithCountTable
    // business logic not yet extracted for createAreaWithCountTable — see eir::uir's module docs
    console.warn("createAreaWithCountTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
