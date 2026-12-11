import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { DataUploadControllerApi } from '../api/data-upload-controller.api';

@Component({
  selector: 'app-clinical-administration',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Clinicals - Administration</span></div>
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td>
                    <hr>
                  </td>
                </tr>
                <tr>
                  <td>
                    <button type="button" class="linkButton" (click)="toUploadPatients()" [disabled]="submitting()">Upload Patients</button>
                  </td>
                </tr>
                <tr>
                  <td>
                    <button type="button" class="linkButton" (click)="toUploadVtms()" [disabled]="submitting()">Upload VTMs</button>
                  </td>
                </tr>
                <tr>
                  <td>
                    <button type="button" class="linkButton" (click)="toUploadAtms()" [disabled]="submitting()">Upload ATMs</button>
                  </td>
                </tr>
                <tr>
                  <td>
                    <button type="button" class="linkButton" (click)="toUploadVmps()" [disabled]="submitting()">Upload VMPs</button>
                  </td>
                </tr>
                <tr>
                  <td>
                    <button type="button" class="linkButton" (click)="toUploadAmps()" [disabled]="submitting()">Upload AMPs</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/clinical-diagnosis" [queryParams]="conversation.carried()">clinical-diagnosis</button>
      <button type="button" routerLink="/clinical-investigations" [queryParams]="conversation.carried()">clinical-investigations</button>
      <button type="button" routerLink="/clinical-procedures" [queryParams]="conversation.carried()">clinical-procedures</button>
      <button type="button" routerLink="/clinical-signs" [queryParams]="conversation.carried()">clinical-signs</button>
      <button type="button" routerLink="/clinical-symptoms" [queryParams]="conversation.carried()">clinical-symptoms</button>
      <button type="button" routerLink="/clinical-treatment" [queryParams]="conversation.carried()">clinical-treatment</button>
      <button type="button" routerLink="/clinical-vocabulary" [queryParams]="conversation.carried()">clinical-vocabulary</button>
    </form>
  `,
})
export class ClinicalAdministrationComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly dataUploadControllerApi: DataUploadControllerApi,
  ) {}
  // TODO(nav): outcome "/clinical/clinical_plans" unresolved: target_view_not_captured (source: src/main/webapp/clinical/clinical_administration.xhtml@1600)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-clinical-clinical-administration-xhtml');
  }

  protected toUploadPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.toUploadPatients().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-patients');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toUploadPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected toUploadVtms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.toUploadVtms().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-vtms');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toUploadVtms', error);
        this.submitting.set(false);
      },
    });
  }

  protected toUploadAtms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.toUploadAtms().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-atms');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toUploadAtms', error);
        this.submitting.set(false);
      },
    });
  }

  protected toUploadVmps(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.toUploadVmps().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-vmps');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toUploadVmps', error);
        this.submitting.set(false);
      },
    });
  }

  protected toUploadAmps(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.toUploadAmps().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-amps');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toUploadAmps', error);
        this.submitting.set(false);
      },
    });
  }
}
