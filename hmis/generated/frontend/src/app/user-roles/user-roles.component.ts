import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { WebUserRoleControllerApi } from '../api/web-user-role-controller.api';
import { WebUserRoleControllerNavigateToManageWebUserRoleIconsRequest, WebUserRoleControllerNavigateToManageWebUserRolePrivilegesRequest, WebUserRoleControllerNavigateToManageWebUserTriggerSubscriptionsRequest, WebUserRoleControllerSaveCurrentRequest, WebUserRoleControllerToAddNewUserRoleRequest } from '../api/models';

@Component({
  selector: 'app-user-roles',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="toAddNewUserRole()" [disabled]="submitting()">Add New</button>
      <!-- TODO(widget): p:command bound to deleteCurrent not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="description" formControlName="description" class="w-100"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="loginPage" formControlName="loginPage">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of loginPagesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to loginPage not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:toggleSwitch bound to activated not emitted: widget_not_proven -->
      <button type="button" (click)="saveCurrent()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="navigateToManageWebUserRolePrivileges()" [disabled]="submitting()">Manage Privileges</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToManageWebUserRoleIcons()" [disabled]="submitting()">Manage User Role Icons</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToManageWebUserTriggerSubscriptions()" [disabled]="submitting()">Manage User Role Subscriptions</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <!-- TODO(p:commandButton class=ui-button-success my-2 event=action process=btnAdd update=gpDetails focusForName actions) bound to webUserRoleController.toAddNewUserRole: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger my-2 event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                                                 return false; process=btnDelete update=gpDetails actions focusForList lstItems growl) bound to webUserRoleController.deleteCurrent: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=lstItems update=gpDetails actions) bound to webUserRoleController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning my-2 event=action process=txtRole txtComments cmbLoginPage btnSave tglswt update=lstItems focusForList actions growl) bound to webUserRoleController.saveCurrent: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class UserRolesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly loginPagesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    description: [''],
    loginPage: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { loginPages: Record<string, string>[] } = { loginPages: [] };

  protected webUserRoleController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly webUserRoleControllerApi: WebUserRoleControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.webUserRoleControllerApi.getItems().subscribe({
      next: (value) => { this.webUserRoleController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('webUserRoleController.items', error); },
    });
    this.enumControllerApi.getLoginPages().subscribe({
      next: (value) => { this.enumController.loginPages = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.loginPages', error); },
    });
    this.enumControllerApi.getLoginPages().subscribe({
      next: (value) => { this.loginPagesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.loginPages items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('loginPage', this.loginPagesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected toAddNewUserRole(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDescription: this.form.getRawValue().description, currentLoginPage: this.form.getRawValue().loginPage, currentName: this.form.getRawValue().name } as unknown as WebUserRoleControllerToAddNewUserRoleRequest;
    this.webUserRoleControllerApi.toAddNewUserRole(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddNewUserRole', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveCurrent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDescription: this.form.getRawValue().description, currentLoginPage: this.form.getRawValue().loginPage, currentName: this.form.getRawValue().name } as unknown as WebUserRoleControllerSaveCurrentRequest;
    this.webUserRoleControllerApi.saveCurrent(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveCurrent', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageWebUserRolePrivileges(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/admin/users/user_roles.xhtml)
    // TODO(nav): outcome "/admin/users/user_role_privileges?faces-redirect=true" -> /user-role-privileges; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/admin/users/user_roles.xhtml)
    const body = { currentDescription: this.form.getRawValue().description, currentLoginPage: this.form.getRawValue().loginPage, currentName: this.form.getRawValue().name } as unknown as WebUserRoleControllerNavigateToManageWebUserRolePrivilegesRequest;
    this.webUserRoleControllerApi.navigateToManageWebUserRolePrivileges(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageWebUserRolePrivileges', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageWebUserRoleIcons(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/admin/users/user_roles.xhtml)
    // TODO(nav): outcome "/admin/users/user_role_icons?faces-redirect=true" -> /user-role-icons; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/admin/users/user_roles.xhtml)
    const body = { currentDescription: this.form.getRawValue().description, currentLoginPage: this.form.getRawValue().loginPage, currentName: this.form.getRawValue().name } as unknown as WebUserRoleControllerNavigateToManageWebUserRoleIconsRequest;
    this.webUserRoleControllerApi.navigateToManageWebUserRoleIcons(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageWebUserRoleIcons', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageWebUserTriggerSubscriptions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/admin/users/user_roles.xhtml)
    // TODO(nav): outcome "/admin/users/user_role_subscription?faces-redirect=true" -> /user-role-subscription; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/admin/users/user_roles.xhtml)
    const body = { currentDescription: this.form.getRawValue().description, currentLoginPage: this.form.getRawValue().loginPage, currentName: this.form.getRawValue().name } as unknown as WebUserRoleControllerNavigateToManageWebUserTriggerSubscriptionsRequest;
    this.webUserRoleControllerApi.navigateToManageWebUserTriggerSubscriptions(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageWebUserTriggerSubscriptions', error);
        this.submitting.set(false);
      },
    });
  }
}
