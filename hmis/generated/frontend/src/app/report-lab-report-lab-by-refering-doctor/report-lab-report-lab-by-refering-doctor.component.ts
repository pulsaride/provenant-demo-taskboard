import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonReport1Api } from '../api/common-report1.api';

@Component({
  selector: 'app-report-lab-report-lab-by-refering-doctor',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="listBillItemsByReferringDoctor()" data-legacy-body>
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
      <select id="radio" formControlName="radio">
        <option value="0">All</option>
        <option value="1">Collecting Center Only</option>
        <option value="2">OPD Only</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to radio not reproduced: class -->
      <!-- TODO(widget): p:autoComplete bound to referringDoctor not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:autoComplete bound to department not emitted: entity_converter_not_proven:force_selection_absent -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to commonReport1.referralBillItems not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
    </form>
  `,
})
export class ReportLabReportLabByReferingDoctorComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    radio: [''],
  });


  protected commonReport1: { fromDate: string | null; toDate: string | null; radio: string | null; biledBillsTotal: number | null } = { fromDate: null, toDate: null, radio: null, biledBillsTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly commonReport1Api: CommonReport1Api,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.commonReport1Api.getFromDate().subscribe({
      next: (value) => { this.commonReport1.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('commonReport1.fromDate', error); },
    });
    this.commonReport1Api.getToDate().subscribe({
      next: (value) => { this.commonReport1.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('commonReport1.toDate', error); },
    });
    this.commonReport1Api.getRadio().subscribe({
      next: (value) => { this.commonReport1.radio = value; if (value != null) { this.form.patchValue({ radio: value }); } },
      error: (error: unknown) => { console.error('commonReport1.radio', error); },
    });
    this.commonReport1Api.getBiledBillsTotal().subscribe({
      next: (value) => { this.commonReport1.biledBillsTotal = value;  },
      error: (error: unknown) => { console.error('commonReport1.biledBillsTotal', error); },
    });
  }

  protected listBillItemsByReferringDoctor(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReport1.listBillItemsByReferringDoctor
    // business logic not yet extracted for listBillItemsByReferringDoctor — see eir::uir's module docs
    console.warn("listBillItemsByReferringDoctor: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
