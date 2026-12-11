import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { ServiceSummeryApi } from '../api/service-summery.api';

@Component({
  selector: 'app-report-inward-service-detail-added-lab-fee-margin',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createServiceSummeryInwardAddedDate()" data-legacy-body>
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, inputStyleClass -->
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="service" type="text" autocomplete="off" [value]="label_service()" (input)="suggest_service($any($event.target).value)" (blur)="blur_service()" />
      <ul role="listbox" [hidden]="suggestions_service().length === 0">@for (suggestion of suggestions_service(); track suggestion['value']) {<li role="option" (mousedown)="pick_service(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to service not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to serviceSummery.serviceSummery not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
    </form>
  `,
})
export class ReportInwardServiceDetailAddedLabFeeMarginComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    department: [''],
    service: [''],
  });


  protected serviceSummery: { fromDate: string | null; toDate: string | null; proFeeTotal: number | null; hosFeeTotal: number | null; outSideFeeTotoal: number | null; reagentFeeTotal: number | null; hosFeeMarginTotal: number | null } = { fromDate: null, toDate: null, proFeeTotal: null, hosFeeTotal: null, outSideFeeTotoal: null, reagentFeeTotal: null, hosFeeMarginTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly serviceSummeryApi: ServiceSummeryApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.serviceSummeryApi.getFromDate().subscribe({
      next: (value) => { this.serviceSummery.fromDate = value; /* TODO(read): scalar_control_not_proven: serviceSummery.fromDate */ },
      error: (error: unknown) => { console.error('serviceSummery.fromDate', error); },
    });
    this.serviceSummeryApi.getToDate().subscribe({
      next: (value) => { this.serviceSummery.toDate = value; /* TODO(read): scalar_control_not_proven: serviceSummery.toDate */ },
      error: (error: unknown) => { console.error('serviceSummery.toDate', error); },
    });
    this.serviceSummeryApi.getProFeeTotal().subscribe({
      next: (value) => { this.serviceSummery.proFeeTotal = value;  },
      error: (error: unknown) => { console.error('serviceSummery.proFeeTotal', error); },
    });
    this.serviceSummeryApi.getHosFeeTotal().subscribe({
      next: (value) => { this.serviceSummery.hosFeeTotal = value;  },
      error: (error: unknown) => { console.error('serviceSummery.hosFeeTotal', error); },
    });
    this.serviceSummeryApi.getOutSideFeeTotoal().subscribe({
      next: (value) => { this.serviceSummery.outSideFeeTotoal = value;  },
      error: (error: unknown) => { console.error('serviceSummery.outSideFeeTotoal', error); },
    });
    this.serviceSummeryApi.getReagentFeeTotal().subscribe({
      next: (value) => { this.serviceSummery.reagentFeeTotal = value;  },
      error: (error: unknown) => { console.error('serviceSummery.reagentFeeTotal', error); },
    });
    this.serviceSummeryApi.getHosFeeMarginTotal().subscribe({
      next: (value) => { this.serviceSummery.hosFeeMarginTotal = value;  },
      error: (error: unknown) => { console.error('serviceSummery.hosFeeMarginTotal', error); },
    });
  }

  protected createServiceSummeryInwardAddedDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: serviceSummery.createServiceSummeryInwardAddedDate
    // business logic not yet extracted for createServiceSummeryInwardAddedDate — see eir::uir's module docs
    console.warn("createServiceSummeryInwardAddedDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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

  protected readonly suggestions_service = signal<readonly Record<string, string>[]>([]);
  protected readonly label_service = signal<string>('');

  protected suggest_service(text: string): void {
    this.label_service.set(text);
    this.form.get('service')?.setValue('');
    if (text.length < 1) {
      this.suggestions_service.set([]);
      return;
    }
    this.itemControllerApi.getCompleteItem({ query: text }).subscribe({
      next: (list) => this.suggestions_service.set(list ?? []),
      error: (error: unknown) => console.error('completeItem', error),
    });
  }

  protected pick_service(suggestion: Record<string, string>): void {
    this.label_service.set(suggestion['label']);
    this.form.get('service')?.setValue(suggestion['value']);
    this.suggestions_service.set([]);
  }

  protected blur_service(): void {
    this.suggestions_service.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('service')?.value === '') {
      this.label_service.set('');
    }
  }
}
