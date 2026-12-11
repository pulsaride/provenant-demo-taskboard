import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { InvestigationWiseReportApi } from '../api/investigation-wise-report.api';
import { InvestigationWiseReportReportDataView } from '../api/models';

@Component({
  selector: 'app-investigation-wise-report',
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
      <div class="ui-messages ui-widget" aria-live="polite" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span></li></ul>
          </div>
        }
      </div>
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (hideOnDateTimeSelect, inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (hideOnDateTimeSelect, inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution" (change)="ajax_institution_valueChange()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site" (change)="ajax_site_valueChange()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="laboratory" formControlName="laboratory">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to laboratory not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="investigation" formControlName="investigation">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to investigation not reproduced: filter, filterMatchMode, title -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="gender" formControlName="gender">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to gender not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="visitType" formControlName="visitType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="OP">OP</option>
        <option value="IP">IP</option>
        <option value="CC">CC</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to visitType not reproduced: class -->
      <button type="button" (click)="process()" [disabled]="submitting()">Process</button>
      <button type="button" class="ui-button-success my-4 mx-2" (click)="exportExcel()" [disabled]="submitting()">Excel</button>
      <button type="button" class="ui-button-danger my-4 mx-2" (click)="exportPdf()" [disabled]="submitting()">PDF</button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to investigationWiseReport.reportData not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(p:commandButton class=ui-button-warning my-4 mx-2 event=action process=&#64;form update=:growl reportPanel) bound to investigationWiseReport.process: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info my-4 mx-2 event=action onclick=printInvestigationReport(); return false;) bound to offset:18739: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info my-4 mx-2 event=action onclick=printInvestigationReport(); return false;) bound to offset:18739: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class InvestigationWiseReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    laboratory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    investigation: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    gender: [''],
    visitType: [''],
  });


  protected investigationWiseReport: { fromDate: string | null; toDate: string | null; gender: string | null; visitType: string | null; reportData: InvestigationWiseReportReportDataView[] } = { fromDate: null, toDate: null, gender: null, visitType: null, reportData: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly investigationWiseReportApi: InvestigationWiseReportApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.investigationWiseReportApi.getFromDate().subscribe({
      next: (value) => { this.investigationWiseReport.fromDate = value; /* TODO(read): scalar_control_not_proven: investigationWiseReport.fromDate */ },
      error: (error: unknown) => { console.error('investigationWiseReport.fromDate', error); },
    });
    this.investigationWiseReportApi.getToDate().subscribe({
      next: (value) => { this.investigationWiseReport.toDate = value; /* TODO(read): scalar_control_not_proven: investigationWiseReport.toDate */ },
      error: (error: unknown) => { console.error('investigationWiseReport.toDate', error); },
    });
    this.investigationWiseReportApi.getGender().subscribe({
      next: (value) => { this.investigationWiseReport.gender = value; if (value != null) { this.form.patchValue({ gender: value }); } },
      error: (error: unknown) => { console.error('investigationWiseReport.gender', error); },
    });
    this.investigationWiseReportApi.getVisitType().subscribe({
      next: (value) => { this.investigationWiseReport.visitType = value; if (value != null) { this.form.patchValue({ visitType: value }); } },
      error: (error: unknown) => { console.error('investigationWiseReport.visitType', error); },
    });
    this.investigationWiseReportApi.getReportData().subscribe({
      next: (value) => { this.investigationWiseReport.reportData = value;  },
      error: (error: unknown) => { console.error('investigationWiseReport.reportData', error); },
    });
  }

  protected process(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: investigationWiseReport.process
    // business logic not yet extracted for process — see eir::uir's module docs
    console.warn("process: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: investigationWiseReport.exportExcel
    // business logic not yet extracted for exportExcel — see eir::uir's module docs
    console.warn("exportExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: investigationWiseReport.exportPdf
    // business logic not yet extracted for exportPdf — see eir::uir's module docs
    console.warn("exportPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_institution_valueChange(): void {
    if (this.form.controls['institution'].invalid) {
      this.form.controls['institution'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for investigationWiseReport.institutionChanged
  }

  protected ajax_site_valueChange(): void {
    if (this.form.controls['site'].invalid) {
      this.form.controls['site'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for investigationWiseReport.siteChanged
  }
}
