import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ReportsTransferApi } from '../api/reports-transfer.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';
import { ReportsTransferTransferListView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-transfer-issue-bill-summery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createTransferIssueBillSummeryWithFromAndTo()" data-legacy-body>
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
      <!-- TODO(widget): p:dataTable bound to reportsTransfer.transferList not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReportTransferIssueBillSummeryPurchaseValueVisible" type="checkbox" formControlName="pharmacyReportTransferIssueBillSummeryPurchaseValueVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReportTransferIssueBillSummeryCostValueVisible" type="checkbox" formControlName="pharmacyReportTransferIssueBillSummeryCostValueVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReportTransferIssueBillSummeryRetailValueVisible" type="checkbox" formControlName="pharmacyReportTransferIssueBillSummeryRetailValueVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReportTransferIssueBillSummeryTransferValueVisible" type="checkbox" formControlName="pharmacyReportTransferIssueBillSummeryTransferValueVisible" />
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyReportTransferIssueBillSummeryPurchaseValueVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyReportTransferIssueBillSummeryCostValueVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyReportTransferIssueBillSummeryRetailValueVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= update=tbl) bound to pharmacyReportTransferIssueBillSummeryTransferValueVisible: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class PharmacyReportTransferIssueBillSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    fromDepartment: [''],
    toDepartment: [''],
    pharmacyReportTransferIssueBillSummeryPurchaseValueVisible: [false],
    pharmacyReportTransferIssueBillSummeryCostValueVisible: [false],
    pharmacyReportTransferIssueBillSummeryRetailValueVisible: [false],
    pharmacyReportTransferIssueBillSummeryTransferValueVisible: [false],
  });


  protected reportsTransfer: { fromDate: string | null; toDate: string | null; transferList: ReportsTransferTransferListView[] } = { fromDate: null, toDate: null, transferList: [] };

  protected userSettingsController: { pharmacyReportTransferIssueBillSummeryPurchaseValueVisible: boolean | null; pharmacyReportTransferIssueBillSummeryCostValueVisible: boolean | null; pharmacyReportTransferIssueBillSummeryRetailValueVisible: boolean | null; pharmacyReportTransferIssueBillSummeryTransferValueVisible: boolean | null } = { pharmacyReportTransferIssueBillSummeryPurchaseValueVisible: null, pharmacyReportTransferIssueBillSummeryCostValueVisible: null, pharmacyReportTransferIssueBillSummeryRetailValueVisible: null, pharmacyReportTransferIssueBillSummeryTransferValueVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly reportsTransferApi: ReportsTransferApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_report_transfer_issue_bill_summery_print?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/reports/disbursement_reports/pharmacy_report_transfer_issue_bill_summery.xhtml@5160)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/reports/disbursement_reports/pharmacy_report_transfer_issue_bill_summery.xhtml)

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
    this.userSettingsControllerApi.getPharmacyReportTransferIssueBillSummeryPurchaseValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReportTransferIssueBillSummeryPurchaseValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReportTransferIssueBillSummeryPurchaseValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReportTransferIssueBillSummeryPurchaseValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReportTransferIssueBillSummeryCostValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReportTransferIssueBillSummeryCostValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReportTransferIssueBillSummeryCostValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReportTransferIssueBillSummeryCostValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReportTransferIssueBillSummeryRetailValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReportTransferIssueBillSummeryRetailValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReportTransferIssueBillSummeryRetailValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReportTransferIssueBillSummeryRetailValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReportTransferIssueBillSummeryTransferValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReportTransferIssueBillSummeryTransferValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReportTransferIssueBillSummeryTransferValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReportTransferIssueBillSummeryTransferValueVisible', error); },
    });
    this.reportsTransferApi.getTransferList().subscribe({
      next: (value) => { this.reportsTransfer.transferList = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.transferList', error); },
    });
  }

  protected createTransferIssueBillSummeryWithFromAndTo(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: reportsTransfer.createTransferIssueBillSummeryWithFromAndTo
    // business logic not yet extracted for createTransferIssueBillSummeryWithFromAndTo — see eir::uir's module docs
    console.warn("createTransferIssueBillSummeryWithFromAndTo: business logic not yet extracted — see eir::uir's module docs");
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
