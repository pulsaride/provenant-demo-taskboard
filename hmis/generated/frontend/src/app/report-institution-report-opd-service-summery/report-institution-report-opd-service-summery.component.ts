import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { ItemControllerApi } from '../api/item-controller.api';
import { ServiceSummeryApi } from '../api/service-summery.api';

@Component({
  selector: 'app-report-institution-report-opd-service-summery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createServiceSummery()" data-legacy-body>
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
      <input id="service" type="text" autocomplete="off" [value]="label_service()" (input)="suggest_service($any($event.target).value)" (blur)="blur_service()" />
      <ul role="listbox" [hidden]="suggestions_service().length === 0">@for (suggestion of suggestions_service(); track suggestion['value']) {<li role="option" (mousedown)="pick_service(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to service not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="credit" type="checkbox" formControlName="credit" />
      <!-- TODO(widget-attributes): attributes bound to credit not reproduced: class -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to serviceSummery.serviceSummery not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
    </form>
  `,
})
export class ReportInstitutionReportOpdServiceSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    service: [''],
    credit: [false],
  });


  protected serviceSummery: { fromDate: string | null; toDate: string | null; credit: boolean | null; proFeeTotal: number | null; hosFeeTotal: number | null; outSideFeeTotoal: number | null; vatFeeTotal: number | null } = { fromDate: null, toDate: null, credit: null, proFeeTotal: null, hosFeeTotal: null, outSideFeeTotoal: null, vatFeeTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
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
    this.serviceSummeryApi.getCredit().subscribe({
      next: (value) => { this.serviceSummery.credit = value; /* TODO(read): scalar_control_not_proven: serviceSummery.credit */ },
      error: (error: unknown) => { console.error('serviceSummery.credit', error); },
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
    this.serviceSummeryApi.getVatFeeTotal().subscribe({
      next: (value) => { this.serviceSummery.vatFeeTotal = value;  },
      error: (error: unknown) => { console.error('serviceSummery.vatFeeTotal', error); },
    });
  }

  protected createServiceSummery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: serviceSummery.createServiceSummery
    // business logic not yet extracted for createServiceSummery — see eir::uir's module docs
    console.warn("createServiceSummery: business logic not yet extracted — see eir::uir's module docs");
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
}
