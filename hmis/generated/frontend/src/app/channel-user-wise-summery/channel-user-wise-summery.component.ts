import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportControllerApi } from '../api/channel-report-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-channel-user-wise-summery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processUserWiseSummeryReport()" data-legacy-body>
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
        <div class="row">
          <div class="col-md-12">
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <div class="form-group"><span class="fa ml-5"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Appointment Date</label></div>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="fromDate" type="text" formControlName="fromDate" />
            <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
            <div class="form-group"><label class="mx-3">Payment Method</label></div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="paymentMethod" formControlName="paymentMethod">
              <option [ngValue]="null">Select a Payment Method</option>
              @for (item of paymentMethodsForChannelSettlingOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
            <div class="form-group"><span class="fa mr-2"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Institution</label></div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="institution" formControlName="institution">
              <option [ngValue]="null">All Institutions</option>
              @for (item of companiesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter -->
            <div class="form-group"><span class="fa mr-2"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Department</label></div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="department" formControlName="department">
              <option [ngValue]="null">All Departments</option>
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
            </select>
            <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter -->
            <div class="d-flex align-items-center my-2">
              <button type="submit" [disabled]="submitting()">Process</button>
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(widget): p:fileDownload bound to userWiseSummeryReportAsPdf not emitted: widget_not_proven -->
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(widget): p:fileDownload bound to userWiseSummeryReportAsExcel not emitted: widget_not_proven -->
            </div>
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to channelReportController.userSummeryDtos not emitted: endpoint_not_available -->
      }
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ChannelUserWiseSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForChannelSettlingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected channelReportController: { fromDate: string | null; paymentMethod: PaymentMethod | null } = { fromDate: null, paymentMethod: null };

  protected enumController: { paymentMethodsForChannelSettling: Record<string, string>[] } = { paymentMethodsForChannelSettling: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportControllerApi: ChannelReportControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-user-wise-summery-xhtml');
    this.channelReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportController.fromDate', error); },
    });
    this.channelReportControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.channelReportController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('channelReportController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelSettling().subscribe({
      next: (value) => { this.enumController.paymentMethodsForChannelSettling = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelSettling', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelSettling().subscribe({
      next: (value) => { this.paymentMethodsForChannelSettlingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelSettling items', error); },
    });
  }

  protected processUserWiseSummeryReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: channelReportController.processUserWiseSummeryReport
    // business logic not yet extracted for processUserWiseSummeryReport — see eir::uir's module docs
    console.warn("processUserWiseSummeryReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
