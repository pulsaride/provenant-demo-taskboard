import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';

@Component({
  selector: 'app-process-process-step-action-definitions',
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
      <button type="button" (click)="addNewProcessStepActionDefinition()" [disabled]="submitting()">Add New</button>
      <label for="current">Process Definition</label>
      <select id="current" formControlName="current">
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to current not reproduced: class, filter, filterMatchMode -->
      <label for="current">Process Step Definition</label>
      <select id="current" formControlName="current">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to current not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <label class="font-weight-bold">Process Definition:</label>
      <span>{{ displayValues.name }}</span>
      <label class="font-weight-bold">Process Step Definition:</label>
      <span>{{ displayValues.name }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: label -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="description" formControlName="description" class="form-control mt-2" cols="30" rows="4"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="version" type="text" formControlName="version" class="form-control mt-2" />
      <!-- TODO(widget-attributes): attributes bound to version not reproduced: label -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="active" type="checkbox" formControlName="active" />
      <button type="button" (click)="saveOrUpdateProcessStepActionDefinition()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="reset()" [disabled]="submitting()">Cancel</button>
      <div class="ui-messages ui-widget" aria-live="polite" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
          </div>
        }
      </div>
      <!-- TODO(p:commandButton class=ui-button-success m-1 event=action process=addNewBtn update=&#64;form) bound to processStepActionDefinitionController.addNewProcessStepActionDefinition: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action process=editBtn update=&#64;form) bound to processStepActionDefinitionController.editExistingProcessStepActionDefinition: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger m-1 event=action onclick=return confirm(&#39;Are you sure you want to delete this process step action?&#39;); process=deleteBtn update=&#64;form) bound to processStepActionDefinitionController.deleteProcessStepActionDefinition: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger m-1 event=action onclick=return confirm(&#39;Are you sure you want to delete this process step action?&#39;); process=deleteBtn update=&#64;form) bound to processStepActionDefinitionController.deleteProcessStepActionDefinition: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event= update=processStepSelect) bound to current: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=processStepActionSelect) bound to current: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=processStepActionDetails) bound to processStepActionDefinitionController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success m-1 event=action process=saveBtn gridDetails update=&#64;form) bound to processStepActionDefinitionController.saveOrUpdateProcessStepActionDefinition: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning m-1 event=action process=cancelBtn gridDetails update=&#64;form) bound to processStepActionDefinitionController.reset: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ProcessProcessStepActionDefinitionsComponent {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<ProcessDefinition>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: ['', [Validators.required]],
    description: [''],
    version: ['', [Validators.required]],
    active: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_arity_mismatch; action method processStepActionDefinitionController.deleteProcessStepActionDefinition(path): argument binding unproven, no call emitted (source: src/main/webapp/process/process_step_action_definitions.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_arity_mismatch; action method processStepActionDefinitionController.editExistingProcessStepActionDefinition(path): argument binding unproven, no call emitted (source: src/main/webapp/process/process_step_action_definitions.xhtml)

  protected addNewProcessStepActionDefinition(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: processStepActionDefinitionController.addNewProcessStepActionDefinition
    // business logic not yet extracted for addNewProcessStepActionDefinition — see eir::uir's module docs
    console.warn("addNewProcessStepActionDefinition: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/process/process_step_action_definitions.xhtml)
    this.submitting.set(false);
  }

  protected saveOrUpdateProcessStepActionDefinition(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: processStepActionDefinitionController.saveOrUpdateProcessStepActionDefinition
    // business logic not yet extracted for saveOrUpdateProcessStepActionDefinition — see eir::uir's module docs
    console.warn("saveOrUpdateProcessStepActionDefinition: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/process/process_step_action_definitions.xhtml)
    this.submitting.set(false);
  }

  protected reset(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: processStepActionDefinitionController.reset
    // business logic not yet extracted for reset — see eir::uir's module docs
    console.warn("reset: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
