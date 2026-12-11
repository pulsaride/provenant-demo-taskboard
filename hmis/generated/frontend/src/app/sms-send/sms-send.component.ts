import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SmsControllerApi } from '../api/sms-controller.api';
import { SmsControllerSelectedSmsView, SmsControllerSendSmsFromWebRequest } from '../api/models';

@Component({
  selector: 'app-sms-send',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="sendSmsFromWeb()" data-legacy-body>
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
      <input id="smsNumber" type="text" formControlName="smsNumber" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="smsMessage" formControlName="smsMessage" class="w-100"></textarea>
      <button type="submit" [disabled]="submitting()">Send SMS</button>
      <span>{{ displayValues.receivedMessage }}</span>
    </form>
  `,
})
export class SmsSendComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { receivedMessage: string } = { receivedMessage: '' };
  protected readonly form = this.fb.nonNullable.group({
    smsNumber: [''],
    smsMessage: [''],
  });


  protected smsController: { smsNumber: string | null; smsMessage: string | null; selectedSms: SmsControllerSelectedSmsView | null } = { smsNumber: null, smsMessage: null, selectedSms: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly smsControllerApi: SmsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.smsControllerApi.getSmsNumber().subscribe({
      next: (value) => { this.smsController.smsNumber = value; if (value != null) { this.form.patchValue({ smsNumber: value }); } },
      error: (error: unknown) => { console.error('smsController.smsNumber', error); },
    });
    this.smsControllerApi.getSmsMessage().subscribe({
      next: (value) => { this.smsController.smsMessage = value; if (value != null) { this.form.patchValue({ smsMessage: value }); } },
      error: (error: unknown) => { console.error('smsController.smsMessage', error); },
    });
    this.smsControllerApi.getSelectedSms().subscribe({
      next: (value) => { this.smsController.selectedSms = value;  },
      error: (error: unknown) => { console.error('smsController.selectedSms', error); },
    });
  }

  protected sendSmsFromWeb(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { smsMessage: this.form.getRawValue().smsMessage, smsNumber: this.form.getRawValue().smsNumber } as unknown as SmsControllerSendSmsFromWebRequest;
    this.smsControllerApi.sendSmsFromWeb(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('sendSmsFromWeb', error);
        this.submitting.set(false);
      },
    });
  }
}
