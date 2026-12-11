import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-channel-report-by-bill-class-by-user-by-payment-methord',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="channelBillClassListByPaymentMethord()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">All My Booking Details List(By Craeated Date)</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
            <label>From Date</label>
            <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
            <label>To Date</label>
            <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
            <label class="noPrintButton">User Name</label>
            <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
            <label>Payment Method</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="paymentMethod" formControlName="paymentMethod">
              <option [ngValue]="null">Select Payment Method</option>
              @for (item of paymentMethodsForChannelOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="billType" formControlName="billType">
              <option [ngValue]="null">Please Select a Type</option>
              @for (item of channelTypeOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <button type="submit" [disabled]="submitting()">Process </button>
            <!-- TODO(ui_text): command_text_not_carried -->
            <button type="submit" class="noPrintButton" [disabled]="submitting()">Excel </button>
          </div>
        </div>
        <div class="ui-panel">
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_id_not_carried -->
            <!-- TODO(ui_text): layout_attributes_unsupported:facet -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.billedBills not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.cancelBills not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.refundBills not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
            <span>{{ displayValues.netTotalDoc }}</span>
            <span>{{ displayValues.netTotal }}</span>
          </div>
        </div>
      }
    </form>
  `,
})
export class ChannelReportByBillClassByUserByPaymentMethordComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForChannelOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly channelTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { netTotalDoc: number; netTotal: number } = { netTotalDoc: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected channelReportTemplateController: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; totalBilledDoc: number | null; totalBilled: number | null; totalCancelDoc: number | null; totalCancel: number | null; totalRefundDoc: number | null; totalRefund: number | null; netTotalDoc: number | null; netTotal: number | null } = { fromDate: null, toDate: null, paymentMethod: null, totalBilledDoc: null, totalBilled: null, totalCancelDoc: null, totalCancel: null, totalRefundDoc: null, totalRefund: null, netTotalDoc: null, netTotal: null };

  protected enumController: { channelType: Record<string, string>[] } = { channelType: [] };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-by-bill-class-by-user-by-payment-methord-xhtml');
    this.channelReportTemplateControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTemplateController.fromDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.fromDate */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.fromDate', error); },
    });
    this.channelReportTemplateControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTemplateController.toDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.toDate */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.toDate', error); },
    });
    this.channelReportTemplateControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.channelReportTemplateController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.paymentMethod', error); },
    });
    this.enumControllerApi.getChannelType().subscribe({
      next: (value) => { this.enumController.channelType = value;  },
      error: (error: unknown) => { console.error('enumController.channelType', error); },
    });
    this.channelReportTemplateControllerApi.getTotalBilledDoc().subscribe({
      next: (value) => { this.channelReportTemplateController.totalBilledDoc = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.totalBilledDoc', error); },
    });
    this.channelReportTemplateControllerApi.getTotalBilled().subscribe({
      next: (value) => { this.channelReportTemplateController.totalBilled = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.totalBilled', error); },
    });
    this.channelReportTemplateControllerApi.getTotalCancelDoc().subscribe({
      next: (value) => { this.channelReportTemplateController.totalCancelDoc = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.totalCancelDoc', error); },
    });
    this.channelReportTemplateControllerApi.getTotalCancel().subscribe({
      next: (value) => { this.channelReportTemplateController.totalCancel = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.totalCancel', error); },
    });
    this.channelReportTemplateControllerApi.getTotalRefundDoc().subscribe({
      next: (value) => { this.channelReportTemplateController.totalRefundDoc = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.totalRefundDoc', error); },
    });
    this.channelReportTemplateControllerApi.getTotalRefund().subscribe({
      next: (value) => { this.channelReportTemplateController.totalRefund = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.totalRefund', error); },
    });
    this.channelReportTemplateControllerApi.getNetTotalDoc().subscribe({
      next: (value) => { this.channelReportTemplateController.netTotalDoc = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.netTotalDoc', error); },
    });
    this.channelReportTemplateControllerApi.getNetTotal().subscribe({
      next: (value) => { this.channelReportTemplateController.netTotal = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.netTotal', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannel$2().subscribe({
      next: (value) => { this.paymentMethodsForChannelOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannel~2 items', error); },
    });
    this.enumControllerApi.getChannelType().subscribe({
      next: (value) => { this.channelTypeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.channelType items', error); },
    });
  }

  protected channelBillClassListByPaymentMethord(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: channelReportTemplateController.channelBillClassListByPaymentMethord
    // business logic not yet extracted for channelBillClassListByPaymentMethord — see eir::uir's module docs
    console.warn("channelBillClassListByPaymentMethord: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
