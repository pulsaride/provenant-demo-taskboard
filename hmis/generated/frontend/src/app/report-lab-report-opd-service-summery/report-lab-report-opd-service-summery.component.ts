import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { ServiceSummeryApi } from '../api/service-summery.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-report-lab-report-opd-service-summery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createServiceSummeryLab()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="service" type="text" autocomplete="off" [value]="label_service()" (input)="suggest_service($any($event.target).value)" (blur)="blur_service()" />
      <ul role="listbox" [hidden]="suggestions_service().length === 0">@for (suggestion of suggestions_service(); track suggestion['value']) {<li role="option" (mousedown)="pick_service(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to service not reproduced: autocomplete_columns_not_carried -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select Payment Methord</option>
        @for (item of paymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="onlyInwardBills" type="checkbox" formControlName="onlyInwardBills" />
      <button type="submit" class="noPrintButton" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to serviceSummery.serviceSummery not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
    </form>
  `,
})
export class ReportLabReportOpdServiceSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    service: [''],
    department: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    onlyInwardBills: [false],
  });


  protected serviceSummery: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; onlyInwardBills: boolean | null; proFeeTotal: number | null; hosFeeTotal: number | null; reagentFeeTotal: number | null; outSideFeeTotoal: number | null } = { fromDate: null, toDate: null, paymentMethod: null, onlyInwardBills: null, proFeeTotal: null, hosFeeTotal: null, reagentFeeTotal: null, outSideFeeTotoal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly serviceSummeryApi: ServiceSummeryApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.serviceSummeryApi.getFromDate().subscribe({
      next: (value) => { this.serviceSummery.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('serviceSummery.fromDate', error); },
    });
    this.serviceSummeryApi.getToDate().subscribe({
      next: (value) => { this.serviceSummery.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('serviceSummery.toDate', error); },
    });
    this.serviceSummeryApi.getPaymentMethod().subscribe({
      next: (value) => { this.serviceSummery.paymentMethod = value;  },
      error: (error: unknown) => { console.error('serviceSummery.paymentMethod', error); },
    });
    this.serviceSummeryApi.getOnlyInwardBills().subscribe({
      next: (value) => { this.serviceSummery.onlyInwardBills = value; /* TODO(read): scalar_control_not_proven: serviceSummery.onlyInwardBills */ },
      error: (error: unknown) => { console.error('serviceSummery.onlyInwardBills', error); },
    });
    this.serviceSummeryApi.getProFeeTotal().subscribe({
      next: (value) => { this.serviceSummery.proFeeTotal = value;  },
      error: (error: unknown) => { console.error('serviceSummery.proFeeTotal', error); },
    });
    this.serviceSummeryApi.getHosFeeTotal().subscribe({
      next: (value) => { this.serviceSummery.hosFeeTotal = value;  },
      error: (error: unknown) => { console.error('serviceSummery.hosFeeTotal', error); },
    });
    this.serviceSummeryApi.getReagentFeeTotal().subscribe({
      next: (value) => { this.serviceSummery.reagentFeeTotal = value;  },
      error: (error: unknown) => { console.error('serviceSummery.reagentFeeTotal', error); },
    });
    this.serviceSummeryApi.getOutSideFeeTotoal().subscribe({
      next: (value) => { this.serviceSummery.outSideFeeTotoal = value;  },
      error: (error: unknown) => { console.error('serviceSummery.outSideFeeTotoal', error); },
    });
    this.enumControllerApi.getPaymentMethods$2().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~2 items', error); },
    });
  }

  protected createServiceSummeryLab(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: serviceSummery.createServiceSummeryLab
    // business logic not yet extracted for createServiceSummeryLab — see eir::uir's module docs
    console.warn("createServiceSummeryLab: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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
    this.itemControllerApi.getCompleteService({ query: text }).subscribe({
      next: (list) => this.suggestions_service.set(list ?? []),
      error: (error: unknown) => console.error('completeService', error),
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
