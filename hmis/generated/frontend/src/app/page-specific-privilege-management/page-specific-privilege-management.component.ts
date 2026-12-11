import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { WebUserControllerApi } from '../api/web-user-controller.api';

@Component({
  selector: 'app-page-specific-privilege-management',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillUserPrivileges()" data-legacy-body>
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to pageAdminController.currentMetadata.pageName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pageAdminController.currentMetadata.pagePath not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pageAdminController.currentMetadata.controllerClass not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pageAdminController.currentMetadata.description not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pageAdminController.currentMetadata.pageName not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="currentWebUser" type="text" autocomplete="off" placeholder="Type to search for a user..." [value]="label_currentWebUser()" (input)="suggest_currentWebUser($any($event.target).value)" (blur)="blur_currentWebUser()" />
      <ul role="listbox" [hidden]="suggestions_currentWebUser().length === 0">@for (suggestion of suggestions_currentWebUser(); track suggestion['value']) {<li role="option" (mousedown)="pick_currentWebUser(suggestion)">{{ suggestion['label'] }}</li>}</ul>
        <!-- TODO(widget-attributes): attributes bound to currentWebUser not reproduced: class -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="department" formControlName="department" (change)="ajax_department_change()">
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter, filterMatchMode -->
        <button type="submit" [disabled]="submitting()">Load Privileges</button>
      <!-- TODO(widget): output bound to userPrivilageController.currentWebUser.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to userPrivilageController.department.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to pageAdminController.currentMetadata.privileges not emitted: endpoint_not_available -->
        <!-- TODO(widget): f:setPropertyActionListener bound to currentWebUser not emitted: widget_not_proven -->
        <dialog id="provenant_confirm" #confirmDialog>
          <header>{{ confirmHeader }}</header>
          <p>{{ confirmMessage }}</p>
          <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
          <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
        </dialog>
        <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
        <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): html_element_not_carried:style -->
      }
      <button type="button" routerLink="/page-configuration-view">page-configuration-view</button>
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;userPrivilageController.makePrivilegesNeededToBeReloaded()&#125; update=departmentSelector privilegeSection) bound to currentWebUser: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=change listener=#&#123;userPrivilageController.makePrivilegesNeededToBeReloaded()&#125; update=privilegeSection loadButton) bound to department: ajax_update_target_static:loadButton -->
      <!-- TODO(p:commandButton event=action update=privilegeSection messages) bound to userPrivilageController.fillUserPrivileges: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=privilegesTable messages) bound to userPrivilageController.togglePrivilege: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=privilegesTable messages) bound to userPrivilageController.togglePrivilege: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PageSpecificPrivilegeManagementComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    currentWebUser: [''],
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly webUserControllerApi: WebUserControllerApi,
  ) {}
  // TODO(nav): outcome "/systemAdmin/user_privileges?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/admin/page_specific_privilege_management.xhtml@16540)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-page-specific-privilege-management-xhtml');
  }

  protected fillUserPrivileges(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: userPrivilageController.fillUserPrivileges
    // business logic not yet extracted for fillUserPrivileges — see eir::uir's module docs
    console.warn("fillUserPrivileges: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_department_change(): void {
    if (this.form.controls['department'].invalid) {
      this.form.controls['department'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for userPrivilageController.makePrivilegesNeededToBeReloaded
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

  protected readonly suggestions_currentWebUser = signal<readonly Record<string, string>[]>([]);
  protected readonly label_currentWebUser = signal<string>('');

  protected suggest_currentWebUser(text: string): void {
    this.label_currentWebUser.set(text);
    this.form.get('currentWebUser')?.setValue('');
    if (text.length < 1) {
      this.suggestions_currentWebUser.set([]);
      return;
    }
    this.webUserControllerApi.getCompleteUser({ query: text }).subscribe({
      next: (list) => this.suggestions_currentWebUser.set(list ?? []),
      error: (error: unknown) => console.error('completeUser', error),
    });
  }

  protected pick_currentWebUser(suggestion: Record<string, string>): void {
    this.label_currentWebUser.set(suggestion['label']);
    this.form.get('currentWebUser')?.setValue(suggestion['value']);
    this.suggestions_currentWebUser.set([]);
  }

  protected blur_currentWebUser(): void {
    this.suggestions_currentWebUser.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('currentWebUser')?.value === '') {
      this.label_currentWebUser.set('');
    }
  }
}
