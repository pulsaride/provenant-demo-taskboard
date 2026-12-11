import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EmailControllerApi } from '../api/email-controller.api';

@Component({
  selector: 'app-email-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillAllEmails()" data-legacy-body>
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="patientSearchTerm" type="text" formControlName="patientSearchTerm" placeholder="Patient name or BHT No" />
      <!-- TODO(widget-attributes): attributes bound to patientSearchTerm not reproduced: title -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompanyFilter" type="text" formControlName="creditCompanyFilter" title="Filter by credit company" />
      <!-- TODO(widget-attributes): attributes bound to creditCompanyFilter not reproduced: class, inputStyleClass -->
      <button type="submit" class="ui-button-warning" [disabled]="submitting()">Search</button>
      <button type="submit" class="ui-button-success mx-2" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to emailController.emails not emitted: table_attributes_unsupported (column:sortBy) -->
    </form>
  `,
})
export class EmailListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    patientSearchTerm: [''],
    creditCompanyFilter: [''],
  });


  protected emailController: { fromDate: string | null; toDate: string | null; patientSearchTerm: string | null } = { fromDate: null, toDate: null, patientSearchTerm: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly emailControllerApi: EmailControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.emailControllerApi.getFromDate().subscribe({
      next: (value) => { this.emailController.fromDate = value; /* TODO(read): scalar_control_not_proven: emailController.fromDate */ },
      error: (error: unknown) => { console.error('emailController.fromDate', error); },
    });
    this.emailControllerApi.getToDate().subscribe({
      next: (value) => { this.emailController.toDate = value; /* TODO(read): scalar_control_not_proven: emailController.toDate */ },
      error: (error: unknown) => { console.error('emailController.toDate', error); },
    });
    this.emailControllerApi.getPatientSearchTerm().subscribe({
      next: (value) => { this.emailController.patientSearchTerm = value; if (value != null) { this.form.patchValue({ patientSearchTerm: value }); } },
      error: (error: unknown) => { console.error('emailController.patientSearchTerm', error); },
    });
  }

  protected fillAllEmails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: emailController.fillAllEmails
    // business logic not yet extracted for fillAllEmails — see eir::uir's module docs
    console.warn("fillAllEmails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
