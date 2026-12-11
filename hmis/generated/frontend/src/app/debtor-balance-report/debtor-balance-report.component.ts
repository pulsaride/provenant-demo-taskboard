import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ReportsControllerApi } from '../api/reports-controller.api';
import { RoomCategoryControllerApi } from '../api/room-category-controller.api';

@Component({
  selector: 'app-debtor-balance-report',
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showButtonBar, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showButtonBar, showTime, timeInput, yearNavigator) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="methodType" formControlName="methodType">
        <option value="Any">Any</option>
        <option value="Credit">Credit</option>
        <option value="NonCredit">Non Credit</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to methodType not reproduced: class -->
      <!-- TODO(widget): p:selectOneMenu bound to admissionType not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(widget): p:selectOneMenu bound to roomCategory not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="visitType" formControlName="visitType">
        <option value="OP">Out Patients (OP)</option>
        <option value="IP">In Patients (IP)</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to visitType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompany" type="text" formControlName="creditCompany" />
      <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: class, inputStyleClass -->
      <!-- TODO(widget): call bound to reportsController.generateDebtorBalanceReport not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to reportsController.generateDebtorBalanceReport not emitted: endpoint_not_available -->
      <button type="button" (click)="exportDebtorBalanceReportOPToPdf()" [disabled]="submitting()">PDF</button>
      <button type="button" (click)="exportDebtorBalanceReportIPToExcel()" [disabled]="submitting()">Excel</button>
      <button type="button" (click)="exportDebtorBalanceReportIPToPdf()" [disabled]="submitting()">PDF</button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to reportsController.bundle.reportTemplateRows not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
      <!-- TODO(widget): ui:repeat bound to reportsController.institutionBillPatientEncounterMap.entrySet not emitted: repeat_source_unproven -->
      <span>{{ displayValues.billed }}</span>
      <span>{{ displayValues.payableByPatient }}</span>
      <span>{{ displayValues.paidByPatient }}</span>
      <span>{{ displayValues.paidByCompany }}</span>
      <!-- TODO(p:ajax event= update=admissionTypeDropdown) bound to visitType: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=roomCategoryDropdown) bound to visitType: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class DebtorBalanceReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; billed: number; payableByPatient: number; paidByPatient: number; paidByCompany: number } = { fromDate: '', toDate: '', billed: 0, payableByPatient: 0, paidByPatient: 0, paidByCompany: 0 };
  protected readonly form = this.fb.nonNullable.group({
    methodType: [''],
    visitType: [''],
    creditCompany: [''],
  });


  protected reportsController: { fromDate: string | null; toDate: string | null; methodType: string | null; visitType: string | null; billed: number | null; payableByPatient: number | null; paidByPatient: number | null; paidByCompany: number | null } = { fromDate: null, toDate: null, methodType: null, visitType: null, billed: null, payableByPatient: null, paidByPatient: null, paidByCompany: null };

  protected roomCategoryController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportsControllerApi: ReportsControllerApi,
    private readonly roomCategoryControllerApi: RoomCategoryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportsControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportsController.fromDate = value; /* TODO(read): scalar_control_not_proven: reportsController.fromDate */ },
      error: (error: unknown) => { console.error('reportsController.fromDate', error); },
    });
    this.reportsControllerApi.getToDate().subscribe({
      next: (value) => { this.reportsController.toDate = value; /* TODO(read): scalar_control_not_proven: reportsController.toDate */ },
      error: (error: unknown) => { console.error('reportsController.toDate', error); },
    });
    this.reportsControllerApi.getMethodType().subscribe({
      next: (value) => { this.reportsController.methodType = value; if (value != null) { this.form.patchValue({ methodType: value }); } },
      error: (error: unknown) => { console.error('reportsController.methodType', error); },
    });
    this.roomCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.roomCategoryController.items = value;  },
      error: (error: unknown) => { console.error('roomCategoryController.items', error); },
    });
    this.reportsControllerApi.getVisitType().subscribe({
      next: (value) => { this.reportsController.visitType = value; if (value != null) { this.form.patchValue({ visitType: value }); } },
      error: (error: unknown) => { console.error('reportsController.visitType', error); },
    });
    this.reportsControllerApi.getBilled().subscribe({
      next: (value) => { this.reportsController.billed = value;  },
      error: (error: unknown) => { console.error('reportsController.billed', error); },
    });
    this.reportsControllerApi.getPayableByPatient().subscribe({
      next: (value) => { this.reportsController.payableByPatient = value;  },
      error: (error: unknown) => { console.error('reportsController.payableByPatient', error); },
    });
    this.reportsControllerApi.getPaidByPatient().subscribe({
      next: (value) => { this.reportsController.paidByPatient = value;  },
      error: (error: unknown) => { console.error('reportsController.paidByPatient', error); },
    });
    this.reportsControllerApi.getPaidByCompany().subscribe({
      next: (value) => { this.reportsController.paidByCompany = value;  },
      error: (error: unknown) => { console.error('reportsController.paidByCompany', error); },
    });
  }

  protected exportDebtorBalanceReportOPToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportsController.exportDebtorBalanceReportOPToPdf
    // business logic not yet extracted for exportDebtorBalanceReportOPToPdf — see eir::uir's module docs
    console.warn("exportDebtorBalanceReportOPToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportDebtorBalanceReportIPToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportsController.exportDebtorBalanceReportIPToExcel
    // business logic not yet extracted for exportDebtorBalanceReportIPToExcel — see eir::uir's module docs
    console.warn("exportDebtorBalanceReportIPToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportDebtorBalanceReportIPToPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportsController.exportDebtorBalanceReportIPToPdf
    // business logic not yet extracted for exportDebtorBalanceReportIPToPdf — see eir::uir's module docs
    console.warn("exportDebtorBalanceReportIPToPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
