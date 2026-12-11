import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { CommonReportApi } from '../api/common-report.api';

@Component({
  selector: 'app-report-cashier-item-count-by-user',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createUserOPDSeviceCount()" data-legacy-body>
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): au:department bound to department not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="onlyHosFee" type="checkbox" formControlName="onlyHosFee" />
      <!-- TODO(widget-attributes): attributes bound to onlyHosFee not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="onlyStaffFee" type="checkbox" formControlName="onlyStaffFee" />
      <!-- TODO(widget-attributes): attributes bound to onlyStaffFee not reproduced: class -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to commonReport.itemCountRows not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.itemCountRowsCancel not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.itemCountRowsRefund not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
      <!-- TODO(p:ajax event=change listener=#&#123;commonReport.listnerHosFee&#125; process=&#64;this update=cbStaff &#64;this) bound to onlyHosFee: ajax_update_search_expression:&#64;this -->
      <!-- TODO(p:ajax event=change listener=#&#123;commonReport.listnerStaffFee&#125; process=&#64;this update=cbHos &#64;this) bound to onlyStaffFee: ajax_update_search_expression:&#64;this -->
    </form>
  `,
})
export class ReportCashierItemCountByUserComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string } = { name: '', fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    onlyHosFee: [false],
    onlyStaffFee: [false],
  });


  protected commonReport: { fromDate: string | null; toDate: string | null; onlyHosFee: boolean | null; onlyStaffFee: boolean | null; billTotalStaff: number | null; billTotalHos: number | null; billTotal: number | null; billTotalCancelStaff: number | null; billTotalCancelHos: number | null; billTotalCancel: number | null; billTotalRefundStaff: number | null; billTotalRefundHos: number | null; billTotalRefund: number | null } = { fromDate: null, toDate: null, onlyHosFee: null, onlyStaffFee: null, billTotalStaff: null, billTotalHos: null, billTotal: null, billTotalCancelStaff: null, billTotalCancelHos: null, billTotalCancel: null, billTotalRefundStaff: null, billTotalRefundHos: null, billTotalRefund: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly commonReportApi: CommonReportApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.commonReportApi.getFromDate().subscribe({
      next: (value) => { this.commonReport.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.fromDate', error); },
    });
    this.commonReportApi.getToDate().subscribe({
      next: (value) => { this.commonReport.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.toDate', error); },
    });
    this.commonReportApi.getOnlyHosFee().subscribe({
      next: (value) => { this.commonReport.onlyHosFee = value; /* TODO(read): scalar_control_not_proven: commonReport.onlyHosFee */ },
      error: (error: unknown) => { console.error('commonReport.onlyHosFee', error); },
    });
    this.commonReportApi.getOnlyStaffFee().subscribe({
      next: (value) => { this.commonReport.onlyStaffFee = value; /* TODO(read): scalar_control_not_proven: commonReport.onlyStaffFee */ },
      error: (error: unknown) => { console.error('commonReport.onlyStaffFee', error); },
    });
    this.commonReportApi.getBillTotalStaff().subscribe({
      next: (value) => { this.commonReport.billTotalStaff = value;  },
      error: (error: unknown) => { console.error('commonReport.billTotalStaff', error); },
    });
    this.commonReportApi.getBillTotalHos().subscribe({
      next: (value) => { this.commonReport.billTotalHos = value;  },
      error: (error: unknown) => { console.error('commonReport.billTotalHos', error); },
    });
    this.commonReportApi.getBillTotal().subscribe({
      next: (value) => { this.commonReport.billTotal = value;  },
      error: (error: unknown) => { console.error('commonReport.billTotal', error); },
    });
    this.commonReportApi.getBillTotalCancelStaff().subscribe({
      next: (value) => { this.commonReport.billTotalCancelStaff = value;  },
      error: (error: unknown) => { console.error('commonReport.billTotalCancelStaff', error); },
    });
    this.commonReportApi.getBillTotalCancelHos().subscribe({
      next: (value) => { this.commonReport.billTotalCancelHos = value;  },
      error: (error: unknown) => { console.error('commonReport.billTotalCancelHos', error); },
    });
    this.commonReportApi.getBillTotalCancel().subscribe({
      next: (value) => { this.commonReport.billTotalCancel = value;  },
      error: (error: unknown) => { console.error('commonReport.billTotalCancel', error); },
    });
    this.commonReportApi.getBillTotalRefundStaff().subscribe({
      next: (value) => { this.commonReport.billTotalRefundStaff = value;  },
      error: (error: unknown) => { console.error('commonReport.billTotalRefundStaff', error); },
    });
    this.commonReportApi.getBillTotalRefundHos().subscribe({
      next: (value) => { this.commonReport.billTotalRefundHos = value;  },
      error: (error: unknown) => { console.error('commonReport.billTotalRefundHos', error); },
    });
    this.commonReportApi.getBillTotalRefund().subscribe({
      next: (value) => { this.commonReport.billTotalRefund = value;  },
      error: (error: unknown) => { console.error('commonReport.billTotalRefund', error); },
    });
  }

  protected createUserOPDSeviceCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: commonReport.createUserOPDSeviceCount
    // business logic not yet extracted for createUserOPDSeviceCount — see eir::uir's module docs
    console.warn("createUserOPDSeviceCount: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
