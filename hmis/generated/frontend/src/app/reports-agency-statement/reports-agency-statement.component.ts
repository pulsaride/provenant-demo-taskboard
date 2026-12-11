import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ReportControllerApi } from '../api/report-controller.api';

@Component({
  selector: 'app-reports-agency-statement',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processCollectingCentreStatementReportNew()">
      <div class="ui-panel w-100">
        <div class="ui-panel-titlebar"><span class="ui-panel-title">Agency Statement Report</span></div>
        <div class="ui-panel-content">
          <table class="ui-panelgrid mb-2">
            <tbody>
              <tr>
                <td class="ui-panelgrid-cell col-md-2"><label>From Date</label></td>
                <td class="ui-panelgrid-cell col-md-4">
                  <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (showTime) -->
                </td>
                <td class="ui-panelgrid-cell col-md-2"><label>To Date</label></td>
                <td class="ui-panelgrid-cell col-md-4">
                  <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (showTime) -->
                </td>
              </tr>
              <tr>
                <td class="ui-panelgrid-cell col-md-2"><label>Institution/Branch</label></td>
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
                <td class="ui-panelgrid-cell col-md-2"><label>Agency</label></td>
                <td class="ui-panelgrid-cell col-md-4">
                  <!-- TODO(widget): p:autoComplete bound to collectingCentre not emitted: widget_attributes_unsupported (maxResults) -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <!-- TODO(ui_text): output_label_text_not_carried -->
                </td>
              </tr>
              <tr>
                <td class="ui-panelgrid-cell col-md-2"><label>Invoice No.</label></td>
                <td class="ui-panelgrid-cell col-md-4">
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="invoiceNumber" type="text" formControlName="invoiceNumber" class="w-100" />
                </td>
                <td class="ui-panelgrid-cell col-md-2"></td>
                <td class="ui-panelgrid-cell col-md-4"></td>
              </tr>
            </tbody>
          </table>
          <button type="submit" [disabled]="submitting()">Process</button>
          <button type="submit" [disabled]="submitting()">Download </button>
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
      <!-- TODO(widget): p:dataTable bound to reportController.agentHistories not emitted: table_attributes_unsupported (column:sortBy, sortMode) -->
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to reportController.collectingCentre: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ReportsAgencyStatementComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    invoiceNumber: [''],
  });


  protected reportController: { fromDate: string | null; toDate: string | null; invoiceNumber: string | null } = { fromDate: null, toDate: null, invoiceNumber: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportControllerApi: ReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportController.fromDate = value; /* TODO(read): scalar_control_not_proven: reportController.fromDate */ },
      error: (error: unknown) => { console.error('reportController.fromDate', error); },
    });
    this.reportControllerApi.getToDate().subscribe({
      next: (value) => { this.reportController.toDate = value; /* TODO(read): scalar_control_not_proven: reportController.toDate */ },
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
}
