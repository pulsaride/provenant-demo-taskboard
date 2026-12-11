import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerCreateFirstLoginRequest } from '../api/models';

@Component({
  selector: 'app-first-login',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createFirstLogin()">
      <div>
        <!-- TODO(ui_text): layout_incomplete_row -->
        <label>Institution</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="institutionName" type="text" formControlName="institutionName" />
        <label>Department</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="departmentName" type="text" formControlName="departmentName" />
        <label>Username</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="userName" type="text" formControlName="userName" />
        <label>Password</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="password" type="text" formControlName="password" />
        <button type="submit" [disabled]="submitting()">Create First Login </button>
      </div>
    </form>
  `,
})
export class FirstLoginComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    institutionName: ['', [Validators.required]],
    departmentName: ['', [Validators.required]],
    userName: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });


  protected sessionController: { institutionName: string | null; departmentName: string | null; userName: string | null; password: string | null } = { institutionName: null, departmentName: null, userName: null, password: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.sessionControllerApi.getInstitutionName().subscribe({
      next: (value) => { this.sessionController.institutionName = value; if (value != null) { this.form.patchValue({ institutionName: value }); } },
      error: (error: unknown) => { console.error('sessionController.institutionName', error); },
    });
    this.sessionControllerApi.getDepartmentName().subscribe({
      next: (value) => { this.sessionController.departmentName = value; if (value != null) { this.form.patchValue({ departmentName: value }); } },
      error: (error: unknown) => { console.error('sessionController.departmentName', error); },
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

  protected createFirstLogin(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { departmentName: this.form.getRawValue().departmentName, institutionName: this.form.getRawValue().institutionName, password: this.form.getRawValue().password, userName: this.form.getRawValue().userName } as unknown as SessionControllerCreateFirstLoginRequest;
    this.sessionControllerApi.createFirstLogin(body).subscribe({
      next: () => {
        void this.router.navigateByUrl('/main-webapp-index');
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createFirstLogin', error);
        this.submitting.set(false);
      },
    });
  }
}
