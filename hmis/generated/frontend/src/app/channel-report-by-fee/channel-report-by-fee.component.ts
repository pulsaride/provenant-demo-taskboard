import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';

@Component({
  selector: 'app-channel-report-by-fee',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createFeeTypeBillFeeList()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Channel Bill Fees</label></span></div>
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
                  <td class="ui-panelgrid-cell"><label class="noPrintButton">User Name</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
                  </td>
                </tr>
              </tbody>
            </table>
            <button type="submit" [disabled]="submitting()">Process </button>
            <div class="ui-panel">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
                <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.feetypeFees not emitted: repeat_source_unproven -->
                <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.feetypeFees not emitted: repeat_source_unproven -->
                <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.feetypeFees not emitted: repeat_source_unproven -->
                <table class="ui-panelgrid">
                  <tbody>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Billed Bill Total</label></td>
                      <td class="ui-panelgrid-cell">
                        <span>{{ displayValues.billedBillTotal }}</span>
                      </td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Canceled Bill total</label></td>
                      <td class="ui-panelgrid-cell">
                        <span>{{ displayValues.canceledBillTotl }}</span>
                      </td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Refund Bill Total</label></td>
                      <td class="ui-panelgrid-cell">
                        <span>{{ displayValues.refundBillTotal }}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class ChannelReportByFeeComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { billedBillTotal: number; canceledBillTotl: number; refundBillTotal: number } = { billedBillTotal: 0, canceledBillTotl: 0, refundBillTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected channelReportTemplateController: { fromDate: string | null; toDate: string | null; billedBillTotal: number | null; canceledBillTotl: number | null; refundBillTotal: number | null } = { fromDate: null, toDate: null, billedBillTotal: null, canceledBillTotl: null, refundBillTotal: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-by-fee-xhtml');
    this.channelReportTemplateControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTemplateController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTemplateController.fromDate', error); },
    });
    this.channelReportTemplateControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTemplateController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTemplateController.toDate', error); },
    });
    this.channelReportTemplateControllerApi.getBilledBillTotal().subscribe({
      next: (value) => { this.channelReportTemplateController.billedBillTotal = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.billedBillTotal', error); },
    });
    this.channelReportTemplateControllerApi.getCanceledBillTotl().subscribe({
      next: (value) => { this.channelReportTemplateController.canceledBillTotl = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.canceledBillTotl', error); },
    });
    this.channelReportTemplateControllerApi.getRefundBillTotal().subscribe({
      next: (value) => { this.channelReportTemplateController.refundBillTotal = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.refundBillTotal', error); },
    });
  }

  protected createFeeTypeBillFeeList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: channelReportTemplateController.createFeeTypeBillFeeList
    // business logic not yet extracted for createFeeTypeBillFeeList — see eir::uir's module docs
    console.warn("createFeeTypeBillFeeList: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
