import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { DialogHost } from '../ui/dialog-host';
import { OpdTokenControllerApi } from '../api/opd-token-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';
import { OpdTokenControllerFillOpdTokensRequest } from '../api/models';

@Component({
  selector: 'app-opd-queue',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, EzcompLoginComponent, FirstLoginComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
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
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <div class="row w-100">
          <div class="col-12">
            <nav class="navbar navbar-light p-2 sticky-top w-100" style="background-color: #e3f2fd;">
              <div class="d-flex align-items-center mx-4">
                0
                <h4 class="mx-4">OPD Token Management</h4>
                <!-- TODO(ui_text): output_label_text_not_carried -->
              </div>
              <div class="d-flex">
                <div class="d-flex align-items-center"></div>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="counter" formControlName="counter">
                  <option [ngValue]="null">All</option>
                  @for (item of loggableSubDepartmentsOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to counter not reproduced: class -->
                <button type="button" class="ui-button-success mx-1" (click)="fillOpdTokens()" [disabled]="submitting()">Filter</button>
                <button type="button" (click)="logout()" [disabled]="submitting()">logout</button>
                <!-- TODO(ui_text): command_text_not_extracted -->
              </div>
            </nav>
          </div>
          <div>
            <!-- TODO(ui_text): panel_group_attribute:id -->
      <!-- TODO(widget): ui:repeat bound to opdTokenController.currentTokens not emitted: endpoint_not_available -->
          </div>
        </div>
        <div id="preLoder" class="preLoder">
          <div class="spinner-grow" role="status"><span class="sr-only">Loading...</span></div>
        </div>
        <!-- TODO(ui_text): html_element_not_carried:script -->
      }
    </form>
  `,
})
export class OpdQueueComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly loggableSubDepartmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    counter: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected sessionController: { loggableSubDepartments: Record<string, string>[] } = { loggableSubDepartments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly dialogHost: DialogHost,
    private readonly opdTokenControllerApi: OpdTokenControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-token-opd-queue-xhtml');
    this.sessionControllerApi.getLoggableSubDepartments().subscribe({
      next: (value) => { this.sessionController.loggableSubDepartments = value;  },
      error: (error: unknown) => { console.error('sessionController.loggableSubDepartments', error); },
    });
    this.sessionControllerApi.getLoggableSubDepartments().subscribe({
      next: (value) => { this.loggableSubDepartmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('sessionController.loggableSubDepartments items', error); },
    });
  }

  protected fillOpdTokens(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { counter: this.form.getRawValue().counter } as unknown as OpdTokenControllerFillOpdTokensRequest;
    this.opdTokenControllerApi.fillOpdTokens(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fillOpdTokens', error);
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
        this.facesMessages.show(answer.messages ?? []);
        this.dialogHost.run(answer, { onReturn: () => {  }, update: (id) => { this.reloadTarget(id); } });
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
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
