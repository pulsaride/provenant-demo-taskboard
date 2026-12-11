import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SmsControllerApi } from '../api/sms-controller.api';
import { SmsControllerSmsDtoListView } from '../api/models';

@Component({
  selector: 'app-sms-faild',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillAllFailedSmsDtos()" data-legacy-body>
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <button type="submit" [disabled]="submitting()">Search </button>
      <!-- TODO(widget): p:dataTable bound to smsController.smsDtoList not emitted: table_attributes_unsupported (column:class) -->
    </form>
  `,
})
export class SmsFaildComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected smsController: { fromDate: string | null; toDate: string | null; smsDtoList: SmsControllerSmsDtoListView[] } = { fromDate: null, toDate: null, smsDtoList: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly smsControllerApi: SmsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.smsControllerApi.getFromDate().subscribe({
      next: (value) => { this.smsController.fromDate = value; /* TODO(read): scalar_control_not_proven: smsController.fromDate */ },
      error: (error: unknown) => { console.error('smsController.fromDate', error); },
    });
    this.smsControllerApi.getToDate().subscribe({
      next: (value) => { this.smsController.toDate = value; /* TODO(read): scalar_control_not_proven: smsController.toDate */ },
      error: (error: unknown) => { console.error('smsController.toDate', error); },
    });
    this.smsControllerApi.getSmsDtoList().subscribe({
      next: (value) => { this.smsController.smsDtoList = value;  },
      error: (error: unknown) => { console.error('smsController.smsDtoList', error); },
    });
  }

  protected fillAllFailedSmsDtos(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: smsController.fillAllFailedSmsDtos
    // business logic not yet extracted for fillAllFailedSmsDtos — see eir::uir's module docs
    console.warn("fillAllFailedSmsDtos: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
