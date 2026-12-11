import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PharmacySaleReportControllerApi } from '../api/pharmacy-sale-report-controller.api';
import { PharmacySaleReportControllerPharmacyGrnBillItemDTOSView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-grn-billitem',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="createGRNBillItemTable()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to ins not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="refBillNo" type="text" formControlName="refBillNo" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billNo" type="text" formControlName="billNo" />
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <button type="submit" class="ui-button-success m-1" [disabled]="submitting()">Process</button>
      <button type="submit" class="ui-button-info m-1" [disabled]="submitting()">Download </button>
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.pharmacyGrnBillItemDTOS not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup) -->
      <button type="button" routerLink="/pharmacy-report-grn-billitem-print">pharmacy-report-grn-billitem-print</button>
    </form>
  `,
})
export class PharmacyReportGrnBillitemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    refBillNo: [''],
    billNo: [''],
  });


  protected pharmacySaleReportController: { fromDate: string | null; toDate: string | null; totalFreeQuantity: number | null; totalPurchaseValue: number | null; pharmacyGrnBillItemDTOS: PharmacySaleReportControllerPharmacyGrnBillItemDTOSView[] } = { fromDate: null, toDate: null, totalFreeQuantity: null, totalPurchaseValue: null, pharmacyGrnBillItemDTOS: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacySaleReportControllerApi: PharmacySaleReportControllerApi,
  ) {}
  // TODO(nav): outcome "/pharmacy/pharmacy_grn_bill?faces-redirect=true" -> /pharmacy-grn-bill; action method navigateToViewGrnBillFromGRNBillItemReport(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_report_grn_billitem.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_reprint_po_bill?faces-redirect=true" -> /pharmacy-reprint-po-bill; action method navigateToViewPOBillFromGRNBillItemReport(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_report_grn_billitem.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacySaleReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacySaleReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySaleReportController.fromDate', error); },
    });
    this.pharmacySaleReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacySaleReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySaleReportController.toDate', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalFreeQuantity().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalFreeQuantity = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalFreeQuantity', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPurchaseValue().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPurchaseValue = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPurchaseValue', error); },
    });
    this.pharmacySaleReportControllerApi.getPharmacyGrnBillItemDTOS().subscribe({
      next: (value) => { this.pharmacySaleReportController.pharmacyGrnBillItemDTOS = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.pharmacyGrnBillItemDTOS', error); },
    });
  }

  protected createGRNBillItemTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacySaleReportController.createGRNBillItemTable
    // business logic not yet extracted for createGRNBillItemTable — see eir::uir's module docs
    console.warn("createGRNBillItemTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
