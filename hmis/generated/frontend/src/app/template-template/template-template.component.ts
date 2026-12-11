import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-template-template',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.department.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <span>{{ sessionController.logoutPageUrl }}</span>
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <label class="text-left">Powered by</label>
      <label>CareCode (Pvt) Ltd.</label>
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
      <br>
      <br>
      <br>
      <br>
    </form>
  `,
})
export class TemplateTemplateComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected sessionController: { logoutPageUrl: string | null } = { logoutPageUrl: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.sessionControllerApi.getLogoutPageUrl().subscribe({
      next: (value) => { this.sessionController.logoutPageUrl = value;  },
      error: (error: unknown) => { console.error('sessionController.logoutPageUrl', error); },
    });
  }
}
