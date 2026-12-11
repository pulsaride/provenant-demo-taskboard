import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { ReportControllerApi } from '../api/report-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-debtor-settlement',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All</option>
        @for (item of creditCompaniesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="selectedVoucherStatusOnDebtorSettlement" formControlName="selectedVoucherStatusOnDebtorSettlement">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of voucherStatusOnDebtorSettlementOptions(); track $index) {
          <option [ngValue]="item">{{ item }}</option>
        }
      </select>
      <button type="button" (click)="createDebtorSettlement()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="exportDebtorSettlementReportToPdf()" [disabled]="submitting()">PDF </button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <span>{{ displayValues.name }}</span>
      <!-- TODO(widget): p:dataTable bound to reportController.billItems not emitted: endpoint_not_available -->
    </form>
  `,
})
export class DebtorSettlementComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly creditCompaniesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly voucherStatusOnDebtorSettlementOptions = signal<ReadonlyArray<string>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; name: string } = { fromDate: '', toDate: '', name: '' };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    selectedVoucherStatusOnDebtorSettlement: [''],
  });


  protected reportController: { fromDate: string | null; toDate: string | null; selectedVoucherStatusOnDebtorSettlement: string | null; voucherStatusOnDebtorSettlement: string[]; netTotal: number | null } = { fromDate: null, toDate: null, selectedVoucherStatusOnDebtorSettlement: null, voucherStatusOnDebtorSettlement: [], netTotal: null };

  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly reportControllerApi: ReportControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportController.fromDate = value; /* TODO(read): scalar_control_not_proven: reportController.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.fromDate', error); },
    });
    this.reportControllerApi.getToDate().subscribe({
      next: (value) => { this.reportController.toDate = value; /* TODO(read): scalar_control_not_proven: reportController.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.toDate', error); },
    });
    this.reportControllerApi.getSelectedVoucherStatusOnDebtorSettlement().subscribe({
      next: (value) => { this.reportController.selectedVoucherStatusOnDebtorSettlement = value; if (value != null) { this.form.patchValue({ selectedVoucherStatusOnDebtorSettlement: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.selectedVoucherStatusOnDebtorSettlement', error); },
    });
    this.reportControllerApi.getVoucherStatusOnDebtorSettlement().subscribe({
      next: (value) => { this.reportController.voucherStatusOnDebtorSettlement = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.voucherStatusOnDebtorSettlement', error); },
    });
    this.reportControllerApi.getNetTotal().subscribe({
      next: (value) => { this.reportController.netTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.netTotal', error); },
    });
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
    this.reportControllerApi.getVoucherStatusOnDebtorSettlement().subscribe({
      next: (value) => { this.voucherStatusOnDebtorSettlementOptions.set(value as unknown as ReadonlyArray<string>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportController.voucherStatusOnDebtorSettlement items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('selectedVoucherStatusOnDebtorSettlement', this.voucherStatusOnDebtorSettlementOptions(), (item) => item);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected createDebtorSettlement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.createDebtorSettlement
    // business logic not yet extracted for createDebtorSettlement — see eir::uir's module docs
    console.warn("createDebtorSettlement: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportDebtorSettlementReportToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.exportDebtorSettlementReportToPdf
    // business logic not yet extracted for exportDebtorSettlementReportToPdf — see eir::uir's module docs
    console.warn("exportDebtorSettlementReportToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
