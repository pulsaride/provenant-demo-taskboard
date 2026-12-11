import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SmsControllerApi } from '../api/sms-controller.api';
import { SmsControllerSendBulkSmsToNumbersRequest } from '../api/models';

@Component({
  selector: 'app-send-bulk-sms-numbers',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="sendBulkSmsToNumbers()" data-legacy-body>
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
      <textarea id="smsNumbersInput" formControlName="smsNumbersInput" class="w-100" rows="10"></textarea>
      <label>Message</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="smsMessage" formControlName="smsMessage" class="w-100"></textarea>
      <button type="submit" [disabled]="submitting()">Send SMS</button>
    </form>
  `,
})
export class SendBulkSmsNumbersComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    smsNumbersInput: [''],
    smsMessage: [''],
  });


  protected smsController: { smsNumbersInput: string | null; smsMessage: string | null } = { smsNumbersInput: null, smsMessage: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly smsControllerApi: SmsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.smsControllerApi.getSmsNumbersInput().subscribe({
      next: (value) => { this.smsController.smsNumbersInput = value; if (value != null) { this.form.patchValue({ smsNumbersInput: value }); } },
      error: (error: unknown) => { console.error('smsController.smsNumbersInput', error); },
    });
    this.smsControllerApi.getSmsMessage().subscribe({
      next: (value) => { this.smsController.smsMessage = value; if (value != null) { this.form.patchValue({ smsMessage: value }); } },
      error: (error: unknown) => { console.error('smsController.smsMessage', error); },
    });
  }

  protected sendBulkSmsToNumbers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { smsMessage: this.form.getRawValue().smsMessage, smsNumbersInput: this.form.getRawValue().smsNumbersInput } as unknown as SmsControllerSendBulkSmsToNumbersRequest;
    this.smsControllerApi.sendBulkSmsToNumbers(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('sendBulkSmsToNumbers', error);
        this.submitting.set(false);
      },
    });
  }
}
