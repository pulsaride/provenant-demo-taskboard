import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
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
import { DesignComponentControllerApi } from '../api/design-component-controller.api';
import { DesignComponentControllerListOfDataEntryFormsView } from '../api/models';

@Component({
  selector: 'app-data-entry-forms',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToAddNewDataEntryForm()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Data Entry Forms</span></div>
          <div class="ui-panel-content">
            <div class="d-flex justify-content-end mb-2">
              <button type="submit" [disabled]="submitting()">Add New Form</button>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (i of designComponentController.listOfDataEntryForms; track $index) {
                  <tr>
                    <td>
                        {{ i.name }}
                    </td>
                    <td>
                        {{ i.description }}
                    </td>
                    <td>
      <!-- TODO(widget): p:command bound to navigateToEditDataEntryForm not emitted: row_command_not_carried:property_action_listener -->
                        <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
                    </td>
                  </tr>
                }
                @if ((designComponentController.listOfDataEntryForms ?? []).length === 0) {
                  <tr>
                    <td colspan="3">No forms created yet</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      }
    </form>
  `,
})
export class DataEntryFormsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected designComponentController: { listOfDataEntryForms: DesignComponentControllerListOfDataEntryFormsView[] } = { listOfDataEntryForms: [] };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-forms-data-entry-forms-xhtml');
    this.designComponentControllerApi.getListOfDataEntryForms().subscribe({
      next: (value) => { this.designComponentController.listOfDataEntryForms = value;  },
      error: (error: unknown) => { console.error('designComponentController.listOfDataEntryForms', error); },
    });
  }

  protected navigateToAddNewDataEntryForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.designComponentControllerApi.navigateToAddNewDataEntryForm().subscribe({
      next: () => {
        void this.router.navigateByUrl('/forms-data-entry-form');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewDataEntryForm', error);
        this.submitting.set(false);
      },
    });
  }
}
