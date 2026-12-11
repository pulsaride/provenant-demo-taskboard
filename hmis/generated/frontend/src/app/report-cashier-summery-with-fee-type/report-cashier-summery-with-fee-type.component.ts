import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { FeeType } from '../api/models';

@Component({
  selector: 'app-report-cashier-summery-with-fee-type',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="getUsersWithFeeType()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Casheir Session Report Detail</span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-titlebar">
                <span class="ui-panel-title">
                  <span>{{ displayValues.name }}</span>
                  <br>
                  <!-- TODO(ui_text): output_label_text_not_carried -->
                </span>
              </div>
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
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Fee Type</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="feeType" formControlName="feeType">
                          @for (item of feeTypesOptions(); track $index) {
                            <option [ngValue]="item.value">{{ item.label }}</option>
                          }
                        </select>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <button type="submit" class="noPrintButton" [disabled]="submitting()">Process</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <button type="submit" class="noPrintButton" [disabled]="submitting()">Excel </button>
                <div class="ui-panel">
                  <div class="ui-panel-content">
                    <!-- TODO(ui_text): layout_id_not_carried -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.listBilledBillFees not emitted: table_attributes_unsupported (column:headerText) -->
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
export class ReportCashierSummeryWithFeeTypeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly feeTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    feeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected channelReportTemplateController: { fromDate: string | null; toDate: string | null; feeType: FeeType | null } = { fromDate: null, toDate: null, feeType: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportTemplateControllerApi: ChannelReportTemplateControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-report-cashier-summery-with-fee-type-xhtml');
    this.channelReportTemplateControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTemplateController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelReportTemplateController.fromDate', error); },
    });
    this.channelReportTemplateControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTemplateController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelReportTemplateController.toDate', error); },
    });
    this.channelReportTemplateControllerApi.getFeeType().subscribe({
      next: (value) => { this.channelReportTemplateController.feeType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelReportTemplateController.feeType', error); },
    });
    this.enumControllerApi.getFeeTypes$2().subscribe({
      next: (value) => { this.feeTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.feeTypes~2 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('feeType', this.feeTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected getUsersWithFeeType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: channelReportTemplateController.getUsersWithFeeType
    // business logic not yet extracted for getUsersWithFeeType — see eir::uir's module docs
    console.warn("getUsersWithFeeType: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
