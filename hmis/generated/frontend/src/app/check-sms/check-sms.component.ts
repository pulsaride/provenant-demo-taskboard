import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { SmsControllerApi } from '../api/sms-controller.api';
import { SessionControllerApplicationPreferenceView } from '../api/models';

@Component({
  selector: 'app-check-sms',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <div class="ui-growl ui-widget">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <label>Username Parameter</label>
      <span>{{ displayValues.smsUsernameParameterName }}</span>
      <label>Username</label>
      <span>{{ displayValues.smsUsername }}</span>
      <label>Password Parameter</label>
      <span>{{ displayValues.smsPasswordParameterName }}</span>
      <label>Password</label>
      <span>{{ displayValues.smsPassword }}</span>
      <label>Alias Parameter</label>
      <span>{{ displayValues.smsUserAliasParameterName }}</span>
      <label>Alias</label>
      <span>{{ displayValues.smsUserAlias }}</span>
      <label>Number Parameter</label>
      <span>{{ displayValues.smsPhoneNumberParameterName }}</span>
      <label>Text Parameter</label>
      <span>{{ displayValues.smsMessageParameterName }}</span>
      <label>Number</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="smsNumber" type="text" formControlName="smsNumber" />
      <label>Message</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="smsMessage" type="text" formControlName="smsMessage" />
    </form>
  `,
})
export class CheckSmsComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { smsUsernameParameterName: string; smsUsername: string; smsPasswordParameterName: string; smsPassword: string; smsUserAliasParameterName: string; smsUserAlias: string; smsPhoneNumberParameterName: string; smsMessageParameterName: string } = { smsUsernameParameterName: '', smsUsername: '', smsPasswordParameterName: '', smsPassword: '', smsUserAliasParameterName: '', smsUserAlias: '', smsPhoneNumberParameterName: '', smsMessageParameterName: '' };
  protected readonly form = this.fb.nonNullable.group({
    smsNumber: [''],
    smsMessage: [''],
  });


  protected sessionController: { applicationPreference: SessionControllerApplicationPreferenceView | null } = { applicationPreference: null };

  protected smsController: { smsNumber: string | null; smsMessage: string | null } = { smsNumber: null, smsMessage: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly conversation: ConversationContext,
    private readonly sessionControllerApi: SessionControllerApi,
    private readonly smsControllerApi: SmsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.sessionControllerApi.getApplicationPreference().subscribe({
      next: (value) => { this.sessionController.applicationPreference = value;  },
      error: (error: unknown) => { console.error('sessionController.applicationPreference', error); },
    });
    this.smsControllerApi.getSmsNumber().subscribe({
      next: (value) => { this.smsController.smsNumber = value; if (value != null) { this.form.patchValue({ smsNumber: value }); } },
      error: (error: unknown) => { console.error('smsController.smsNumber', error); },
    });
    this.smsControllerApi.getSmsMessage().subscribe({
      next: (value) => { this.smsController.smsMessage = value; if (value != null) { this.form.patchValue({ smsMessage: value }); } },
      error: (error: unknown) => { console.error('smsController.smsMessage', error); },
    });
  }
}
