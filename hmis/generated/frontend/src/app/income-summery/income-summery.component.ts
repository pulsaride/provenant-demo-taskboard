import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { InvestigationMonthSummeryOwnControllerSessionApi } from '../api/investigation-month-summery-own-controller-session.api';

@Component({
  selector: 'app-income-summery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createIncomeSummery()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="summeryType" formControlName="summeryType" (change)="ajax_summeryType_change()">
        <option value="1">As Items</option>
        <option value="2">As Departments</option>
        <option value="3">As Bills</option>
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget): h:selectOneRadio bound to totalType not emitted: widget_attributes_unsupported (disabled) -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to investigationMonthSummeryOwnControllerSession.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
      <!-- TODO(widget): p:dataTable bound to investigationMonthSummeryOwnControllerSession.incomeSummeryRows not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
      <!-- TODO(f:ajax event=itemSelect process=&#64;this pan2 update=pan2) bound to department: ajax_event_unsupported:itemSelect -->
      <!-- TODO(f:ajax event=blur process=&#64;this pan2 update=pan2) bound to department: ajax_process_search_expression:&#64;this pan2 -->
    </form>
  `,
})
export class IncomeSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    summeryType: [''],
    department: [''],
  });


  protected investigationMonthSummeryOwnControllerSession: { fromDate: string | null; toDate: string | null; summeryType: string | null; totalType: string | null; grantTotal: number | null } = { fromDate: null, toDate: null, summeryType: null, totalType: null, grantTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly investigationMonthSummeryOwnControllerSessionApi: InvestigationMonthSummeryOwnControllerSessionApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.investigationMonthSummeryOwnControllerSessionApi.getFromDate().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnControllerSession.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnControllerSession.fromDate', error); },
    });
    this.investigationMonthSummeryOwnControllerSessionApi.getToDate().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnControllerSession.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnControllerSession.toDate', error); },
    });
    this.investigationMonthSummeryOwnControllerSessionApi.getSummeryType().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnControllerSession.summeryType = value; if (value != null) { this.form.patchValue({ summeryType: value }); } },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnControllerSession.summeryType', error); },
    });
    this.investigationMonthSummeryOwnControllerSessionApi.getTotalType().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnControllerSession.totalType = value; /* TODO(read): scalar_control_not_proven: investigationMonthSummeryOwnControllerSession.totalType */ },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnControllerSession.totalType', error); },
    });
    this.investigationMonthSummeryOwnControllerSessionApi.getGrantTotal().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnControllerSession.grantTotal = value;  },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnControllerSession.grantTotal', error); },
    });
  }

  protected createIncomeSummery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: gate_not_proven: investigationMonthSummeryOwnControllerSession.createIncomeSummery
    // business logic not yet extracted for createIncomeSummery — see eir::uir's module docs
    console.warn("createIncomeSummery: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_summeryType_change(): void {
    if (this.form.controls['summeryType'].invalid) {
      this.form.controls['summeryType'].markAsTouched();
      return;
    }
    const body: string = this.form.getRawValue().summeryType;
    this.investigationMonthSummeryOwnControllerSessionApi.listnerSummeryTpe(body).subscribe({
      next: () => {
        this.reload_pan();
        this.reload_pan2();
      },
      error: (error: unknown) => {
        console.error('listnerSummeryTpe', error);
      },
    });
  }

  private reload_pan(): void {
  }

  private reload_pan2(): void {
    this.investigationMonthSummeryOwnControllerSessionApi.getTotalType().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnControllerSession.totalType = value; /* TODO(read): scalar_control_not_proven: investigationMonthSummeryOwnControllerSession.totalType */ },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnControllerSession.totalType', error); },
    });
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }
}
