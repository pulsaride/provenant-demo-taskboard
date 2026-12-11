import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { DesignComponentControllerApi } from '../api/design-component-controller.api';
import { DesignComponentControllerCurrentDataEntryFormView, DesignComponentControllerNavigateToAddComponentsToDataEntryFormRequest, DesignComponentControllerSaveCurrentDataEntryFormRequest } from '../api/models';

@Component({
  selector: 'app-forms-data-entry-form',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Data Entry Form</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-12 col-md-6 mb-2">
                <label for="name" class="form-label">Name</label>
                <input id="name" type="text" formControlName="name" class="form-control w-100" />
                <!-- TODO(widget-attributes): attributes bound to name not reproduced: validation_message:requiredMessage -->
              </div>
              <div class="col-12 col-md-6 mb-2">
                <label for="description" class="form-label">Description</label>
                <textarea id="description" formControlName="description" class="form-control w-100" rows="1"></textarea>
              </div>
              <div class="col-12 col-md-6 mb-2">
                <label for="formCssClass" class="form-label">Form CSS Class (optional)</label>
                <input id="formCssClass" type="text" formControlName="formCssClass" class="form-control w-100" placeholder="e.g. row row-cols-3 g-3" />
              </div>
            </div>
            <div class="d-flex gap-2 mt-2">
              <button type="button" class="ui-button-success" (click)="saveCurrentDataEntryForm()" [disabled]="submitting()">Save</button>
              <button type="button" class="ui-button-secondary" (click)="navigateToAddComponentsToDataEntryForm()" [disabled]="submitting()">Add Field</button>
              <button type="button" class="ui-button-info ui-button-outlined" (click)="navigateToListDataEntryForms()" [disabled]="submitting()">Back to Forms</button>
            </div>
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): p:dataTable bound to designComponentController.listOfDataEntryItems not emitted: endpoint_not_available -->
        <dialog id="provenant_confirm" #confirmDialog>
          <header>{{ confirmHeader }}</header>
          <p>{{ confirmMessage }}</p>
          <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
          <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
        </dialog>
      }
      <!-- TODO(p:commandButton event=action process=&#64;this update=&#64;form) bound to designComponentController.removeDataEntryItem: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class FormsDataEntryFormComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    description: [''],
    formCssClass: [''],
  });


  protected designComponentController: { currentDataEntryForm: DesignComponentControllerCurrentDataEntryFormView | null } = { currentDataEntryForm: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly designComponentControllerApi: DesignComponentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-forms-data-entry-form-xhtml');
    this.designComponentControllerApi.getCurrentDataEntryForm().subscribe({
      next: (value) => { this.designComponentController.currentDataEntryForm = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } },
      error: (error: unknown) => { console.error('designComponentController.currentDataEntryForm', error); },
    });
  }

  protected saveCurrentDataEntryForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDataEntryFormDescription: this.form.getRawValue().description, currentDataEntryFormFormCssClass: this.form.getRawValue().formCssClass, currentDataEntryFormName: this.form.getRawValue().name } as unknown as DesignComponentControllerSaveCurrentDataEntryFormRequest;
    this.designComponentControllerApi.saveCurrentDataEntryForm(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveCurrentDataEntryForm', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddComponentsToDataEntryForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/forms/data_entry_form.xhtml)
    const body = { currentDataEntryFormDescription: this.form.getRawValue().description, currentDataEntryFormFormCssClass: this.form.getRawValue().formCssClass, currentDataEntryFormName: this.form.getRawValue().name } as unknown as DesignComponentControllerNavigateToAddComponentsToDataEntryFormRequest;
    this.designComponentControllerApi.navigateToAddComponentsToDataEntryForm(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddComponentsToDataEntryForm', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListDataEntryForms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.designComponentControllerApi.navigateToListDataEntryForms().subscribe({
      next: () => {
        void this.router.navigateByUrl('/data-entry-forms');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListDataEntryForms', error);
        this.submitting.set(false);
      },
    });
  }

  protected confirmHeader = '';
  protected confirmMessage = '';
  private confirmed = '';

  /** Opens the confirmation of a command; Yes runs the command, No closes. */
  protected ask(dialog: HTMLDialogElement, header: string, message: string, command: string): void {
    this.confirmHeader = header;
    this.confirmMessage = message;
    this.confirmed = command;
    dialog.showModal();
  }

  protected answerConfirm(dialog: HTMLDialogElement, yes: boolean): void {
    dialog.close();
    const command = this.confirmed;
    this.confirmed = '';
    if (!yes) {
      return;
    }
    switch (command) {
      default:
        break;
    }
  }
}
