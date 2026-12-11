import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ProcessDefinitionControllerApi } from '../api/process-definition-controller.api';
import { ProcessStepActionDefinitionControllerApi } from '../api/process-step-action-definition-controller.api';
import { ProcessStepDefinitionControllerApi } from '../api/process-step-definition-controller.api';

@Component({
  selector: 'app-process-admin-index',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="row p-1">
          <div class="col-md-3">
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="button" (click)="navigateToManageProcessDefinitions()" [disabled]="submitting()">Process Definition</button>
            <button type="button" (click)="navigateToManageProcessStepDefinitions()" [disabled]="submitting()">Process Definition Step</button>
            <button type="button" (click)="navigateToManageProcessStepActionDefinitions()" [disabled]="submitting()">Process Definition Step Action</button>
          </div>
          <div class="col-md-9"></div>
        </div>
      }
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:611: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ProcessAdminIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly processDefinitionControllerApi: ProcessDefinitionControllerApi,
    private readonly processStepActionDefinitionControllerApi: ProcessStepActionDefinitionControllerApi,
    private readonly processStepDefinitionControllerApi: ProcessStepDefinitionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-process-admin-index-xhtml');
  }

  protected navigateToManageProcessDefinitions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.processDefinitionControllerApi.navigateToManageProcessDefinitions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-process-definitions');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageProcessDefinitions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageProcessStepDefinitions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.processStepDefinitionControllerApi.navigateToManageProcessStepDefinitions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-process-step-definitions');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageProcessStepDefinitions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageProcessStepActionDefinitions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.processStepActionDefinitionControllerApi.navigateToManageProcessStepActionDefinitions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-process-step-action-definitions');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageProcessStepActionDefinitions', error);
        this.submitting.set(false);
      },
    });
  }
}
