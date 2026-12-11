import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { CollectingCentreSelfCommonControllerApi } from '../api/collecting-centre-self-common-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-cc-self-change-password',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, EzcompLoginComponent, FirstLoginComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center">
        <div class="ui-growl ui-widget" id="growl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
      </div>
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1524')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
        <span>{{ displayValues.selfPasswordChangedAt }}</span>
        <button type="button" (click)="navigateToCollectingCentreSelfBillingHome()" [disabled]="submitting()">Back to Dashboard</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="oldPassword" type="password" formControlName="oldPassword" placeholder="Current password" />
        <!-- TODO(widget-attributes): attributes bound to oldPassword not reproduced: toggleMask, validation_message:requiredMessage -->
        <!-- TODO(widget): p:password bound to password not emitted: widget_attributes_unsupported (inputStyleClass) -->
        <!-- TODO(widget): p:password bound to newPasswordConfirm not emitted: widget_attributes_unsupported (inputStyleClass) -->
        <button type="button" (click)="changeSelfPassword()" [disabled]="submitting()">Update Password</button>
      }
    </form>
  `,
})
export class CcSelfChangePasswordComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { selfPasswordChangedAt: string } = { selfPasswordChangedAt: '' };
  protected readonly form = this.fb.nonNullable.group({
    oldPassword: ['', [Validators.required]],
  });


  protected collectingCentreSelfCommonController: { selfPasswordChangedAt: string | null } = { selfPasswordChangedAt: null };

  protected sessionController: { password: string | null } = { password: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly collectingCentreSelfCommonControllerApi: CollectingCentreSelfCommonControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-cc-self-change-password-xhtml');
    this.collectingCentreSelfCommonControllerApi.getSelfPasswordChangedAt().subscribe({
      next: (value) => { this.collectingCentreSelfCommonController.selfPasswordChangedAt = value;  },
      error: (error: unknown) => { console.error('collectingCentreSelfCommonController.selfPasswordChangedAt', error); },
    });
    this.sessionControllerApi.getPassword().subscribe({
      next: (value) => { this.sessionController.password = value; /* TODO(read): scalar_control_not_proven: sessionController.password */ },
      error: (error: unknown) => { console.error('sessionController.password', error); },
    });
  }

  protected navigateToCollectingCentreSelfBillingHome(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/collecting_centre/cc_self_change_password.xhtml)
    this.collectingCentreSelfCommonControllerApi.navigateToCollectingCentreSelfBillingHome().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCollectingCentreSelfBillingHome', error);
        this.submitting.set(false);
      },
    });
  }

  protected changeSelfPassword(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.collectingCentreSelfCommonControllerApi.changeSelfPassword().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('changeSelfPassword', error);
        this.submitting.set(false);
      },
    });
  }
}
