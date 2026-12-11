import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';
import { ChannelReportTemplateControllerCreateAllChannelBillReportByCreatedDateRequest, ChannelReportTemplateControllerCreateAllChannelBillReportBySessionDateRequest } from '../api/models';

@Component({
  selector: 'app-channel-report-all-bills',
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
              </tbody>
            </table>
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <button type="button" (click)="createAllChannelBillReportByCreatedDate()" [disabled]="submitting()">Process Created Date </button>
            <button type="button" (click)="createAllChannelBillReportBySessionDate()" [disabled]="submitting()">Process Session Date </button>
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
          </div>
        </div>
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <span>{{ displayValues.fromDate }}</span>
        <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.channelBills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.channelBillsCancelled not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.channelBillsRefunded not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
        <table class="ui-panelgrid">
          <tbody>
            <tr>
              <td class="ui-panelgrid-cell"><label>Staff Fee Total</label></td>
              <td class="ui-panelgrid-cell"><!-- TODO(ui_text): output_label_text_not_carried --></td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Hospital Fee Total</label></td>
              <td class="ui-panelgrid-cell"><!-- TODO(ui_text): output_label_text_not_carried --></td>
            </tr>
          </tbody>
        </table>
      }
    </form>
  `,
})
export class ChannelReportAllBillsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected channelReportTemplateController: { fromDate: string | null; toDate: string | null; doctorFeeBilledTotal: number | null; hospitalFeeBilledTotal: number | null; doctorFeeCancellededTotal: number | null; hospitalFeeCancellededTotal: number | null; doctorFeeRefundededTotal: number | null; hospitalFeeRefundededTotal: number | null } = { fromDate: null, toDate: null, doctorFeeBilledTotal: null, hospitalFeeBilledTotal: null, doctorFeeCancellededTotal: null, hospitalFeeCancellededTotal: null, doctorFeeRefundededTotal: null, hospitalFeeRefundededTotal: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-all-bills-xhtml');
    this.channelReportTemplateControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTemplateController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTemplateController.fromDate', error); },
    });
    this.channelReportTemplateControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTemplateController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTemplateController.toDate', error); },
    });
    this.channelReportTemplateControllerApi.getDoctorFeeBilledTotal().subscribe({
      next: (value) => { this.channelReportTemplateController.doctorFeeBilledTotal = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.doctorFeeBilledTotal', error); },
    });
    this.channelReportTemplateControllerApi.getHospitalFeeBilledTotal().subscribe({
      next: (value) => { this.channelReportTemplateController.hospitalFeeBilledTotal = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.hospitalFeeBilledTotal', error); },
    });
    this.channelReportTemplateControllerApi.getDoctorFeeCancellededTotal().subscribe({
      next: (value) => { this.channelReportTemplateController.doctorFeeCancellededTotal = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.doctorFeeCancellededTotal', error); },
    });
    this.channelReportTemplateControllerApi.getHospitalFeeCancellededTotal().subscribe({
      next: (value) => { this.channelReportTemplateController.hospitalFeeCancellededTotal = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.hospitalFeeCancellededTotal', error); },
    });
    this.channelReportTemplateControllerApi.getDoctorFeeRefundededTotal().subscribe({
      next: (value) => { this.channelReportTemplateController.doctorFeeRefundededTotal = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.doctorFeeRefundededTotal', error); },
    });
    this.channelReportTemplateControllerApi.getHospitalFeeRefundededTotal().subscribe({
      next: (value) => { this.channelReportTemplateController.hospitalFeeRefundededTotal = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.hospitalFeeRefundededTotal', error); },
    });
  }

  protected createAllChannelBillReportByCreatedDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as ChannelReportTemplateControllerCreateAllChannelBillReportByCreatedDateRequest;
    this.channelReportTemplateControllerApi.createAllChannelBillReportByCreatedDate(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createAllChannelBillReportByCreatedDate', error);
        this.submitting.set(false);
      },
    });
  }

  protected createAllChannelBillReportBySessionDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as ChannelReportTemplateControllerCreateAllChannelBillReportBySessionDateRequest;
    this.channelReportTemplateControllerApi.createAllChannelBillReportBySessionDate(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createAllChannelBillReportBySessionDate', error);
        this.submitting.set(false);
      },
    });
  }
}
