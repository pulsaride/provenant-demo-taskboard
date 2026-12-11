import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ReportsTransferApi } from '../api/reports-transfer.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';

@Component({
  selector: 'app-pharmacy-report-transfer-receive-bill',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillDepartmentTransfersReceiveByBillDto()" data-legacy-body>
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
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <label for="fromDate">From</label>
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <label for="toDate">To</label>
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <label for="fromDepartment">Transfer From</label>
      <input id="fromDepartment" type="text" autocomplete="off" [value]="label_fromDepartment()" (input)="suggest_fromDepartment($any($event.target).value)" (blur)="blur_fromDepartment()" />
      <ul role="listbox" [hidden]="suggestions_fromDepartment().length === 0">@for (suggestion of suggestions_fromDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_fromDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: class, inputStyleClass -->
      <label for="toDepartment">Transfer To</label>
      <input id="toDepartment" type="text" autocomplete="off" [value]="label_toDepartment()" (input)="suggest_toDepartment($any($event.target).value)" (blur)="blur_toDepartment()" />
      <ul role="listbox" [hidden]="suggestions_toDepartment().length === 0">@for (suggestion of suggestions_toDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_toDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: class, inputStyleClass -->
      <button type="submit" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:dataTable bound to reportsTransfer.transferReceiveDtos not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReportTransferReceiveBillPurchaseValueVisible" type="checkbox" formControlName="pharmacyReportTransferReceiveBillPurchaseValueVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReportTransferReceiveBillSaleValueVisible" type="checkbox" formControlName="pharmacyReportTransferReceiveBillSaleValueVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReportTransferReceiveBillCostValueVisible" type="checkbox" formControlName="pharmacyReportTransferReceiveBillCostValueVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReportTransferReceiveBillTransferValueVisible" type="checkbox" formControlName="pharmacyReportTransferReceiveBillTransferValueVisible" />
      <!-- TODO(widget): p:dataTable bound to reportsTransfer.transferReceiveDtos not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
      <!-- TODO(f:ajax event= update=tblScreen) bound to pharmacyReportTransferReceiveBillPurchaseValueVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tblScreen) bound to pharmacyReportTransferReceiveBillSaleValueVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tblScreen) bound to pharmacyReportTransferReceiveBillCostValueVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tblScreen) bound to pharmacyReportTransferReceiveBillTransferValueVisible: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class PharmacyReportTransferReceiveBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    fromDepartment: [''],
    toDepartment: [''],
    pharmacyReportTransferReceiveBillPurchaseValueVisible: [false],
    pharmacyReportTransferReceiveBillSaleValueVisible: [false],
    pharmacyReportTransferReceiveBillCostValueVisible: [false],
    pharmacyReportTransferReceiveBillTransferValueVisible: [false],
  });


  protected reportsTransfer: { fromDate: string | null; toDate: string | null; purchaseValue: number | null; saleValue: number | null; costValue: number | null; transferValue: number | null } = { fromDate: null, toDate: null, purchaseValue: null, saleValue: null, costValue: null, transferValue: null };

  protected userSettingsController: { pharmacyReportTransferReceiveBillPurchaseValueVisible: boolean | null; pharmacyReportTransferReceiveBillSaleValueVisible: boolean | null; pharmacyReportTransferReceiveBillCostValueVisible: boolean | null; pharmacyReportTransferReceiveBillTransferValueVisible: boolean | null } = { pharmacyReportTransferReceiveBillPurchaseValueVisible: null, pharmacyReportTransferReceiveBillSaleValueVisible: null, pharmacyReportTransferReceiveBillCostValueVisible: null, pharmacyReportTransferReceiveBillTransferValueVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly reportsTransferApi: ReportsTransferApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_report_transfer_receive_bill_print?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/reports/disbursement_reports/pharmacy_report_transfer_receive_bill.xhtml@5213)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/reports/disbursement_reports/pharmacy_report_transfer_receive_bill.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportsTransferApi.getFromDate().subscribe({
      next: (value) => { this.reportsTransfer.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('reportsTransfer.fromDate', error); },
    });
    this.reportsTransferApi.getToDate().subscribe({
      next: (value) => { this.reportsTransfer.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('reportsTransfer.toDate', error); },
    });
    this.userSettingsControllerApi.getPharmacyReportTransferReceiveBillPurchaseValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReportTransferReceiveBillPurchaseValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReportTransferReceiveBillPurchaseValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReportTransferReceiveBillPurchaseValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReportTransferReceiveBillSaleValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReportTransferReceiveBillSaleValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReportTransferReceiveBillSaleValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReportTransferReceiveBillSaleValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReportTransferReceiveBillCostValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReportTransferReceiveBillCostValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReportTransferReceiveBillCostValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReportTransferReceiveBillCostValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReportTransferReceiveBillTransferValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReportTransferReceiveBillTransferValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReportTransferReceiveBillTransferValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReportTransferReceiveBillTransferValueVisible', error); },
    });
    this.reportsTransferApi.getPurchaseValue().subscribe({
      next: (value) => { this.reportsTransfer.purchaseValue = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.purchaseValue', error); },
    });
    this.reportsTransferApi.getSaleValue().subscribe({
      next: (value) => { this.reportsTransfer.saleValue = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.saleValue', error); },
    });
    this.reportsTransferApi.getCostValue().subscribe({
      next: (value) => { this.reportsTransfer.costValue = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.costValue', error); },
    });
    this.reportsTransferApi.getTransferValue().subscribe({
      next: (value) => { this.reportsTransfer.transferValue = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.transferValue', error); },
    });
  }

  protected fillDepartmentTransfersReceiveByBillDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: reportsTransfer.fillDepartmentTransfersReceiveByBillDto
    // business logic not yet extracted for fillDepartmentTransfersReceiveByBillDto — see eir::uir's module docs
    console.warn("fillDepartmentTransfersReceiveByBillDto: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_fromDepartment = signal<readonly Record<string, string>[]>([]);
  protected readonly label_fromDepartment = signal<string>('');

  protected suggest_fromDepartment(text: string): void {
    this.label_fromDepartment.set(text);
    this.form.get('fromDepartment')?.setValue('');
    if (text.length < 1) {
      this.suggestions_fromDepartment.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_fromDepartment.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_fromDepartment(suggestion: Record<string, string>): void {
    this.label_fromDepartment.set(suggestion['label']);
    this.form.get('fromDepartment')?.setValue(suggestion['value']);
    this.suggestions_fromDepartment.set([]);
  }

  protected blur_fromDepartment(): void {
    this.suggestions_fromDepartment.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('fromDepartment')?.value === '') {
      this.label_fromDepartment.set('');
    }
  }

  protected readonly suggestions_toDepartment = signal<readonly Record<string, string>[]>([]);
  protected readonly label_toDepartment = signal<string>('');

  protected suggest_toDepartment(text: string): void {
    this.label_toDepartment.set(text);
    this.form.get('toDepartment')?.setValue('');
    if (text.length < 1) {
      this.suggestions_toDepartment.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_toDepartment.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_toDepartment(suggestion: Record<string, string>): void {
    this.label_toDepartment.set(suggestion['label']);
    this.form.get('toDepartment')?.setValue(suggestion['value']);
    this.suggestions_toDepartment.set([]);
  }

  protected blur_toDepartment(): void {
    this.suggestions_toDepartment.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('toDepartment')?.value === '') {
      this.label_toDepartment.set('');
    }
  }
}
