import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BillControllerApi } from '../api/bill-controller.api';
import { DataAdministrationControllerApi } from '../api/data-administration-controller.api';
import { DataAdministrationControllerRunSqlToCreateFieldsRequest } from '../api/models';

@Component({
  selector: 'app-missing-cc-cancellation-bills',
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
      <button type="button" (click)="addMissingRefundStatusForCcRefunds()" [disabled]="submitting()">Missing CC Cancellation Bills</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="errors" formControlName="errors" class="w-100"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="suggestedSql" formControlName="suggestedSql" class="w-100"></textarea>
      <button type="button" (click)="runSqlToCreateFields()" [disabled]="submitting()">RUN SQL</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="executionFeedback" formControlName="executionFeedback" class="w-100" readonly></textarea>
    </form>
  `,
})
export class MissingCcCancellationBillsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    errors: [''],
    suggestedSql: [''],
    executionFeedback: [''],
  });


  protected dataAdministrationController: { errors: string | null; suggestedSql: string | null; executionFeedback: string | null } = { errors: null, suggestedSql: null, executionFeedback: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly billControllerApi: BillControllerApi,
    private readonly dataAdministrationControllerApi: DataAdministrationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.dataAdministrationControllerApi.getErrors().subscribe({
      next: (value) => { this.dataAdministrationController.errors = value; if (value != null) { this.form.patchValue({ errors: value }); } },
      error: (error: unknown) => { console.error('dataAdministrationController.errors', error); },
    });
    this.dataAdministrationControllerApi.getSuggestedSql().subscribe({
      next: (value) => { this.dataAdministrationController.suggestedSql = value; if (value != null) { this.form.patchValue({ suggestedSql: value }); } },
      error: (error: unknown) => { console.error('dataAdministrationController.suggestedSql', error); },
    });
    this.dataAdministrationControllerApi.getExecutionFeedback().subscribe({
      next: (value) => { this.dataAdministrationController.executionFeedback = value;  },
      error: (error: unknown) => { console.error('dataAdministrationController.executionFeedback', error); },
    });
  }

  protected addMissingRefundStatusForCcRefunds(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.billControllerApi.addMissingRefundStatusForCcRefunds().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('addMissingRefundStatusForCcRefunds', error);
        this.submitting.set(false);
      },
    });
  }

  protected runSqlToCreateFields(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { errors: this.form.getRawValue().errors, suggestedSql: this.form.getRawValue().suggestedSql } as unknown as DataAdministrationControllerRunSqlToCreateFieldsRequest;
    this.dataAdministrationControllerApi.runSqlToCreateFields(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('runSqlToCreateFields', error);
        this.submitting.set(false);
      },
    });
  }
}
