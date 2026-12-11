import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';
import { ChannelReportTemplateControllerCreateBillSession_report_1Request, ChannelReportTemplateControllerMakeNullRequest, ChannelReportTemplateControllerValueListView } from '../api/models';

@Component({
  selector: 'app-channel-report-bill-session-1',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Bill Session Report</label></span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_attributes_unsupported:child -->
            <label>From : </label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="fromDate" type="text" formControlName="fromDate" />
            <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
            <label>To : </label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="toDate" type="text" formControlName="toDate" />
            <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
            <label>Specialtiy : </label>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(widget): hr:completeSpeciality bound to speciality not emitted: widget_not_proven -->
            <label>Staff : </label>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
            <label>Agency : </label>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(widget): hr:completeAgency bound to institution not emitted: widget_not_proven -->
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <button type="button" (click)="createBillSession_report_1()" [disabled]="submitting()">Process Paid</button>
            <button type="button" (click)="makeNull()" [disabled]="submitting()">Clear</button>
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <div class="ui-panel">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.billSessionsBilled not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.billSessionsCancelled not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.billSessionsReturn not emitted: endpoint_not_available -->
                <table>
                  <thead>
                    <tr>
                      <th>BillType</th>
                      <th>Billed</th>
                      <th>Cancelled</th>
                      <th>Refund</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (ls of channelReportTemplateController.valueList; track $index) {
                      <tr>
                        <td>
      <!-- TODO(widget): element bound to channelReportTemplateController.valueList not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to channelReportTemplateController.valueList not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to channelReportTemplateController.valueList not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to channelReportTemplateController.valueList not emitted: not_modelled_in_repeat -->
                        </td>
                      </tr>
                    }
                  </tbody>
                  <tfoot>
                    <tr>
                      <td></td>
                      <td>
                        <span>{{ displayValues.totalBilled }}</span>
                      </td>
                      <td>
                        <span>{{ displayValues.totalCancel }}</span>
                      </td>
                      <td>
                        <span>{{ displayValues.totalRefund }}</span>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class ChannelReportBillSession1Component implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalBilled: number; totalCancel: number; totalRefund: number } = { totalBilled: 0, totalCancel: 0, totalRefund: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected channelReportTemplateController: { fromDate: string | null; toDate: string | null; netTotal: number | null; cancelTotal: number | null; refundTotal: number | null; totalBilled: number | null; totalCancel: number | null; totalRefund: number | null; valueList: ChannelReportTemplateControllerValueListView[] } = { fromDate: null, toDate: null, netTotal: null, cancelTotal: null, refundTotal: null, totalBilled: null, totalCancel: null, totalRefund: null, valueList: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportTemplateControllerApi: ChannelReportTemplateControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_report_bill_session_1.xhtml@2639)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-bill-session-1-xhtml');
    this.channelReportTemplateControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTemplateController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTemplateController.fromDate', error); },
    });
    this.channelReportTemplateControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTemplateController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTemplateController.toDate', error); },
    });
    this.channelReportTemplateControllerApi.getNetTotal().subscribe({
      next: (value) => { this.channelReportTemplateController.netTotal = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.netTotal', error); },
    });
    this.channelReportTemplateControllerApi.getCancelTotal().subscribe({
      next: (value) => { this.channelReportTemplateController.cancelTotal = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.cancelTotal', error); },
    });
    this.channelReportTemplateControllerApi.getRefundTotal().subscribe({
      next: (value) => { this.channelReportTemplateController.refundTotal = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.refundTotal', error); },
    });
    this.channelReportTemplateControllerApi.getTotalBilled().subscribe({
      next: (value) => { this.channelReportTemplateController.totalBilled = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.totalBilled', error); },
    });
    this.channelReportTemplateControllerApi.getTotalCancel().subscribe({
      next: (value) => { this.channelReportTemplateController.totalCancel = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.totalCancel', error); },
    });
    this.channelReportTemplateControllerApi.getTotalRefund().subscribe({
      next: (value) => { this.channelReportTemplateController.totalRefund = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.totalRefund', error); },
    });
    this.channelReportTemplateControllerApi.getValueList().subscribe({
      next: (value) => { this.channelReportTemplateController.valueList = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.valueList', error); },
    });
  }

  protected createBillSession_report_1(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as ChannelReportTemplateControllerCreateBillSession_report_1Request;
    this.channelReportTemplateControllerApi.createBillSession_report_1(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createBillSession_report_1', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as ChannelReportTemplateControllerMakeNullRequest;
    this.channelReportTemplateControllerApi.makeNull(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }
}
