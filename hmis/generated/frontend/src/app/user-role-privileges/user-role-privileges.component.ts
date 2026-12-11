import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { UserPrivilageControllerApi } from '../api/user-privilage-controller.api';
import { UserPrivilageControllerWebUserRoleView } from '../api/models';

@Component({
  selector: 'app-user-role-privileges',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1526')) {
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <label>User Role</label>
        <label class="mx-3">:</label>
        <span>{{ displayValues.name }}</span>
        <button type="button" (click)="fillUserRolePrivileges()" [disabled]="submitting()">List User Role Privileges</button>
        <button type="button" (click)="saveUserRolePrivileges()" [disabled]="submitting()">Update Manage User Role Privileges</button>
        <span>{{ userPrivilageController.webUserRole?.name }}</span>
        <!-- TODO(widget): p:tree bound to rootTreeNode not emitted: widget_not_proven -->
      }
    </form>
  `,
})
export class UserRolePrivilegesComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected userPrivilageController: { webUserRole: UserPrivilageControllerWebUserRoleView | null } = { webUserRole: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly userPrivilageControllerApi: UserPrivilageControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-users-user-role-privileges-xhtml');
    this.userPrivilageControllerApi.getWebUserRole().subscribe({
      next: (value) => { this.userPrivilageController.webUserRole = value;  },
      error: (error: unknown) => { console.error('userPrivilageController.webUserRole', error); },
    });
  }

  protected fillUserRolePrivileges(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.userPrivilageControllerApi.fillUserRolePrivileges().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillUserRolePrivileges', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveUserRolePrivileges(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.userPrivilageControllerApi.saveUserRolePrivileges().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveUserRolePrivileges', error);
        this.submitting.set(false);
      },
    });
  }
}
