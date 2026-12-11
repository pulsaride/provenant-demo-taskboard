import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { DialogHost } from '../ui/dialog-host';
import { CollectingCentreSelfCommonControllerApi } from '../api/collecting-centre-self-common-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-cc-self-billing-unauthorized',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <div class="cc-na-wrap">
        <div class="cc-na-blob-mid"></div>
        <div class="cc-na-card">
          <div class="cc-na-icon-ring">
            <div class="cc-na-icon"></div>
          </div>
          <span class="cc-na-title">Not Authorized</span>
          <!-- TODO(ui_text): conditional_rendering:content_not_static -->
          <!-- TODO(ui_text): conditional_rendering:content_not_static -->
          <div class="cc-na-actions">
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="navigateToCollectingCentreSelfBillingHome()" [disabled]="submitting()">Back to Dashboard</button>
            <button type="button" class="cc-na-btn-logout" (click)="logout()" [disabled]="submitting()">Logout</button>
          </div>
        </div>
      </div>
    </form>
  `,
})
export class CcSelfBillingUnauthorizedComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly dialogHost: DialogHost,
    private readonly collectingCentreSelfCommonControllerApi: CollectingCentreSelfCommonControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  protected navigateToCollectingCentreSelfBillingHome(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/resources/ezcomp/cc_self_billing_unauthorized.xhtml)
    this.collectingCentreSelfCommonControllerApi.navigateToCollectingCentreSelfBillingHome().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectingCentreSelfBillingHome', error);
        this.submitting.set(false);
      },
    });
  }

  protected logout(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.sessionControllerApi.logout().subscribe({
      next: (answer) => {
        this.dialogHost.run(answer, { onReturn: () => {  }, update: (id) => { this.reloadTarget(id); } });
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('logout', error);
        this.submitting.set(false);
      },
    });
  }

  /** The ids a server answer asks to re-render; an id this screen does not hold is ignored. */
  private reloadTarget(id: string): void {
    switch (id.split(':').pop()) {
      default:
        break;
    }
  }
}
