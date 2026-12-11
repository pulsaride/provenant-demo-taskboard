import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { LaborataryReportControllerApi } from '../api/laboratary-report-controller.api';
import { LaborataryReportControllerDownloadInvestigationPriceListExcelRequest, LaborataryReportControllerGenerateInvestigationPriceListRequest, LaborataryReportControllerInvestigationPriceListView } from '../api/models';

@Component({
  selector: 'app-investigation-price-list',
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
      <label for="department" class="form-label">Department</label>
      <select id="department" formControlName="department">
        <option [ngValue]="null">-- Select Department --</option>
        @for (item of labsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter, filterMatchMode -->
      <button type="button" (click)="generateInvestigationPriceList()" [disabled]="submitting()">Generate</button>
      <button type="button" (click)="downloadInvestigationPriceListExcel()" [disabled]="submitting()">Excel</button>
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to laborataryReportController.department.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to laborataryReportController.investigationPriceList not emitted: table_attributes_unsupported (column:sortBy) -->
      <!-- TODO(p:commandButton class=w-100 ui-button-primary event=action process=frmPriceList update=frmPriceList) bound to laborataryReportController.generateInvestigationPriceList: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=w-100 ui-button-secondary noPrintButton event=action onclick=window.print(); return false;) bound to offset:3171: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=w-100 ui-button-secondary noPrintButton event=action onclick=window.print(); return false;) bound to offset:3171: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class InvestigationPriceListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly labsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected departmentController: { labs: Record<string, string>[] } = { labs: [] };

  protected laborataryReportController: { investigationPriceList: LaborataryReportControllerInvestigationPriceListView[] } = { investigationPriceList: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly laborataryReportControllerApi: LaborataryReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.departmentControllerApi.getLabs().subscribe({
      next: (value) => { this.departmentController.labs = value;  },
      error: (error: unknown) => { console.error('departmentController.labs', error); },
    });
    this.laborataryReportControllerApi.getInvestigationPriceList().subscribe({
      next: (value) => { this.laborataryReportController.investigationPriceList = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.investigationPriceList', error); },
    });
    this.departmentControllerApi.getLabs().subscribe({
      next: (value) => { this.labsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('departmentController.labs items', error); },
    });
  }

  protected generateInvestigationPriceList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { department: this.form.getRawValue().department } as unknown as LaborataryReportControllerGenerateInvestigationPriceListRequest;
    this.laborataryReportControllerApi.generateInvestigationPriceList(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('generateInvestigationPriceList', error);
        this.submitting.set(false);
      },
    });
  }

  protected downloadInvestigationPriceListExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { department: this.form.getRawValue().department } as unknown as LaborataryReportControllerDownloadInvestigationPriceListExcelRequest;
    this.laborataryReportControllerApi.downloadInvestigationPriceListExcel(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('downloadInvestigationPriceListExcel', error);
        this.submitting.set(false);
      },
    });
  }
}
