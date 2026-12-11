import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CommonReportApi } from '../api/common-report.api';
import { CommonReportGrnTotalView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-grn-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="createGrnDetailTable()" data-legacy-body>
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
      <input id="referenceInstitution" type="text" formControlName="referenceInstitution" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="departmentId" type="text" formControlName="departmentId" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="supplier" type="text" formControlName="supplier" />
      <button type="submit" class="ui-button-success m-1" [disabled]="submitting()">Process</button>
      <button type="submit" class="ui-button-info m-1" [disabled]="submitting()">Download </button>
      <button type="submit" class="ui-button-warning m-1" [disabled]="submitting()">To Print</button>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to commonReport.grnBilled.bills not emitted: table_attributes_unsupported (column:headerText, column:sortBy, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.grnCancelled.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.grnReturn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.grnReturnCancel.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <div>
        Summary
      </div>
      <table>
        <tbody>
          @for (i of commonReport.grnTotal; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.grnTotal not emitted: not_modelled_in_repeat -->
              </td>
              <td>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): element bound to commonReport.grnTotal not emitted: not_modelled_in_repeat -->
              </td>
              <td>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): element bound to commonReport.grnTotal not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to commonReport.grnBilled.bills not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.grnCancelled.bills not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.grnReturn.bills not emitted: table_attributes_unsupported (columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.grnReturnCancel.bills not emitted: table_attributes_unsupported (columnGroup) -->
      <div>
        Summary
      </div>
      <table>
        <tbody>
          @for (i of commonReport.grnTotal; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.grnTotal not emitted: not_modelled_in_repeat -->
              </td>
              <td>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): element bound to commonReport.grnTotal not emitted: not_modelled_in_repeat -->
              </td>
              <td>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): element bound to commonReport.grnTotal not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <button type="button" routerLink="/pharmacy-report-grn-detail-print">pharmacy-report-grn-detail-print</button>
      <!-- TODO(p:commandLink event=action process=&#64;this) bound to commonReport.navigateToViewGrnBillFromGRNSummary: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action process=&#64;this) bound to commonReport.navigateToViewPOBillFromGRNSummary: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action process=&#64;this) bound to commonReport.navigateToViewCancelGRNBillFromGRNSummary: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action process=&#64;this) bound to commonReport.navigateToViewCancelGRNReturnBillFromGRNSummary: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyReportGrnDetailComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string } = { name: '', fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    referenceInstitution: [''],
    departmentId: [''],
    supplier: [''],
  });


  protected commonReport: { fromDate: string | null; toDate: string | null; departmentId: string | null; grnTotal: CommonReportGrnTotalView[] } = { fromDate: null, toDate: null, departmentId: null, grnTotal: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly commonReportApi: CommonReportApi,
  ) {}
  // TODO(nav): outcome "/pharmacy/pharmacy_cancel_grn_bill?faces-redirect=true" -> /pharmacy-cancel-grn-bill; action method navigateToViewCancelGRNBillFromGRNSummary(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_report_grn_detail.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_reprint_grn_return_bill?faces-redirect=true" -> /pharmacy-reprint-grn-return-bill; action method navigateToViewCancelGRNReturnBillFromGRNSummary(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_report_grn_detail.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_grn_bill?faces-redirect=true" -> /pharmacy-grn-bill; action method navigateToViewGrnBillFromGRNSummary(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_report_grn_detail.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_reprint_po_bill?faces-redirect=true" -> /pharmacy-reprint-po-bill; action method navigateToViewPOBillFromGRNSummary(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_report_grn_detail.xhtml)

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
    this.commonReportApi.getGrnTotal().subscribe({
      next: (value) => { this.commonReport.grnTotal = value;  },
      error: (error: unknown) => { console.error('commonReport.grnTotal', error); },
    });
  }

  protected createGrnDetailTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReport.createGrnDetailTable
    // business logic not yet extracted for createGrnDetailTable — see eir::uir's module docs
    console.warn("createGrnDetailTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
