import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { UserIconControllerApi } from '../api/user-icon-controller.api';
import { UserRoleIconControllerApi } from '../api/user-role-icon-controller.api';
import { Icon, UserRoleIconControllerUserIconsView, UserRoleIconControllerUserRoleView } from '../api/models';

@Component({
  selector: 'app-user-role-icons',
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
        <span>{{ displayValues.name }}</span>
        <button type="button" (click)="fillUserRoleIcon()" [disabled]="submitting()">List Icon</button>
        <label>Icon to add</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="icon" formControlName="icon">
          @for (item of iconsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to icon not reproduced: class, filter, filterMatchMode -->
        <button type="button" (click)="addUserRoleIcon()" [disabled]="submitting()">Add Icon</button>
        <table>
          <thead>
            <tr>
              <th>Icon</th>
              <th>Order</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (userIcon of userRoleIconController.userIcons; track $index) {
              <tr>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Icon -->
                </td>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                </td>
                <td>
                    <!-- TODO(ui_text): panel_group_attribute:id -->
                    <!-- TODO(ui_text): tooltip_attribute_noted:hideDelay -->
                    <!-- TODO(ui_text): tooltip_attribute_noted:showDelay -->
                    <span title="Move Up">
      <!-- TODO(widget): p:command bound to moveSelectedUserIconUp not emitted: row_command_not_carried:property_action_listener -->
                      <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
                    </span>
                    <!-- TODO(ui_text): tooltip_attribute_noted:hideDelay -->
                    <!-- TODO(ui_text): tooltip_attribute_noted:showDelay -->
                    <span title="Move Down">
      <!-- TODO(widget): p:command bound to moveSelectedUserIconDown not emitted: row_command_not_carried:property_action_listener -->
                      <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
                    </span>
                    <!-- TODO(ui_text): tooltip_attribute_noted:hideDelay -->
                    <!-- TODO(ui_text): tooltip_attribute_noted:showDelay -->
                    <span title="Remove">
      <!-- TODO(widget): p:command bound to removeUserIcon not emitted: row_command_not_carried:property_action_listener -->
                      <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
                    </span>
                </td>
              </tr>
            }
          </tbody>
        </table>
      }
      <!-- TODO(p:commandButton class=ui-button-success w-100 event=action update=tbl) bound to userRoleIconController.addUserRoleIcon: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action update=tbl) bound to userRoleIconController.moveSelectedUserIconUp: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-warning event=action update=tbl) bound to userRoleIconController.moveSelectedUserIconDown: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action update=tbl) bound to userRoleIconController.removeUserIcon: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class UserRoleIconsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly iconsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    icon: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected userIconController: { icons: Record<string, string>[] } = { icons: [] };

  protected userRoleIconController: { userRole: UserRoleIconControllerUserRoleView | null; icon: Icon | null; userIcons: UserRoleIconControllerUserIconsView[] } = { userRole: null, icon: null, userIcons: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly userIconControllerApi: UserIconControllerApi,
    private readonly userRoleIconControllerApi: UserRoleIconControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-users-user-role-icons-xhtml');
    this.userRoleIconControllerApi.getUserRole().subscribe({
      next: (value) => { this.userRoleIconController.userRole = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userRoleIconController.userRole', error); },
    });
    this.userRoleIconControllerApi.getIcon().subscribe({
      next: (value) => { this.userRoleIconController.icon = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userRoleIconController.icon', error); },
    });
    this.userIconControllerApi.getIcons().subscribe({
      next: (value) => { this.userIconController.icons = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userIconController.icons', error); },
    });
    this.userRoleIconControllerApi.getUserIcons().subscribe({
      next: (value) => { this.userRoleIconController.userIcons = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userRoleIconController.userIcons', error); },
    });
    this.userIconControllerApi.getIcons().subscribe({
      next: (value) => { this.iconsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userIconController.icons items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('icon', this.iconsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected fillUserRoleIcon(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: userRoleIconController.fillUserRoleIcon
    // business logic not yet extracted for fillUserRoleIcon — see eir::uir's module docs
    console.warn("fillUserRoleIcon: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addUserRoleIcon(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: userRoleIconController.addUserRoleIcon
    // business logic not yet extracted for addUserRoleIcon — see eir::uir's module docs
    console.warn("addUserRoleIcon: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
