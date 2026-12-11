import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BillPackageMedicalControllerApi } from '../api/bill-package-medical-controller.api';

@Component({
  selector: 'app-report-opd-package-bill',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="frmDate" type="text" formControlName="frmDate" />
      <!-- TODO(widget-attributes): attributes bound to frmDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to serviceItem not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:force_selection_absent -->
      <button type="button" (click)="createOtherPackageBills()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="createOtherPackageBillItems()" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to billPackageMedicalController.bills not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class ReportOpdPackageBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    frmDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected billPackageMedicalController: { frmDate: string | null; toDate: string | null; total: number | null } = { frmDate: null, toDate: null, total: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly billPackageMedicalControllerApi: BillPackageMedicalControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/reportCashier/report_opd_package_bill.xhtml@3051)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.billPackageMedicalControllerApi.getFrmDate().subscribe({
      next: (value) => { this.billPackageMedicalController.frmDate = value; if (value != null) { this.form.patchValue({ frmDate: value }); } },
      error: (error: unknown) => { console.error('billPackageMedicalController.frmDate', error); },
    });
    this.billPackageMedicalControllerApi.getToDate().subscribe({
      next: (value) => { this.billPackageMedicalController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('billPackageMedicalController.toDate', error); },
    });
    this.billPackageMedicalControllerApi.getTotal().subscribe({
      next: (value) => { this.billPackageMedicalController.total = value;  },
      error: (error: unknown) => { console.error('billPackageMedicalController.total', error); },
    });
  }

  protected createOtherPackageBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: billPackageMedicalController.createOtherPackageBills
    // business logic not yet extracted for createOtherPackageBills — see eir::uir's module docs
    console.warn("createOtherPackageBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createOtherPackageBillItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billPackageMedicalControllerApi.createOtherPackageBillItems().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createOtherPackageBillItems', error);
        this.submitting.set(false);
      },
    });
  }
}
