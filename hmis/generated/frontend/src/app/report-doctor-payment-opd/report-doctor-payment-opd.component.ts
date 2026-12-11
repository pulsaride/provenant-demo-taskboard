import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BillPackageMedicalControllerApi } from '../api/bill-package-medical-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-report-doctor-payment-opd',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:autoComplete bound to currentStaff not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="fillDocPayingBillFee()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="createOtherPackageBillItems()" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to searchController.billItems not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class ReportDoctorPaymentOpdComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected searchController: { fromDate: string | null; toDate: string | null; totalPaying: number | null } = { fromDate: null, toDate: null, totalPaying: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly billPackageMedicalControllerApi: BillPackageMedicalControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/reportCashier/report_doctor_payment_opd.xhtml@2681)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getTotalPaying().subscribe({
      next: (value) => { this.searchController.totalPaying = value;  },
      error: (error: unknown) => { console.error('searchController.totalPaying', error); },
    });
  }

  protected fillDocPayingBillFee(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: searchController.fillDocPayingBillFee
    // business logic not yet extracted for fillDocPayingBillFee — see eir::uir's module docs
    console.warn("fillDocPayingBillFee: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createOtherPackageBillItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billPackageMedicalControllerApi.createOtherPackageBillItems().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createOtherPackageBillItems', error);
        this.submitting.set(false);
      },
    });
  }
}
