import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { BookKeepingSummeryApi } from '../api/book-keeping-summery.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-report-investigation-summery-by-regent-fee-by-pay-method',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createOPdLabListWithProDayEndTablebyPaymentMethod()" data-legacy-body>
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
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <button type="submit" class="noPrintButton" [disabled]="submitting()">Process</button>
    </form>
  `,
})
export class ReportInvestigationSummeryByRegentFeeByPayMethodComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institution: ['', [Validators.required]],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected bookKeepingSummery: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null } = { fromDate: null, toDate: null, paymentMethod: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bookKeepingSummeryApi: BookKeepingSummeryApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bookKeepingSummeryApi.getFromDate().subscribe({
      next: (value) => { this.bookKeepingSummery.fromDate = value; /* TODO(read): scalar_control_not_proven: bookKeepingSummery.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookKeepingSummery.fromDate', error); },
    });
    this.bookKeepingSummeryApi.getToDate().subscribe({
      next: (value) => { this.bookKeepingSummery.toDate = value; /* TODO(read): scalar_control_not_proven: bookKeepingSummery.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookKeepingSummery.toDate', error); },
    });
    this.bookKeepingSummeryApi.getPaymentMethod().subscribe({
      next: (value) => { this.bookKeepingSummery.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookKeepingSummery.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethods$2().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~2 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected createOPdLabListWithProDayEndTablebyPaymentMethod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookKeepingSummery.createOPdLabListWithProDayEndTablebyPaymentMethod
    // business logic not yet extracted for createOPdLabListWithProDayEndTablebyPaymentMethod — see eir::uir's module docs
    console.warn("createOPdLabListWithProDayEndTablebyPaymentMethod: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
