import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonReport1Api } from '../api/common-report1.api';

@Component({
  selector: 'app-report-lab-by-refering-doctor-summery',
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
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="radio" formControlName="radio">
        <option value="0">Collecting Center and OPD</option>
        <option value="1">Collecting Center Only</option>
        <option value="2">OPD Only</option>
        <option value="3">Inward Only</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to radio not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="onlyOPD" type="checkbox" formControlName="onlyOPD" />
      <!-- TODO(widget-attributes): attributes bound to onlyOPD not reproduced: class -->
      <button type="button" (click)="listBillItemsByReferringDoctorSummery()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="listBillItemsByReferringDoctorSummeryCount()" [disabled]="submitting()">Process New</button>
      <!-- TODO(widget): p:dataTable bound to commonReport1.docTotals not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
    </form>
  `,
})
export class ReportLabByReferingDoctorSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    radio: [''],
    onlyOPD: [false],
  });


  protected commonReport1: { fromDate: string | null; toDate: string | null; radio: string | null; onlyOPD: boolean | null } = { fromDate: null, toDate: null, radio: null, onlyOPD: null };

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
    this.commonReport1Api.getOnlyOPD().subscribe({
      next: (value) => { this.commonReport1.onlyOPD = value; /* TODO(read): scalar_control_not_proven: commonReport1.onlyOPD */ },
      error: (error: unknown) => { console.error('commonReport1.onlyOPD', error); },
    });
  }

  protected listBillItemsByReferringDoctorSummery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: commonReport1.listBillItemsByReferringDoctorSummery
    // business logic not yet extracted for listBillItemsByReferringDoctorSummery — see eir::uir's module docs
    console.warn("listBillItemsByReferringDoctorSummery: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected listBillItemsByReferringDoctorSummeryCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: commonReport1.listBillItemsByReferringDoctorSummeryCount
    // business logic not yet extracted for listBillItemsByReferringDoctorSummeryCount — see eir::uir's module docs
    console.warn("listBillItemsByReferringDoctorSummeryCount: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
