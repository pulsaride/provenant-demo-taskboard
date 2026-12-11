import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { VersionControllerApi } from '../api/version-controller.api';

@Component({
  selector: 'app-cc-self-about',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, EzcompLoginComponent, FirstLoginComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <span>{{ displayValues.systemVersion }}</span>
        <span>{{ displayValues.systemVersion }}</span>
        <span>{{ displayValues.gitCommitIdAbbrev }}</span>
        <span>{{ displayValues.gitBranch }}</span>
        <span>{{ displayValues.gitBuildTime }}</span>
        <span>{{ displayValues.gitBuildTimeElapsed }}</span>
        <span>{{ displayValues.applicationStartupTime }}</span>
        <span>{{ displayValues.applicationStartupTimeElapsed }}</span>
      <!-- TODO(widget): output bound to sessionController.loggedUser.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.code not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      }
    </form>
  `,
})
export class CcSelfAboutComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { systemVersion: string; gitCommitIdAbbrev: string; gitBranch: string; gitBuildTime: string; gitBuildTimeElapsed: string; applicationStartupTime: string; applicationStartupTimeElapsed: string } = { systemVersion: '', gitCommitIdAbbrev: '', gitBranch: '', gitBuildTime: '', gitBuildTimeElapsed: '', applicationStartupTime: '', applicationStartupTimeElapsed: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected versionController: { systemVersion: string | null; gitCommitIdAbbrev: string | null; gitBranch: string | null; gitBuildTime: string | null; gitBuildTimeElapsed: string | null; applicationStartupTime: string | null; applicationStartupTimeElapsed: string | null } = { systemVersion: null, gitCommitIdAbbrev: null, gitBranch: null, gitBuildTime: null, gitBuildTimeElapsed: null, applicationStartupTime: null, applicationStartupTimeElapsed: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly versionControllerApi: VersionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-cc-self-about-xhtml');
    this.versionControllerApi.getSystemVersion().subscribe({
      next: (value) => { this.versionController.systemVersion = value;  },
      error: (error: unknown) => { console.error('versionController.systemVersion', error); },
    });
    this.versionControllerApi.getGitCommitIdAbbrev().subscribe({
      next: (value) => { this.versionController.gitCommitIdAbbrev = value;  },
      error: (error: unknown) => { console.error('versionController.gitCommitIdAbbrev', error); },
    });
    this.versionControllerApi.getGitBranch().subscribe({
      next: (value) => { this.versionController.gitBranch = value;  },
      error: (error: unknown) => { console.error('versionController.gitBranch', error); },
    });
    this.versionControllerApi.getGitBuildTime().subscribe({
      next: (value) => { this.versionController.gitBuildTime = value;  },
      error: (error: unknown) => { console.error('versionController.gitBuildTime', error); },
    });
    this.versionControllerApi.getGitBuildTimeElapsed().subscribe({
      next: (value) => { this.versionController.gitBuildTimeElapsed = value;  },
      error: (error: unknown) => { console.error('versionController.gitBuildTimeElapsed', error); },
    });
    this.versionControllerApi.getApplicationStartupTime().subscribe({
      next: (value) => { this.versionController.applicationStartupTime = value;  },
      error: (error: unknown) => { console.error('versionController.applicationStartupTime', error); },
    });
    this.versionControllerApi.getApplicationStartupTimeElapsed().subscribe({
      next: (value) => { this.versionController.applicationStartupTimeElapsed = value;  },
      error: (error: unknown) => { console.error('versionController.applicationStartupTimeElapsed', error); },
    });
  }
}
