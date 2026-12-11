import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { TriggerSubscriptionControllerApi } from '../api/trigger-subscription-controller.api';
import { TriggerSubscriptionControllerTriggerSubscriptionsView, TriggerType } from '../api/models';

@Component({
  selector: 'app-user-subscription',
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
        <label>Department</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="department" formControlName="department" [attr.disabled]="((triggerSubscriptionController.applicationWide === true)) ? '' : null">
          <option [ngValue]="null">Select</option>
          @for (item of departmentsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter, placeholder -->
        <button type="button" (click)="fillDepartmentSubscription()" [disabled]="submitting()">List Subscriptions</button>
        <label>Application-wide</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="applicationWide" type="checkbox" formControlName="applicationWide" />
        <label>Subscription to Add</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="triggerType" formControlName="triggerType">
          @for (item of triggerTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to triggerType not reproduced: class, filter, filterMatchMode -->
        <button type="button" (click)="addUserSubscription()" [disabled]="submitting()">Add Subscription</button>
      <!-- TODO(widget): p:dataTable bound to triggerSubscriptionController.triggerSubscriptions not emitted: table_attributes_unsupported (column:rendered) -->
      }
      <!-- TODO(p:ajax event= update=cmbDepartment) bound to applicationWide: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-success w-100 event=action update=tbl) bound to triggerSubscriptionController.addUserSubscription: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action update=tbl) bound to triggerSubscriptionController.moveSelectedUserSubscriptionUp: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=&#64;this update=tbl) bound to triggerSubscriptionController.moveSelectedUserSubscriptionUp: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-warning event=action update=tbl) bound to triggerSubscriptionController.moveSelectedUserSubscriptionDown: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=&#64;this update=tbl) bound to triggerSubscriptionController.moveSelectedUserSubscriptionDown: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action update=tbl) bound to triggerSubscriptionController.removeUserSubscription: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=&#64;this update=tbl) bound to triggerSubscriptionController.removeUserSubscription: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class UserSubscriptionComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly departmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly triggerTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    applicationWide: [false],
    triggerType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected triggerSubscriptionController: { departments: Record<string, string>[]; applicationWide: boolean | null; triggerType: TriggerType | null; triggerTypes: Record<string, string>[]; triggerSubscriptions: TriggerSubscriptionControllerTriggerSubscriptionsView[] } = { departments: [], applicationWide: null, triggerType: null, triggerTypes: [], triggerSubscriptions: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly triggerSubscriptionControllerApi: TriggerSubscriptionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-users-user-subscription-xhtml');
    this.triggerSubscriptionControllerApi.getDepartments().subscribe({
      next: (value) => { this.triggerSubscriptionController.departments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('triggerSubscriptionController.departments', error); },
    });
    this.triggerSubscriptionControllerApi.getApplicationWide().subscribe({
      next: (value) => { this.triggerSubscriptionController.applicationWide = value; /* TODO(read): scalar_control_not_proven: triggerSubscriptionController.applicationWide */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('triggerSubscriptionController.applicationWide', error); },
    });
    this.triggerSubscriptionControllerApi.getTriggerType().subscribe({
      next: (value) => { this.triggerSubscriptionController.triggerType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('triggerSubscriptionController.triggerType', error); },
    });
    this.triggerSubscriptionControllerApi.getTriggerTypes().subscribe({
      next: (value) => { this.triggerSubscriptionController.triggerTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('triggerSubscriptionController.triggerTypes', error); },
    });
    this.triggerSubscriptionControllerApi.getTriggerSubscriptions().subscribe({
      next: (value) => { this.triggerSubscriptionController.triggerSubscriptions = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('triggerSubscriptionController.triggerSubscriptions', error); },
    });
    this.triggerSubscriptionControllerApi.getDepartments().subscribe({
      next: (value) => { this.departmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('triggerSubscriptionController.departments items', error); },
    });
    this.triggerSubscriptionControllerApi.getTriggerTypes().subscribe({
      next: (value) => { this.triggerTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('triggerSubscriptionController.triggerTypes items', error); },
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

  protected fillDepartmentSubscription(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: triggerSubscriptionController.fillDepartmentSubscription
    // business logic not yet extracted for fillDepartmentSubscription — see eir::uir's module docs
    console.warn("fillDepartmentSubscription: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addUserSubscription(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: triggerSubscriptionController.addUserSubscription
    // business logic not yet extracted for addUserSubscription — see eir::uir's module docs
    console.warn("addUserSubscription: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
