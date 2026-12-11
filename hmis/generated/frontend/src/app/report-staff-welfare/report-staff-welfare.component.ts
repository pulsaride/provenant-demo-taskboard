import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ServiceSummeryApi } from '../api/service-summery.api';
import { ServiceSummeryStaffsView } from '../api/models';

@Component({
  selector: 'app-report-staff-welfare',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createStaffWelfare()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:force_selection_absent (scrollHeight) -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to serviceSummery.staffs not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class ReportStaffWelfareComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected serviceSummery: { staffs: ServiceSummeryStaffsView[] } = { staffs: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly serviceSummeryApi: ServiceSummeryApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.serviceSummeryApi.getStaffs().subscribe({
      next: (value) => { this.serviceSummery.staffs = value;  },
      error: (error: unknown) => { console.error('serviceSummery.staffs', error); },
    });
  }

  protected createStaffWelfare(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: serviceSummery.createStaffWelfare
    // business logic not yet extracted for createStaffWelfare — see eir::uir's module docs
    console.warn("createStaffWelfare: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
