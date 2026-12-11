import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportTempControllerApi } from '../api/channel-report-temp-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-report-cashier-vise-count',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createChannelCountByUserOrDate()" data-legacy-body>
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
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <button type="submit" class="noPrintButton" [disabled]="submitting()">Process</button>
        <!-- TODO(ui_text): command_text_not_carried -->
        <!-- TODO(ui_text): command_text_not_carried -->
        <div class="ui-panel">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <label>Cashier Vise Count Report</label>
              <br>
              <label>From :</label>
              <span>{{ displayValues.fromDate }}</span>
              <label class="ml-5">  To :</label>
              <span>{{ displayValues.toDate }}</span>
              <br>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
            <label>From Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="fromDate" type="text" formControlName="fromDate" />
            <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
            <label>To Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="toDate" type="text" formControlName="toDate" />
            <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="billType" formControlName="billType">
              <option [ngValue]="null">Please Select a Type</option>
              @for (item of channelTypeOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <label>With Agency</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="agency" type="checkbox" formControlName="agency" />
            <label>By Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="byDate" type="checkbox" formControlName="byDate" />
            <br>
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): p:dataTable bound to channelReportTempController.channelSummeryDateRangeOrUserRows not emitted: table_attributes_unsupported (columnGroup, subTable) -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): p:dataTable bound to channelReportTempController.channelSummeryDateRangeOrUserRows not emitted: table_attributes_unsupported (columnGroup, subTable) -->
          </div>
        </div>
      }
    </form>
  `,
})
export class ReportCashierViseCountComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly channelTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    agency: [false],
    byDate: [false],
  });


  protected channelReportTempController: { fromDate: string | null; toDate: string | null; agency: boolean | null; byDate: boolean | null } = { fromDate: null, toDate: null, agency: null, byDate: null };

  protected enumController: { channelType: Record<string, string>[] } = { channelType: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportTempControllerApi: ChannelReportTempControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-report-cashier-vise-count-xhtml');
    this.channelReportTempControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTempController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTempController.fromDate', error); },
    });
    this.channelReportTempControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTempController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTempController.toDate', error); },
    });
    this.enumControllerApi.getChannelType().subscribe({
      next: (value) => { this.enumController.channelType = value;  },
      error: (error: unknown) => { console.error('enumController.channelType', error); },
    });
    this.channelReportTempControllerApi.getAgency().subscribe({
      next: (value) => { this.channelReportTempController.agency = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.agency */ },
      error: (error: unknown) => { console.error('channelReportTempController.agency', error); },
    });
    this.channelReportTempControllerApi.getByDate().subscribe({
      next: (value) => { this.channelReportTempController.byDate = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.byDate */ },
      error: (error: unknown) => { console.error('channelReportTempController.byDate', error); },
    });
    this.enumControllerApi.getChannelType().subscribe({
      next: (value) => { this.channelTypeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.channelType items', error); },
    });
  }

  protected createChannelCountByUserOrDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: channelReportTempController.createChannelCountByUserOrDate
    // business logic not yet extracted for createChannelCountByUserOrDate — see eir::uir's module docs
    console.warn("createChannelCountByUserOrDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
