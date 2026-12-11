import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { OpdBillControllerApi } from '../api/opd-bill-controller.api';

@Component({
  selector: 'app-opd-income',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillOpdBillItems()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="fromDepartment" formControlName="fromDepartment">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: class, filter -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to opdBillController.lstBillItems not emitted: table_attributes_unsupported (column:sortBy) -->
    </form>
  `,
})
export class OpdIncomeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    fromDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected opdBillController: { fromDate: string | null; toDate: string | null; totalHospitalFee: number | null; totalSaffFee: number | null } = { fromDate: null, toDate: null, totalHospitalFee: null, totalSaffFee: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly opdBillControllerApi: OpdBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.opdBillControllerApi.getFromDate().subscribe({
      next: (value) => { this.opdBillController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('opdBillController.fromDate', error); },
    });
    this.opdBillControllerApi.getToDate().subscribe({
      next: (value) => { this.opdBillController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('opdBillController.toDate', error); },
    });
    this.opdBillControllerApi.getTotalHospitalFee().subscribe({
      next: (value) => { this.opdBillController.totalHospitalFee = value;  },
      error: (error: unknown) => { console.error('opdBillController.totalHospitalFee', error); },
    });
    this.opdBillControllerApi.getTotalSaffFee().subscribe({
      next: (value) => { this.opdBillController.totalSaffFee = value;  },
      error: (error: unknown) => { console.error('opdBillController.totalSaffFee', error); },
    });
  }

  protected fillOpdBillItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: bean_not_admitted: opdBillController.fillOpdBillItems
    // business logic not yet extracted for fillOpdBillItems — see eir::uir's module docs
    console.warn("fillOpdBillItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
