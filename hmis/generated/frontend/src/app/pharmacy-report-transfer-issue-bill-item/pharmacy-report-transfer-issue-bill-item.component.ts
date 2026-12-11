import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ReportsTransferApi } from '../api/reports-transfer.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';
import { ReportsTransferTransferIssueBillItemDtosView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-transfer-issue-bill-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillDepartmentTransfersIssueByBillItem()" data-legacy-body>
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
      <!-- TODO(widget): p:dataTable bound to reportsTransfer.transferIssueBillItemDtos not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReportTransferIssueBillItemCostRateVisible" type="checkbox" formControlName="pharmacyReportTransferIssueBillItemCostRateVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReportTransferIssueBillItemCostValueVisible" type="checkbox" formControlName="pharmacyReportTransferIssueBillItemCostValueVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReportTransferIssueBillItemRetailRateVisible" type="checkbox" formControlName="pharmacyReportTransferIssueBillItemRetailRateVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReportTransferIssueBillItemRetailValueVisible" type="checkbox" formControlName="pharmacyReportTransferIssueBillItemRetailValueVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReportTransferIssueBillItemPurchaseRateVisible" type="checkbox" formControlName="pharmacyReportTransferIssueBillItemPurchaseRateVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReportTransferIssueBillItemPurchaseValueVisible" type="checkbox" formControlName="pharmacyReportTransferIssueBillItemPurchaseValueVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReportTransferIssueBillItemTransferRateVisible" type="checkbox" formControlName="pharmacyReportTransferIssueBillItemTransferRateVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReportTransferIssueBillItemTransferValueVisible" type="checkbox" formControlName="pharmacyReportTransferIssueBillItemTransferValueVisible" />
      <!-- TODO(f:ajax event= update=tblScreen) bound to pharmacyReportTransferIssueBillItemCostRateVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tblScreen) bound to pharmacyReportTransferIssueBillItemCostValueVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tblScreen) bound to pharmacyReportTransferIssueBillItemRetailRateVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tblScreen) bound to pharmacyReportTransferIssueBillItemRetailValueVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tblScreen) bound to pharmacyReportTransferIssueBillItemPurchaseRateVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tblScreen) bound to pharmacyReportTransferIssueBillItemPurchaseValueVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tblScreen) bound to pharmacyReportTransferIssueBillItemTransferRateVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tblScreen) bound to pharmacyReportTransferIssueBillItemTransferValueVisible: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class PharmacyReportTransferIssueBillItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    fromDepartment: [''],
    toDepartment: [''],
    pharmacyReportTransferIssueBillItemCostRateVisible: [false],
    pharmacyReportTransferIssueBillItemCostValueVisible: [false],
    pharmacyReportTransferIssueBillItemRetailRateVisible: [false],
    pharmacyReportTransferIssueBillItemRetailValueVisible: [false],
    pharmacyReportTransferIssueBillItemPurchaseRateVisible: [false],
    pharmacyReportTransferIssueBillItemPurchaseValueVisible: [false],
    pharmacyReportTransferIssueBillItemTransferRateVisible: [false],
    pharmacyReportTransferIssueBillItemTransferValueVisible: [false],
  });


  protected reportsTransfer: { fromDate: string | null; toDate: string | null; transferIssueBillItemDtos: ReportsTransferTransferIssueBillItemDtosView[] } = { fromDate: null, toDate: null, transferIssueBillItemDtos: [] };

  protected userSettingsController: { pharmacyReportTransferIssueBillItemCostRateVisible: boolean | null; pharmacyReportTransferIssueBillItemCostValueVisible: boolean | null; pharmacyReportTransferIssueBillItemRetailRateVisible: boolean | null; pharmacyReportTransferIssueBillItemRetailValueVisible: boolean | null; pharmacyReportTransferIssueBillItemPurchaseRateVisible: boolean | null; pharmacyReportTransferIssueBillItemPurchaseValueVisible: boolean | null; pharmacyReportTransferIssueBillItemTransferRateVisible: boolean | null; pharmacyReportTransferIssueBillItemTransferValueVisible: boolean | null } = { pharmacyReportTransferIssueBillItemCostRateVisible: null, pharmacyReportTransferIssueBillItemCostValueVisible: null, pharmacyReportTransferIssueBillItemRetailRateVisible: null, pharmacyReportTransferIssueBillItemRetailValueVisible: null, pharmacyReportTransferIssueBillItemPurchaseRateVisible: null, pharmacyReportTransferIssueBillItemPurchaseValueVisible: null, pharmacyReportTransferIssueBillItemTransferRateVisible: null, pharmacyReportTransferIssueBillItemTransferValueVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly reportsTransferApi: ReportsTransferApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_report_transfer_issue_bill_item_report_print?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/reports/disbursement_reports/pharmacy_report_transfer_issue_bill_item.xhtml@5767)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/reports/disbursement_reports/pharmacy_report_transfer_issue_bill_item.xhtml)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToReprintPharmacyTransferIssueByIdWithParam(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/reports/disbursement_reports/pharmacy_report_transfer_issue_bill_item.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_reprint_transfer_isssue?faces-redirect=true" -> /pharmacy-reprint-transfer-isssue; action method navigateToReprintPharmacyTransferIssueByIdWithParam(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/reports/disbursement_reports/pharmacy_report_transfer_issue_bill_item.xhtml)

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
    this.userSettingsControllerApi.getPharmacyReportTransferIssueBillItemCostRateVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReportTransferIssueBillItemCostRateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReportTransferIssueBillItemCostRateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReportTransferIssueBillItemCostRateVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReportTransferIssueBillItemCostValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReportTransferIssueBillItemCostValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReportTransferIssueBillItemCostValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReportTransferIssueBillItemCostValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReportTransferIssueBillItemRetailRateVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReportTransferIssueBillItemRetailRateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReportTransferIssueBillItemRetailRateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReportTransferIssueBillItemRetailRateVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReportTransferIssueBillItemRetailValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReportTransferIssueBillItemRetailValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReportTransferIssueBillItemRetailValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReportTransferIssueBillItemRetailValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReportTransferIssueBillItemPurchaseRateVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReportTransferIssueBillItemPurchaseRateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReportTransferIssueBillItemPurchaseRateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReportTransferIssueBillItemPurchaseRateVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReportTransferIssueBillItemPurchaseValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReportTransferIssueBillItemPurchaseValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReportTransferIssueBillItemPurchaseValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReportTransferIssueBillItemPurchaseValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReportTransferIssueBillItemTransferRateVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReportTransferIssueBillItemTransferRateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReportTransferIssueBillItemTransferRateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReportTransferIssueBillItemTransferRateVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReportTransferIssueBillItemTransferValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReportTransferIssueBillItemTransferValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReportTransferIssueBillItemTransferValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReportTransferIssueBillItemTransferValueVisible', error); },
    });
    this.reportsTransferApi.getTransferIssueBillItemDtos().subscribe({
      next: (value) => { this.reportsTransfer.transferIssueBillItemDtos = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.transferIssueBillItemDtos', error); },
    });
  }

  protected fillDepartmentTransfersIssueByBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: reportsTransfer.fillDepartmentTransfersIssueByBillItem
    // business logic not yet extracted for fillDepartmentTransfersIssueByBillItem — see eir::uir's module docs
    console.warn("fillDepartmentTransfersIssueByBillItem: business logic not yet extracted — see eir::uir's module docs");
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
