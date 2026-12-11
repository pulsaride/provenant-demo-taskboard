import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';

@Component({
  selector: 'app-password',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="changeCurrentUserPassword()" data-legacy-body>
      <!-- TODO(ui_text): layout_attributes_unsupported:header -->
      <div class="ui-growl ui-widget">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <table class="ui-panelgrid">
        <tbody>
          <tr>
            <td class="ui-panelgrid-cell"><label>Name</label></td>
            <td class="ui-panelgrid-cell">
              <span>{{ displayValues.name }}</span>
            </td>
          </tr>
          <tr>
            <td class="ui-panelgrid-cell"><label>User Name</label></td>
            <td class="ui-panelgrid-cell">
              <span>{{ displayValues.name }}</span>
            </td>
          </tr>
          <tr>
            <td class="ui-panelgrid-cell"><label>New Password</label></td>
            <td class="ui-panelgrid-cell">
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="newPassword" type="password" formControlName="newPassword" />
            </td>
          </tr>
          <tr>
            <td class="ui-panelgrid-cell"><label>Re-enter new Password</label></td>
            <td class="ui-panelgrid-cell">
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="newPasswordConfirm" type="password" formControlName="newPasswordConfirm" />
            </td>
          </tr>
          <tr>
            <td class="ui-panelgrid-cell"></td>
            <td class="ui-panelgrid-cell">
              <button type="submit" [disabled]="submitting()">Change Password</button>
            </td>
          </tr>
        </tbody>
      </table>
      <button type="button" routerLink="/webapp-dev-index">webapp-dev-index</button>
    </form>
  `,
})
export class PasswordComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    newPassword: [''],
    newPasswordConfirm: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
  ) {}

  protected changeCurrentUserPassword(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:newPassword:widget_attributes_unsupported: webUserController.changeCurrentUserPassword
    // business logic not yet extracted for changeCurrentUserPassword — see eir::uir's module docs
    console.warn("changeCurrentUserPassword: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/dev/password.xhtml)
    this.submitting.set(false);
  }
}
