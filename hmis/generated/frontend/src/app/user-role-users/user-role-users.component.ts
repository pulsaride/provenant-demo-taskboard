import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { UserRoleManagementControllerApi } from '../api/user-role-management-controller.api';
import { UserRoleManagementControllerCurrentUserView } from '../api/models';

@Component({
  selector: 'app-user-role-users',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveUserRole()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1526')) {
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <label>User: </label>
        <span>{{ userRoleManagementController.currentUser?.name }}</span>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="selectedRole" formControlName="selectedRole">
          <option [ngValue]="null">Select Role</option>
          @for (item of rolesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to selectedRole not reproduced: class, filter, filterMatchMode -->
        <button type="submit" [disabled]="submitting()">Set as User&#39;s Role</button>
        <!-- TODO(widget): p:selectManyCheckbox bound to selectedDepartments not emitted: converter_custom (converter) -->
        <label class="d-block">Aspects to Apply</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="aspectPrivileges" type="checkbox" formControlName="aspectPrivileges" />
      <label for="aspectPrivileges">Privileges</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="aspectIcons" type="checkbox" formControlName="aspectIcons" />
      <label for="aspectIcons">Icons</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="aspectSubscriptions" type="checkbox" formControlName="aspectSubscriptions" />
      <label for="aspectSubscriptions">Subscriptions</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="aspectLoginPage" type="checkbox" formControlName="aspectLoginPage" />
      <label for="aspectLoginPage">Default Login Page</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="updateUserRole" type="checkbox" formControlName="updateUserRole" />
      <label for="updateUserRole">Also set selected role as the user&#39;s role on reset</label>
      <!-- TODO(widget): call bound to userRoleManagementController.previewOperation not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to userRoleManagementController.previewOperation not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to userRoleManagementController.previewOperation not emitted: endpoint_not_available -->
        <span>{{ displayValues.previewText }}</span>
        <!-- TODO(widget): p:command bound to executeResetToDefaultRole not emitted: command_script_not_carried:onclick -->
        <!-- TODO(widget): p:command bound to executeResetToSelectedRole not emitted: command_script_not_carried:onclick -->
        <!-- TODO(widget): p:command bound to executeExpand not emitted: command_script_not_carried:onclick -->
        <!-- TODO(widget): p:command bound to executeNarrow not emitted: command_script_not_carried:onclick -->
        <!-- TODO(widget): p:dataTable bound to userRoleManagementController.results not emitted: repeat_source_unproven -->
      }
      <!-- TODO(p:commandButton class=ui-button-success event=action process=&#64;this cmbRole update=messages) bound to userRoleManagementController.saveUserRole: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info ui-button-outlined event=action process=&#64;form update=opPreview messages) bound to userRoleManagementController.previewOperation: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info ui-button-outlined event=action process=&#64;form update=opPreview messages) bound to userRoleManagementController.previewOperation: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info ui-button-outlined event=action process=&#64;form update=opPreview messages) bound to userRoleManagementController.previewOperation: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action onclick=return confirm(&#39;Reset the selected departments/aspects to this user&#92;&#39;s DEFAULT role template? Existing records outside the template will be retired.&#39;); process=&#64;form update=resultsWrap messages opPreview) bound to userRoleManagementController.executeResetToDefaultRole: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action onclick=return confirm(&#39;Reset the selected departments/aspects to the SELECTED role template? Existing records outside the template will be retired.&#39;); process=&#64;form update=resultsWrap messages opPreview) bound to userRoleManagementController.executeResetToSelectedRole: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=return confirm(&#39;Add the selected role&#92;&#39;s template records to this user in the selected departments? Existing extras are left untouched.&#39;); process=&#64;form update=resultsWrap messages opPreview) bound to userRoleManagementController.executeExpand: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action onclick=return confirm(&#39;Retire this user&#92;&#39;s records that match the selected role template in the selected departments? Non-role records remain.&#39;); process=&#64;form update=resultsWrap messages opPreview) bound to userRoleManagementController.executeNarrow: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class UserRoleUsersComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly rolesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { previewText: string } = { previewText: '' };
  protected readonly form = this.fb.nonNullable.group({
    selectedRole: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    aspectPrivileges: [false],
    aspectIcons: [false],
    aspectSubscriptions: [false],
    aspectLoginPage: [false],
    updateUserRole: [false],
  });


  protected userRoleManagementController: { currentUser: UserRoleManagementControllerCurrentUserView | null; roles: Record<string, string>[]; aspectPrivileges: boolean | null; aspectIcons: boolean | null; aspectSubscriptions: boolean | null; aspectLoginPage: boolean | null; updateUserRole: boolean | null; previewText: string | null } = { currentUser: null, roles: [], aspectPrivileges: null, aspectIcons: null, aspectSubscriptions: null, aspectLoginPage: null, updateUserRole: null, previewText: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly userRoleManagementControllerApi: UserRoleManagementControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-users-user-role-users-xhtml');
    this.userRoleManagementControllerApi.getCurrentUser().subscribe({
      next: (value) => { this.userRoleManagementController.currentUser = value;  },
      error: (error: unknown) => { console.error('userRoleManagementController.currentUser', error); },
    });
    this.userRoleManagementControllerApi.getRoles().subscribe({
      next: (value) => { this.userRoleManagementController.roles = value;  },
      error: (error: unknown) => { console.error('userRoleManagementController.roles', error); },
    });
    this.userRoleManagementControllerApi.getAspectPrivileges().subscribe({
      next: (value) => { this.userRoleManagementController.aspectPrivileges = value; /* TODO(read): scalar_control_not_proven: userRoleManagementController.aspectPrivileges */ },
      error: (error: unknown) => { console.error('userRoleManagementController.aspectPrivileges', error); },
    });
    this.userRoleManagementControllerApi.getAspectIcons().subscribe({
      next: (value) => { this.userRoleManagementController.aspectIcons = value; /* TODO(read): scalar_control_not_proven: userRoleManagementController.aspectIcons */ },
      error: (error: unknown) => { console.error('userRoleManagementController.aspectIcons', error); },
    });
    this.userRoleManagementControllerApi.getAspectSubscriptions().subscribe({
      next: (value) => { this.userRoleManagementController.aspectSubscriptions = value; /* TODO(read): scalar_control_not_proven: userRoleManagementController.aspectSubscriptions */ },
      error: (error: unknown) => { console.error('userRoleManagementController.aspectSubscriptions', error); },
    });
    this.userRoleManagementControllerApi.getAspectLoginPage().subscribe({
      next: (value) => { this.userRoleManagementController.aspectLoginPage = value; /* TODO(read): scalar_control_not_proven: userRoleManagementController.aspectLoginPage */ },
      error: (error: unknown) => { console.error('userRoleManagementController.aspectLoginPage', error); },
    });
    this.userRoleManagementControllerApi.getUpdateUserRole().subscribe({
      next: (value) => { this.userRoleManagementController.updateUserRole = value; /* TODO(read): scalar_control_not_proven: userRoleManagementController.updateUserRole */ },
      error: (error: unknown) => { console.error('userRoleManagementController.updateUserRole', error); },
    });
    this.userRoleManagementControllerApi.getPreviewText().subscribe({
      next: (value) => { this.userRoleManagementController.previewText = value;  },
      error: (error: unknown) => { console.error('userRoleManagementController.previewText', error); },
    });
    this.userRoleManagementControllerApi.getRoles().subscribe({
      next: (value) => { this.rolesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('userRoleManagementController.roles items', error); },
    });
  }

  protected saveUserRole(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: userRoleManagementController.saveUserRole
    // business logic not yet extracted for saveUserRole — see eir::uir's module docs
    console.warn("saveUserRole: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
