import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { ChannelReportControllerApi } from '../api/channel-report-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-service-category-list-by-user-shift',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><i class="fa fa-money-bill-wave mt-2"></i>&ngsp;<label class="mx-2 mt-2">Channel Service Category By User Shift</label></span></div>
          <div class="ui-panel-content">
            <div class="row g-3 align-items-end mb-3">
              <div class="col-md-3">
                <label for="fromDate" class="d-block mb-1"><i class="fa fa-calendar me-1"></i> From </label>
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
              </div>
              <div class="col-md-3">
                <label for="toDate" class="d-block mb-1"><i class="fa fa-calendar me-1"></i> To </label>
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
              </div>
              <div class="col-md-3">
                <!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field -->
                <label class="d-block mb-1"><i class="fas fa-user me-1"></i> User </label>
                <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
              </div>
              <div class="col-md-3">
                <button type="button" (click)="listShiftStartBills()" [disabled]="submitting()">Process </button>
              </div>
            </div>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to channelReportController.shiftStartBills not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <label>Shift Start Date :</label>
            <span>{{ displayValues.billingStartDate }}</span>
            <label class="mx-3">Shift End Date :</label>
            <label class="mx-3">Cashier Name :</label>
            <span>{{ displayValues.cashierUserName }}</span>
      <!-- TODO(widget): p:dataTable bound to channelReportController.categorywiseDetailsWrapperDTO.dtoList not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to channelReportController.categorywiseDetailsWrapperDTO.opdBundle.rows not emitted: table_attributes_unsupported (column:class, column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to channelReportController.categorywiseDetailsWrapperDTO.pharmacyBundle.rows not emitted: table_attributes_unsupported (column:class, column:rendered) -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(widget): p:selectCheckboxMenu bound to categoryList not emitted: widget_not_proven -->
            <!-- TODO(widget): p:selectCheckboxMenu bound to paymentMethods not emitted: widget_not_proven -->
            <button type="button" (click)="updateChannelBookingBillsForShitEndFromChannelReportController()" [disabled]="submitting()">Apply Filters</button>
            <!-- TODO(widget): p:fileDownload bound to channelSummaryCollectionReportAsExcel not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to channelReportController.bookingsByShiftDto.cashierUserName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to channelReportController.bookingsByShiftDto.shiftStartAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to channelReportController.bookingsByShiftDto.shiftEndAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to channelReportController.bookingsByShiftDto.processedBy not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to channelReportController.bookingsByShiftDto.processDate not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to channelReportController.bookingsByShiftDto.sections not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to channelReportController.bookingsByShiftDto.summeryDtos not emitted: table_attributes_unsupported (columns) -->
      <!-- TODO(widget): ui:repeat bound to channelReportController.bookingsByShiftDto.collections not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to channelReportController.bookingsByShiftDto.grandCollectionTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to channelReportController.bookingsByShiftDto.totalValidAppoinments not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to channelReportController.bookingsByShiftDto.allCancelAppoinments not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to channelReportController.bookingsByShiftDto.allRefundAppoinments not emitted: endpoint_not_available -->
          </div>
        </div>
      }
      <!-- TODO(p:commandButton class=ui-button-info event=action) bound to offset:62686: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ServiceCategoryListByUserShiftComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { billingStartDate: string; cashierUserName: string } = { billingStartDate: '', cashierUserName: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected channelReportController: { fromDate: string | null; toDate: string | null; paymentMethods: PaymentMethod[] } = { fromDate: null, toDate: null, paymentMethods: [] };

  protected enumController: { paymentMethodsForChannelSettling: Record<string, string>[] } = { paymentMethodsForChannelSettling: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly channelReportControllerApi: ChannelReportControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/channel/service_category_list_by_user_shift.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-service-category-list-by-user-shift-xhtml');
    this.channelReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportController.fromDate', error); },
    });
    this.channelReportControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelReportController.toDate', error); },
    });
    this.channelReportControllerApi.getPaymentMethods().subscribe({
      next: (value) => { this.channelReportController.paymentMethods = value;  },
      error: (error: unknown) => { console.error('channelReportController.paymentMethods', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelSettling().subscribe({
      next: (value) => { this.enumController.paymentMethodsForChannelSettling = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelSettling', error); },
    });
  }

  protected listShiftStartBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: channelReportController.listShiftStartBills
    // business logic not yet extracted for listShiftStartBills — see eir::uir's module docs
    console.warn("listShiftStartBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updateChannelBookingBillsForShitEndFromChannelReportController(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: channelReportController.updateChannelBookingBillsForShitEndFromChannelReportController
    // business logic not yet extracted for updateChannelBookingBillsForShitEndFromChannelReportController — see eir::uir's module docs
    console.warn("updateChannelBookingBillsForShitEndFromChannelReportController: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
