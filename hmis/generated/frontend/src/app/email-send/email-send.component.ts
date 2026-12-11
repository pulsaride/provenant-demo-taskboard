import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { EmailControllerApi } from '../api/email-controller.api';
import { EmailControllerSendManualEmailRequest } from '../api/models';

@Component({
  selector: 'app-email-send',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="sendManualEmail()" data-legacy-body>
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
      <div class="ui-growl ui-widget" id="msgs">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
            </div>
          </div>
        }
      </div>
      <label for="recipient">Recipient Email:</label>
      <input id="recipient" type="text" formControlName="recipient" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to recipient not reproduced: validation_message:requiredMessage, validation_message:validatorMessage -->
      <label for="subject">Subject:</label>
      <input id="subject" type="text" formControlName="subject" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to subject not reproduced: validation_message:requiredMessage -->
      <label for="body">Body:</label>
      <textarea id="body" formControlName="body" class="w-100" rows="6"></textarea>
      <!-- TODO(widget-attributes): attributes bound to body not reproduced: autoResize, validation_message:requiredMessage -->
      <button type="submit" class="ui-button-success" [disabled]="submitting()">Send Email</button>
      <span>{{ displayValues.output }}</span>
    </form>
  `,
})
export class EmailSendComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { output: string } = { output: '' };
  protected readonly form = this.fb.nonNullable.group({
    recipient: ['', [Validators.required, Validators.pattern('(?:^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$)')]],
    subject: ['', [Validators.required]],
    body: ['', [Validators.required]],
  });


  protected emailController: { recipient: string | null; subject: string | null; body: string | null; output: string | null } = { recipient: null, subject: null, body: null, output: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly emailControllerApi: EmailControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.emailControllerApi.getRecipient().subscribe({
      next: (value) => { this.emailController.recipient = value; if (value != null) { this.form.patchValue({ recipient: value }); } },
      error: (error: unknown) => { console.error('emailController.recipient', error); },
    });
    this.emailControllerApi.getSubject().subscribe({
      next: (value) => { this.emailController.subject = value; if (value != null) { this.form.patchValue({ subject: value }); } },
      error: (error: unknown) => { console.error('emailController.subject', error); },
    });
    this.emailControllerApi.getBody().subscribe({
      next: (value) => { this.emailController.body = value; if (value != null) { this.form.patchValue({ body: value }); } },
      error: (error: unknown) => { console.error('emailController.body', error); },
    });
    this.emailControllerApi.getOutput().subscribe({
      next: (value) => { this.emailController.output = value;  },
      error: (error: unknown) => { console.error('emailController.output', error); },
    });
  }

  protected sendManualEmail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { body: this.form.getRawValue().body, recipient: this.form.getRawValue().recipient, subject: this.form.getRawValue().subject } as unknown as EmailControllerSendManualEmailRequest;
    this.emailControllerApi.sendManualEmail(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('sendManualEmail', error);
        this.submitting.set(false);
      },
    });
  }
}
