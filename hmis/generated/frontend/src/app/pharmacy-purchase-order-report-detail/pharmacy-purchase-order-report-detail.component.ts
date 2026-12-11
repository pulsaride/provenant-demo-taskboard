import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CommonReportApi } from '../api/common-report.api';

@Component({
  selector: 'app-pharmacy-purchase-order-report-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="departmentId" type="text" formControlName="departmentId" />
      <button type="button" (click)="createPurchaseOrderDetailApprovedTable()" [disabled]="submitting()">Fill Approved PO</button>
      <button type="button" (click)="createPurchaseOrderDetailNotApprovedTable()" [disabled]="submitting()">Fill Not Approved PO</button>
      <button type="button" (click)="createPurchaseOrderDetailAllTable()" [disabled]="submitting()">Fill All PO</button>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to commonReport.bills not emitted: table_attributes_unsupported (column:headerText, sortBy) -->
      <button type="button" routerLink="/pharmacy-reprint-po">pharmacy-reprint-po</button>
    </form>
  `,
})
export class PharmacyPurchaseOrderReportDetailComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string } = { name: '', fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [''],
    departmentId: [''],
  });


  protected commonReport: { fromDate: string | null; toDate: string | null; departmentId: string | null; pharmacyCashBilledBillTotals: number | null; pharmacyCreditBilledBillTotals: number | null } = { fromDate: null, toDate: null, departmentId: null, pharmacyCashBilledBillTotals: null, pharmacyCreditBilledBillTotals: null };

  constructor(
    private readonly fb: FormBuilder,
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
    this.commonReportApi.getDepartmentId().subscribe({
      next: (value) => { this.commonReport.departmentId = value; if (value != null) { this.form.patchValue({ departmentId: value }); } },
      error: (error: unknown) => { console.error('commonReport.departmentId', error); },
    });
    this.commonReportApi.getPharmacyCashBilledBillTotals().subscribe({
      next: (value) => { this.commonReport.pharmacyCashBilledBillTotals = value;  },
      error: (error: unknown) => { console.error('commonReport.pharmacyCashBilledBillTotals', error); },
    });
    this.commonReportApi.getPharmacyCreditBilledBillTotals().subscribe({
      next: (value) => { this.commonReport.pharmacyCreditBilledBillTotals = value;  },
      error: (error: unknown) => { console.error('commonReport.pharmacyCreditBilledBillTotals', error); },
    });
  }

  protected createPurchaseOrderDetailApprovedTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReport.createPurchaseOrderDetailApprovedTable
    // business logic not yet extracted for createPurchaseOrderDetailApprovedTable — see eir::uir's module docs
    console.warn("createPurchaseOrderDetailApprovedTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createPurchaseOrderDetailNotApprovedTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReport.createPurchaseOrderDetailNotApprovedTable
    // business logic not yet extracted for createPurchaseOrderDetailNotApprovedTable — see eir::uir's module docs
    console.warn("createPurchaseOrderDetailNotApprovedTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createPurchaseOrderDetailAllTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReport.createPurchaseOrderDetailAllTable
    // business logic not yet extracted for createPurchaseOrderDetailAllTable — see eir::uir's module docs
    console.warn("createPurchaseOrderDetailAllTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
