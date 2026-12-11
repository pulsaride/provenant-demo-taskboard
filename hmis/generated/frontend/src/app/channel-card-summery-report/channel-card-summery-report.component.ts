import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';

@Component({
  selector: 'app-channel-card-summery-report',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1527')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Get Card Summary Report</span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <label>From Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
                <label>To Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
                <label>Bank Vise</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="bool1" type="checkbox" formControlName="bool1" />
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="string" formControlName="string">
                  <option value="0">Summary</option>
                  <option value="1">Detail</option>
                </select>
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="bank" formControlName="bank">
                  <option [ngValue]="null">Select Bank</option>
                  @for (item of banksOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <button type="button" (click)="createCardSummery()" [disabled]="submitting()">Process</button>
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <button type="button" (click)="createCardSummeryBankVise()" [disabled]="submitting()">Process</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              </div>
            </div>
            <div class="ui-panel noBorder summeryBorder">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.channelBills not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.depBills not emitted: repeat_source_unproven -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.depBills not emitted: repeat_source_unproven -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(f:ajax event=change process=&#64;this update=pan1) bound to bool1: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ChannelCardSummeryReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly banksOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    bool1: [false],
    string: [''],
    bank: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [''],
  });


  protected channelReportTemplateController: { fromDate: string | null; toDate: string | null; grantNetTotal: number | null } = { fromDate: null, toDate: null, grantNetTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportTemplateControllerApi: ChannelReportTemplateControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-card-summery-report-xhtml');
    this.channelReportTemplateControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTemplateController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTemplateController.fromDate', error); },
    });
    this.channelReportTemplateControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTemplateController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTemplateController.toDate', error); },
    });
    this.channelReportTemplateControllerApi.getGrantNetTotal().subscribe({
      next: (value) => { this.channelReportTemplateController.grantNetTotal = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.grantNetTotal', error); },
    });
  }

  protected createCardSummery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: channelReportTemplateController.createCardSummery
    // business logic not yet extracted for createCardSummery — see eir::uir's module docs
    console.warn("createCardSummery: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createCardSummeryBankVise(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: channelReportTemplateController.createCardSummeryBankVise
    // business logic not yet extracted for createCardSummeryBankVise — see eir::uir's module docs
    console.warn("createCardSummeryBankVise: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }
}
