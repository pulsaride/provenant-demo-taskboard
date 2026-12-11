import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EmailControllerApi } from '../api/email-controller.api';

@Component({
  selector: 'app-email-view',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToEmailList()" data-legacy-body>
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
      <!-- TODO(widget): call bound to emailController.navigateToAdmissionSentEmails not emitted: endpoint_not_available -->
      <button type="submit" [disabled]="submitting()">Back to All Emails</button>
      <!-- TODO(widget): output bound to emailController.selectedEmail.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to emailController.selectedEmail.messageSubject not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to emailController.selectedEmail.receipientEmail not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to emailController.selectedEmail.ccEmails not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to emailController.selectedEmail.bccEmails not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to emailController.selectedEmail.attachmentNames not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to emailController.selectedEmail.creater.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to emailController.selectedEmail.messageBody not emitted: endpoint_not_available -->
    </form>
  `,
})
export class EmailViewComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly emailControllerApi: EmailControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToAdmissionSentEmails(path): argument binding unproven, no call emitted (source: src/main/webapp/analytics/email_view.xhtml)

  protected navigateToEmailList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.emailControllerApi.navigateToEmailList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/email-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToEmailList', error);
        this.submitting.set(false);
      },
    });
  }
}
