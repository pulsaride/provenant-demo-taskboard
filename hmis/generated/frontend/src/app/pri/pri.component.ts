import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { UserPrivilageControllerApi } from '../api/user-privilage-controller.api';
import { UserPrivilageControllerSavePrivilegesRequest } from '../api/models';

@Component({
  selector: 'app-pri',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="savePrivileges()" data-legacy-body>
      <!-- TODO(ui_text): layout_attributes_unsupported:header -->
      <button type="submit" [disabled]="submitting()">Update User Privilage</button>
      <!-- TODO(ui_text): layout_incomplete_row -->
      <!-- TODO(widget): p:autoComplete bound to currentWebUser not emitted: entity_converter_not_proven:source_shape -->
      <div class="ui-panel">
        <div class="ui-panel-content">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <div class="ui-growl ui-widget" id="messages">
            @for (message of facesMessages.list(); track $index) {
              <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
                <div class="ui-growl-item">
                  <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
                </div>
              </div>
            }
          </div>
          <!-- TODO(ui_text): text_expression_not_carried -->
        </div>
      </div>
      <button type="button" routerLink="/webapp-dev-index">webapp-dev-index</button>
      <!-- TODO(f:ajax event=itemSelect process=user update=tree) bound to webUserController.completeUser: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PriComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly userPrivilageControllerApi: UserPrivilageControllerApi,
  ) {}

  protected savePrivileges(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: userPrivilageController.savePrivileges
    // business logic not yet extracted for savePrivileges — see eir::uir's module docs
    console.warn("savePrivileges: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
