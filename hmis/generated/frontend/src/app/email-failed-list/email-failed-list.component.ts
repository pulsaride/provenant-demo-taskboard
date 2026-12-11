import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { EmailControllerApi } from '../api/email-controller.api';
import { EmailControllerFailedEmailsView } from '../api/models';

@Component({
  selector: 'app-email-failed-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillFailedEmails()" data-legacy-body>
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
      <button type="submit" class="ui-button-warning" [disabled]="submitting()">Search E-Mails</button>
      <!-- TODO(widget): p:dataTable bound to emailController.failedEmails not emitted: table_attributes_unsupported (column:sortBy, selection, selectionMode) -->
      <div class="ui-growl ui-widget" id="msgs">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(p:commandButton event=action process=&#64;this update=&#64;form) bound to emailController.resendSelectedEmail: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class EmailFailedListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected emailController: { fromDate: string | null; toDate: string | null; failedEmails: EmailControllerFailedEmailsView[] } = { fromDate: null, toDate: null, failedEmails: [] };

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
    this.emailControllerApi.getFromDate().subscribe({
      next: (value) => { this.emailController.fromDate = value; /* TODO(read): scalar_control_not_proven: emailController.fromDate */ },
      error: (error: unknown) => { console.error('emailController.fromDate', error); },
    });
    this.emailControllerApi.getToDate().subscribe({
      next: (value) => { this.emailController.toDate = value; /* TODO(read): scalar_control_not_proven: emailController.toDate */ },
      error: (error: unknown) => { console.error('emailController.toDate', error); },
    });
    this.emailControllerApi.getFailedEmails().subscribe({
      next: (value) => { this.emailController.failedEmails = value;  },
      error: (error: unknown) => { console.error('emailController.failedEmails', error); },
    });
  }

  protected fillFailedEmails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: emailController.fillFailedEmails
    // business logic not yet extracted for fillFailedEmails — see eir::uir's module docs
    console.warn("fillFailedEmails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
