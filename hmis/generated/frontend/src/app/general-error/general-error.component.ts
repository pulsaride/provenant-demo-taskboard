import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ErrorHandlerApi } from '../api/error-handler.api';

@Component({
  selector: 'app-general-error',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, EzcompLoginComponent, FirstLoginComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
        <div class="container text-center mt-5">
          <h1 class="text-danger">System Error - Unable to Process Request</h1>
          <div class="alert alert-warning mt-4 mx-auto" style="max-width: 600px;">
            <h4 class="alert-heading">What happened?</h4>
            <p class="mb-2">The system encountered an unexpected error while processing your request. This is not caused by anything you did wrong.</p>
            <hr>
            <h5>What should you do next?</h5>
            <ul class="text-left mb-0">
              <li><strong>Try again:</strong> Click the &quot;Go to Home Page&quot; button below and retry your action</li>
              <li><strong>If the error persists:</strong> Copy the technical details below and contact your system administrator</li>
              <li><strong>Report the time:</strong> Include the error time when reporting this issue</li>
            </ul>
          </div>
          <hr class="ui-separator">
          <!-- TODO(ui_text): command_text_not_carried -->
          <hr class="ui-separator">
          <div class="alert alert-info mt-4">
            <h4 class="text-info mb-3"><i class="fa fa-clipboard"></i> Technical Details for System Administrator </h4>
            <p class="text-info"><strong>Important:</strong> Please copy ALL the information below (not just a screenshot) when reporting this error to technical support.</p>
          </div>
          <div class="card mt-3">
            <div class="card-header bg-light">
              <h5 class="mb-0">Error Information</h5>
            </div>
            <div class="card-body">
              <table class="table table-sm table-borderless w-100">
                <tbody>
                  <tr>
                    <td class="font-weight-bold text-right pr-3">Error Time:</td>
                    <td class="text-left">
                      <!-- TODO(ui_text): static_attribute_not_carried:class -->
                      <span>{{ displayValues.errorTimeWithTimezone }}</span>
                    </td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold text-right pr-3">Status Code:</td>
                    <td class="text-left">
                      <span>{{ displayValues.statusCode }}</span>
                    </td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold text-right pr-3">Exception Type:</td>
                    <td class="text-left">
                      <span>{{ displayValues.exceptionType }}</span>
                    </td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold text-right pr-3">Error Message:</td>
                    <td class="text-left">
                      <span>{{ displayValues.message }}</span>
                    </td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold text-right pr-3">Request URI:</td>
                    <td class="text-left">
                      <span>{{ displayValues.requestURI }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <span>{{ errorHandler.stackTrace }}</span>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/main-webapp-index">main-webapp-index</button>
    </form>
  `,
})
export class GeneralErrorComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { errorTimeWithTimezone: string; statusCode: string; exceptionType: string; message: string; requestURI: string } = { errorTimeWithTimezone: '', statusCode: '', exceptionType: '', message: '', requestURI: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected errorHandler: { errorTimeWithTimezone: string | null; statusCode: string | null; exceptionType: string | null; message: string | null; requestURI: string | null; stackTrace: string | null } = { errorTimeWithTimezone: null, statusCode: null, exceptionType: null, message: null, requestURI: null, stackTrace: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly errorHandlerApi: ErrorHandlerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-error-pages-general-error-xhtml');
    this.errorHandlerApi.getErrorTimeWithTimezone().subscribe({
      next: (value) => { this.errorHandler.errorTimeWithTimezone = value;  },
      error: (error: unknown) => { console.error('errorHandler.errorTimeWithTimezone', error); },
    });
    this.errorHandlerApi.getStatusCode().subscribe({
      next: (value) => { this.errorHandler.statusCode = value;  },
      error: (error: unknown) => { console.error('errorHandler.statusCode', error); },
    });
    this.errorHandlerApi.getExceptionType().subscribe({
      next: (value) => { this.errorHandler.exceptionType = value;  },
      error: (error: unknown) => { console.error('errorHandler.exceptionType', error); },
    });
    this.errorHandlerApi.getMessage().subscribe({
      next: (value) => { this.errorHandler.message = value;  },
      error: (error: unknown) => { console.error('errorHandler.message', error); },
    });
    this.errorHandlerApi.getRequestURI().subscribe({
      next: (value) => { this.errorHandler.requestURI = value;  },
      error: (error: unknown) => { console.error('errorHandler.requestURI', error); },
    });
    this.errorHandlerApi.getStackTrace().subscribe({
      next: (value) => { this.errorHandler.stackTrace = value;  },
      error: (error: unknown) => { console.error('errorHandler.stackTrace', error); },
    });
  }
}
