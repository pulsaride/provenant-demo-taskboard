import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { DialogHost } from '../ui/dialog-host';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerApplicationPreferenceView, SessionControllerLoginActionWithoutDepartmentRequest } from '../api/models';

@Component({
  selector: 'app-ezcomp-login',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="loginActionWithoutDepartment()">
      <div style="background-color: lightgray; position: fixed; top: 0; right: 0; bottom: 0; left: 0; overflow-y: auto;">
        <section class="h-100 gradient-form">
          <div class="container py-5 h-100">
            <div class="row d-flex justify-content-center align-items-center h-100">
              <div class="col-xl-10">
                <div class="card rounded-3 text-black" style="box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);">
                  <div class="row g-0">
                    <div class="col-lg-6">
                      <div class="card-body p-md-5 mx-md-4">
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(widget): h:graphicImage bound to logoUrl not emitted: widget_not_proven -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <label class="form-label m-1">User Name</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="userName" type="text" formControlName="userName" class="form-control w-100" />
                        <!-- TODO(widget-attributes): attributes bound to userName not reproduced: autocomplete, validation_message:requiredMessage -->
                        <label class="form-label m-1">Password</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="password" type="password" formControlName="password" class="form-control w-100" />
                        <!-- TODO(widget-attributes): attributes bound to password not reproduced: toggleMask, validation_message:requiredMessage -->
                        <button type="submit" [disabled]="submitting()">Login</button>
                      </div>
                    </div>
                    <div class="col-lg-6 d-flex align-items-center gradient-custom-2">
                      <div class="text-white px-3 py-4 p-md-5 mx-md-4">
                        <h4 class="mb-4"><!-- TODO(ui_text): conditional_rendering:content_not_static -->{{ sessionController.applicationPreference?.loggingHeader }} <!-- TODO(ui_text): conditional_rendering:content_not_static --></h4>
                        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                        {{ sessionController.applicationPreference?.loggingText }}
                        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </form>
  `,
})
export class EzcompLoginComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    userName: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });


  protected sessionController: { applicationPreference: SessionControllerApplicationPreferenceView | null; userName: string | null; password: string | null } = { applicationPreference: null, userName: null, password: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly dialogHost: DialogHost,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.sessionControllerApi.getApplicationPreference().subscribe({
      next: (value) => { this.sessionController.applicationPreference = value;  },
      error: (error: unknown) => { console.error('sessionController.applicationPreference', error); },
    });
    this.sessionControllerApi.getUserName().subscribe({
      next: (value) => { this.sessionController.userName = value; if (value != null) { this.form.patchValue({ userName: value }); } },
      error: (error: unknown) => { console.error('sessionController.userName', error); },
    });
    this.sessionControllerApi.getPassword().subscribe({
      next: (value) => { this.sessionController.password = value; if (value != null) { this.form.patchValue({ password: value }); } },
      error: (error: unknown) => { console.error('sessionController.password', error); },
    });
  }

  protected loginActionWithoutDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/resources/ezcomp/login.xhtml)
    const body = { password: this.form.getRawValue().password, userName: this.form.getRawValue().userName } as unknown as SessionControllerLoginActionWithoutDepartmentRequest;
    this.sessionControllerApi.loginActionWithoutDepartment(body).subscribe({
      next: (answer) => {
        this.dialogHost.run(answer, { onReturn: () => {  }, update: (id) => { this.reloadTarget(id); } });
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('loginActionWithoutDepartment', error);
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
