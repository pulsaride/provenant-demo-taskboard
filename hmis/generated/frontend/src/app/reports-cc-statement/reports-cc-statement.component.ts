import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ReportControllerApi } from '../api/report-controller.api';

@Component({
  selector: 'app-reports-cc-statement',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <div class="ui-panel w-100">
        <div class="ui-panel-titlebar"><span class="ui-panel-title">Collection Centre Statement Report</span></div>
        <div class="ui-panel-content">
          <table class="ui-panelgrid">
            <tbody>
              <tr>
                <td class="ui-panelgrid-cell col-md-2"><span class="fa ml-5"></span>&ngsp;<label class="mx-3">From Date</label></td>
                <td class="ui-panelgrid-cell col-md-4">
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="fromDate" type="text" formControlName="fromDate" />
                  <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
                </td>
                <td class="ui-panelgrid-cell col-md-2"><span class="fa mr-2"></span>&ngsp;<label class="mx-3">To Date</label></td>
                <td class="ui-panelgrid-cell col-md-4">
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="toDate" type="text" formControlName="toDate" />
                  <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
                </td>
              </tr>
              <tr>
                <td class="ui-panelgrid-cell col-md-2"><span class="fa mr-2"></span>&ngsp;<label class="mx-3">Institution/Branch</label></td>
                <td class="ui-panelgrid-cell col-md-4">
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="institution" formControlName="institution">
                    <option [ngValue]="null">All</option>
                    @for (item of companiesOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter -->
                </td>
                <td class="ui-panelgrid-cell col-md-2">
                  <div class="form-group"><span class="fa mr-2"></span><!-- TODO(ui_text): label_for_not_carried:label_target_not_found --><label class="mx-3">Collection Center </label></div>
                </td>
                <td class="ui-panelgrid-cell col-md-4">
                  <!-- TODO(widget): p:autoComplete bound to collectingCentre not emitted: widget_attributes_unsupported (maxResults) -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <!-- TODO(ui_text): output_label_text_not_carried -->
                </td>
              </tr>
              <tr>
                <td class="ui-panelgrid-cell col-md-2">
                  <div class="form-group"><span class="fa mr-2"></span><!-- TODO(ui_text): label_for_not_carried:label_target_not_found --><label class="mx-3">Invoice Number</label></div>
                </td>
                <td class="ui-panelgrid-cell col-md-4">
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="invoiceNumber" type="text" formControlName="invoiceNumber" class="w-100" />
                </td>
                <td class="ui-panelgrid-cell col-md-2"></td>
                <td class="ui-panelgrid-cell col-md-4"></td>
              </tr>
            </tbody>
          </table>
          <button type="button" (click)="processCollectingCentreStatementReportNew()" [disabled]="submitting()">Process</button>
          <!-- TODO(ui_text): command_text_not_carried -->
          <button type="button" (click)="processCollectingCentreStatementReportNew()" [disabled]="submitting()">Excel </button>
          <button type="button" (click)="exportCollectionCenterStatementReportToPDF()" [disabled]="submitting()">PDF </button>
          <div style="float: right;">
            <button type="button" (click)="processCollectingCentreBalanceContinuationErrors()" [disabled]="submitting()">Process for Selected Centre Errors</button>
            <button type="button" (click)="processAllCollectingCentresBalanceContinuationErrors()" [disabled]="submitting()">Process for All Errors</button>
          </div>
          <table class="mt-4">
            <tbody>
              <tr>
                <td><label>From Date :</label></td>
                <td>
                  <span>{{ displayValues.fromDate }}</span>
                </td>
              </tr>
              <tr>
                <td><label>To Date :</label></td>
                <td>
                  <span>{{ displayValues.toDate }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <!-- TODO(widget): p:dataTable bound to reportController.agentHistories not emitted: table_attributes_unsupported (column:rendered, column:sortBy, sortMode) -->
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to reportController.collectingCentre: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ReportsCcStatementComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    invoiceNumber: [''],
  });


  protected reportController: { fromDate: string | null; toDate: string | null; invoiceNumber: string | null } = { fromDate: null, toDate: null, invoiceNumber: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}
  // TODO(nav): outcome "collection_center_statement_view?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/resources/ezcomp/reports/cc_statement.xhtml@5282)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToEditCollectingCentreBalanceEntry(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/reports/cc_statement.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('reportController.fromDate', error); },
    });
    this.reportControllerApi.getToDate().subscribe({
      next: (value) => { this.reportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('reportController.toDate', error); },
    });
    this.reportControllerApi.getInvoiceNumber().subscribe({
      next: (value) => { this.reportController.invoiceNumber = value; if (value != null) { this.form.patchValue({ invoiceNumber: value }); } },
      error: (error: unknown) => { console.error('reportController.invoiceNumber', error); },
    });
  }

  protected processCollectingCentreStatementReportNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportController.processCollectingCentreStatementReportNew
    // business logic not yet extracted for processCollectingCentreStatementReportNew — see eir::uir's module docs
    console.warn("processCollectingCentreStatementReportNew: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportCollectionCenterStatementReportToPDF(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: reportController.exportCollectionCenterStatementReportToPDF
    // business logic not yet extracted for exportCollectionCenterStatementReportToPDF — see eir::uir's module docs
    console.warn("exportCollectionCenterStatementReportToPDF: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected processCollectingCentreBalanceContinuationErrors(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: reportController.processCollectingCentreBalanceContinuationErrors
    // business logic not yet extracted for processCollectingCentreBalanceContinuationErrors — see eir::uir's module docs
    console.warn("processCollectingCentreBalanceContinuationErrors: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected processAllCollectingCentresBalanceContinuationErrors(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: reportController.processAllCollectingCentresBalanceContinuationErrors
    // business logic not yet extracted for processAllCollectingCentresBalanceContinuationErrors — see eir::uir's module docs
    console.warn("processAllCollectingCentresBalanceContinuationErrors: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
