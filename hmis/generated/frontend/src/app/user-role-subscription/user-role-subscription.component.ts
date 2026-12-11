import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { UserRoleTriggerSubscriptionControllerApi } from '../api/user-role-trigger-subscription-controller.api';
import { TriggerType, UserRoleTriggerSubscriptionControllerTriggerSubscriptionsView, UserRoleTriggerSubscriptionControllerUserRoleView } from '../api/models';

@Component({
  selector: 'app-user-role-subscription',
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
        <button type="button" (click)="fillUserRoleSubscription()" [disabled]="submitting()">List Subscription</button>
        <label>Subscription to Add</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="triggerType" formControlName="triggerType">
          @for (item of triggerTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to triggerType not reproduced: class, filter, filterMatchMode -->
        <button type="button" (click)="addUserRoleSubscription()" [disabled]="submitting()">Add Subscription</button>
      <!-- TODO(widget): p:dataTable bound to userRoleTriggerSubscriptionController.triggerSubscriptions not emitted: table_attributes_unsupported (column:rendered) -->
      }
      <!-- TODO(p:commandButton class=ui-button-success w-100 event=action update=tbl) bound to userRoleTriggerSubscriptionController.addUserRoleSubscription: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action update=tbl) bound to userRoleTriggerSubscriptionController.moveSelectedUserSubscriptionUp: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=&#64;this update=tbl) bound to userRoleTriggerSubscriptionController.moveSelectedUserSubscriptionUp: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-warning event=action update=tbl) bound to userRoleTriggerSubscriptionController.moveSelectedUserSubscriptionDown: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=&#64;this update=tbl) bound to userRoleTriggerSubscriptionController.moveSelectedUserSubscriptionDown: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action update=tbl) bound to userRoleTriggerSubscriptionController.removeUserSubscription: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=&#64;this update=tbl) bound to userRoleTriggerSubscriptionController.removeUserSubscription: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class UserRoleSubscriptionComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly triggerTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    triggerType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected userRoleTriggerSubscriptionController: { userRole: UserRoleTriggerSubscriptionControllerUserRoleView | null; triggerType: TriggerType | null; triggerTypes: Record<string, string>[]; triggerSubscriptions: UserRoleTriggerSubscriptionControllerTriggerSubscriptionsView[] } = { userRole: null, triggerType: null, triggerTypes: [], triggerSubscriptions: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly userRoleTriggerSubscriptionControllerApi: UserRoleTriggerSubscriptionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-users-user-role-subscription-xhtml');
    this.userRoleTriggerSubscriptionControllerApi.getUserRole().subscribe({
      next: (value) => { this.userRoleTriggerSubscriptionController.userRole = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userRoleTriggerSubscriptionController.userRole', error); },
    });
    this.userRoleTriggerSubscriptionControllerApi.getTriggerType().subscribe({
      next: (value) => { this.userRoleTriggerSubscriptionController.triggerType = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userRoleTriggerSubscriptionController.triggerType', error); },
    });
    this.userRoleTriggerSubscriptionControllerApi.getTriggerTypes().subscribe({
      next: (value) => { this.userRoleTriggerSubscriptionController.triggerTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userRoleTriggerSubscriptionController.triggerTypes', error); },
    });
    this.userRoleTriggerSubscriptionControllerApi.getTriggerSubscriptions().subscribe({
      next: (value) => { this.userRoleTriggerSubscriptionController.triggerSubscriptions = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userRoleTriggerSubscriptionController.triggerSubscriptions', error); },
    });
    this.userRoleTriggerSubscriptionControllerApi.getTriggerTypes().subscribe({
      next: (value) => { this.triggerTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('userRoleTriggerSubscriptionController.triggerTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('triggerType', this.triggerTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected fillUserRoleSubscription(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: userRoleTriggerSubscriptionController.fillUserRoleSubscription
    // business logic not yet extracted for fillUserRoleSubscription — see eir::uir's module docs
    console.warn("fillUserRoleSubscription: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addUserRoleSubscription(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: userRoleTriggerSubscriptionController.addUserRoleSubscription
    // business logic not yet extracted for addUserRoleSubscription — see eir::uir's module docs
    console.warn("addUserRoleSubscription: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
