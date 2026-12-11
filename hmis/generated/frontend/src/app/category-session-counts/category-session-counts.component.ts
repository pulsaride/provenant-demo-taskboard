import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';

@Component({
  selector: 'app-category-session-counts',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillCategorySessionCounts()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1527')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Category Session Counts</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <label>From </label>
            <label>:</label>
            <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showButtonBar, showTime, timeInput) -->
            <label>To</label>
            <label>:</label>
            <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showButtonBar, showTime, timeInput) -->
            <label>Institution</label>
            <label>:</label>
            <!-- TODO(widget): p:autoComplete bound to institution not emitted: widget_attributes_unsupported (rendered) -->
            <label>Category</label>
            <label>:</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="categories" formControlName="categories" multiple>
              @for (item of serviceCategoriesOptions(); track $index) {
                <option [ngValue]="item">{{ item.name }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to categories not reproduced: class, validation_message:requiredMessage -->
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <button type="submit" [disabled]="submitting()">Process</button>
            <!-- TODO(ui_text): command_text_not_carried -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.bundle.reportTemplateRows not emitted: table_attributes_unsupported (column:headerText) -->
          </div>
        </div>
      }
    </form>
  `,
})
export class CategorySessionCountsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Category>); not extracted yet
  protected readonly serviceCategoriesOptions = signal<ReadonlyArray<{ name: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    categories: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected channelReportTemplateController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportTemplateControllerApi: ChannelReportTemplateControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-reports-category-session-counts-xhtml');
    this.channelReportTemplateControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTemplateController.fromDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.fromDate */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.fromDate', error); },
    });
    this.channelReportTemplateControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTemplateController.toDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.toDate */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.toDate', error); },
    });
  }

  protected fillCategorySessionCounts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: channelReportTemplateController.fillCategorySessionCounts
    // business logic not yet extracted for fillCategorySessionCounts — see eir::uir's module docs
    console.warn("fillCategorySessionCounts: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
