import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { WebUserControllerApi } from '../api/web-user-controller.api';

@Component({
  selector: 'app-manage-user-signature',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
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
      <button type="button" (click)="backToViewUsers()" [disabled]="submitting()">Back </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="viewImageType" formControlName="viewImageType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="UPLOADIMAGE">Upload Image</option>
        <option value="URL">URL Image</option>
      </select>
      <button type="button" (click)="navigateToSelectedSignatureType()" [disabled]="submitting()">Select </button>
    </form>
  `,
})
export class ManageUserSignatureComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    viewImageType: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly webUserControllerApi: WebUserControllerApi,
  ) {}

  protected backToViewUsers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webUserControllerApi.backToViewUsers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/user-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('backToViewUsers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSelectedSignatureType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/manage_user_signature.xhtml)
    this.webUserControllerApi.navigateToSelectedSignatureType().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSelectedSignatureType', error);
        this.submitting.set(false);
      },
    });
  }
}
