import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { AnalyzerInvestigationCountControllerApi } from '../api/analyzer-investigation-count-controller.api';
import { AnalyzerInvestigationCountControllerItemsView } from '../api/models';

@Component({
  selector: 'app-investigation-counts',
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
      <label for="fromDate" class="form-label fw-semibold mb-1">From</label>
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <label for="toDate" class="form-label fw-semibold mb-1">To</label>
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
      <label for="machine" class="form-label fw-semibold mb-1">Analyzer</label>
      <select id="machine" formControlName="machine">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to machine not reproduced: filter, filterMatchMode -->
      <button type="button" class="ui-button-success" (click)="createAnalyzerInvestigationCounts()" [disabled]="submitting()">Process</button>
      <button type="button" class="ui-button-secondary" (click)="downloadExcel()" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to analyzerInvestigationCountController.machine.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      @for (c of analyzerInvestigationCountController.items; track $index) {
        <tr>
          <td style="width: 8mm;"><!-- TODO(ui_text): text_expression_not_carried --></td>
          <td> {{ c.code }} </td>
          <td> {{ c.testName }} </td>
          <td> {{ c.departmentName }} </td>
          <td> {{ c.analyzerName }} </td>
          <td style="width: 20mm; text-align: right;"> {{ c.count }} </td>
          <td class="noPrintButton" style="width: 22mm; text-align: center; white-space: nowrap;">
      <!-- TODO(widget): call bound to analyzerInvestigationCountController.navigateToBillItemList not emitted: endpoint_not_available -->
          </td>
        </tr>
      }
      <span>{{ displayValues.totalCount }}</span>
    </form>
  `,
})
export class InvestigationCountsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; totalCount: number } = { fromDate: '', toDate: '', totalCount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    machine: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected analyzerInvestigationCountController: { fromDate: string | null; toDate: string | null; totalCount: number | null; items: AnalyzerInvestigationCountControllerItemsView[] } = { fromDate: null, toDate: null, totalCount: null, items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly analyzerInvestigationCountControllerApi: AnalyzerInvestigationCountControllerApi,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToBillItemList(path): argument binding unproven, no call emitted (source: src/main/webapp/reportLab/investigation_counts.xhtml)
  // TODO(nav): outcome "/reportLab/bill_item_list?faces-redirect=true" -> /bill-item-list; action method navigateToBillItemList(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/reportLab/investigation_counts.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.analyzerInvestigationCountControllerApi.getFromDate().subscribe({
      next: (value) => { this.analyzerInvestigationCountController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('analyzerInvestigationCountController.fromDate', error); },
    });
    this.analyzerInvestigationCountControllerApi.getToDate().subscribe({
      next: (value) => { this.analyzerInvestigationCountController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('analyzerInvestigationCountController.toDate', error); },
    });
    this.analyzerInvestigationCountControllerApi.getTotalCount().subscribe({
      next: (value) => { this.analyzerInvestigationCountController.totalCount = value;  },
      error: (error: unknown) => { console.error('analyzerInvestigationCountController.totalCount', error); },
    });
    this.analyzerInvestigationCountControllerApi.getItems().subscribe({
      next: (value) => { this.analyzerInvestigationCountController.items = value;  },
      error: (error: unknown) => { console.error('analyzerInvestigationCountController.items', error); },
    });
  }

  protected createAnalyzerInvestigationCounts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: analyzerInvestigationCountController.createAnalyzerInvestigationCounts
    // business logic not yet extracted for createAnalyzerInvestigationCounts — see eir::uir's module docs
    console.warn("createAnalyzerInvestigationCounts: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: analyzerInvestigationCountController.downloadExcel
    // business logic not yet extracted for downloadExcel — see eir::uir's module docs
    console.warn("downloadExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
