import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { StaffImageControllerApi } from '../api/staff-image-controller.api';
import { WebUserControllerApi } from '../api/web-user-controller.api';

@Component({
  selector: 'app-institutions-admin-staff-signature',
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
      <button type="button" (click)="backToManageSignatureType()" [disabled]="submitting()">Back </button>
      <!-- TODO(widget): autocomplete:completeStaff bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): p:fileUpload bound to file not emitted: widget_not_proven -->
      <button type="button" (click)="uploadSignature()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="removeSignature()" [disabled]="submitting()">Remove</button>
      <!-- TODO(widget): p:graphicImage bound to signatureFromStaffController not emitted: widget_not_proven -->
    </form>
  `,
})
export class InstitutionsAdminStaffSignatureComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly staffImageControllerApi: StaffImageControllerApi,
    private readonly webUserControllerApi: WebUserControllerApi,
  ) {}

  protected backToManageSignatureType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webUserControllerApi.backToManageSignatureType().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-user-signature');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('backToManageSignatureType', error);
        this.submitting.set(false);
      },
    });
  }

  protected uploadSignature(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/institutions/admin_staff_signature.xhtml)
    this.staffImageControllerApi.uploadSignature().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('uploadSignature', error);
        this.submitting.set(false);
      },
    });
  }

  protected removeSignature(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffImageControllerApi.removeSignature().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('removeSignature', error);
        this.submitting.set(false);
      },
    });
  }
}
