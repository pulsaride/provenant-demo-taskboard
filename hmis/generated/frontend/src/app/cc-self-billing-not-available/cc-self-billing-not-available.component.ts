import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { DialogHost } from '../ui/dialog-host';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-cc-self-billing-not-available',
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
          <span class="cc-na-title">Collecting Centre Self Billing Not Available</span>
          <!-- TODO(ui_text): conditional_rendering:content_not_static -->
          <!-- TODO(ui_text): conditional_rendering:content_not_static -->
          <!-- TODO(ui_text): static_attribute_not_carried:rendered -->
          <div class="cc-na-chip cc-na-chip-blue"><!-- TODO(ui_text): static_attribute_not_carried:class --><!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
          <div class="cc-na-chip cc-na-chip-green"><!-- TODO(ui_text): static_attribute_not_carried:class --><!-- TODO(widget): output bound to sessionController.department.name not emitted: endpoint_not_available --> </div>
          <div class="cc-na-chip cc-na-chip-orange"><!-- TODO(ui_text): static_attribute_not_carried:class --><!-- TODO(widget): output bound to sessionController.department.departmentType.label not emitted: endpoint_not_available --> </div>
          <div class="cc-na-actions">
            <button type="button" class="cc-na-btn-home" (click)="navigateToHome()" [disabled]="submitting()">To Home</button>
            <button type="button" class="cc-na-btn-logout" (click)="logout()" [disabled]="submitting()">Logout</button>
          </div>
        </div>
      </div>
    </form>
  `,
})
export class CcSelfBillingNotAvailableComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly conversation: ConversationContext,
    private readonly dialogHost: DialogHost,
    private readonly navigationControllerApi: NavigationControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  protected navigateToHome(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToHome().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-home');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHome', error);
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
