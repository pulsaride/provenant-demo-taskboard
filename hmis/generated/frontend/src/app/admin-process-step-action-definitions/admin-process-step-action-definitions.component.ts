import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ProcessControllerApi } from '../api/process-controller.api';

@Component({
  selector: 'app-admin-process-step-action-definitions',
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
      <button type="button" class="ui-button-warning m-1" (click)="editExistingProcessStepActionDefinition()" [disabled]="submitting()">Edit</button>
      <!-- TODO(widget): p:command bound to deleteProcessStepActionDefinition not emitted: command_script_not_carried:onclick -->
      <label for="processDefinition">Process Definition</label>
      <select id="processDefinition" formControlName="processDefinition">
        <option [ngValue]="null">Select</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to processDefinition not reproduced: class, filter, filterMatchMode -->
      <label for="processStepDefinition">Process Step Definition</label>
      <select id="processStepDefinition" formControlName="processStepDefinition">
        <option [ngValue]="null">Select</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to processStepDefinition not reproduced: class, filter, filterMatchMode -->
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
      <select id="actionType" formControlName="actionType">
        @for (item of processStepActionTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to actionType not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="directedProcessStepDefinition" formControlName="directedProcessStepDefinition">
        <option [ngValue]="null">No Step</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to directedProcessStepDefinition not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="active" type="checkbox" formControlName="active" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="version" type="text" formControlName="version" class="form-control mt-2" />
      <!-- TODO(widget-attributes): attributes bound to version not reproduced: label -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sequenceOrder" type="text" formControlName="sequenceOrder" class="form-control mt-2" />
      <!-- TODO(widget-attributes): attributes bound to sequenceOrder not reproduced: label -->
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
      <!-- TODO(p:commandButton class=ui-button-success m-1 event=action process=addNewBtn processSelect processStepSelect processStepActionSelect  update=processStepActionDetails editBtn deleteBtn) bound to processStepActionDefinitionController.addNewProcessStepActionDefinition: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action process=editBtn update=processStepActionDetails editBtn deleteBtn addNewBtn) bound to processStepActionDefinitionController.editExistingProcessStepActionDefinition: ajax_process_target_unresolved:editBtn -->
      <!-- TODO(p:commandButton class=ui-button-danger m-1 event=action onclick=return confirm(&#39;Are you sure you want to delete this process step action?&#39;); process=deleteBtn update=&#64;form) bound to processStepActionDefinitionController.deleteProcessStepActionDefinition: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= update=processStepSelect) bound to processDefinition: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=processStepActionSelect) bound to processStepDefinition: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=processStepActionSelect update=processStepActionDetails editBtn deleteBtn) bound to processStepActionDefinitionController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=processStepActionSelect) bound to directedProcessStepDefinition: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-success m-1 event=action process=saveBtn gridDetails update=&#64;form) bound to processStepActionDefinitionController.saveOrUpdateProcessStepActionDefinition: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning m-1 event=action process=cancelBtn gridDetails update=&#64;form) bound to processStepActionDefinitionController.reset: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class AdminProcessStepActionDefinitionsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<ProcessDefinition>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly processStepActionTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    processDefinition: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    processStepDefinition: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: ['', [Validators.required]],
    description: [''],
    actionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    directedProcessStepDefinition: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    active: [false],
    version: ['', [Validators.required]],
    sequenceOrder: [0, [Validators.required]],
  });


  protected processController: { processStepActionTypes: Record<string, string>[] } = { processStepActionTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly processControllerApi: ProcessControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.processControllerApi.getProcessStepActionTypes().subscribe({
      next: (value) => { this.processController.processStepActionTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('processController.processStepActionTypes', error); },
    });
    this.processControllerApi.getProcessStepActionTypes().subscribe({
      next: (value) => { this.processStepActionTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('processController.processStepActionTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('actionType', this.processStepActionTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected addNewProcessStepActionDefinition(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: processStepActionDefinitionController.addNewProcessStepActionDefinition
    // business logic not yet extracted for addNewProcessStepActionDefinition — see eir::uir's module docs
    console.warn("addNewProcessStepActionDefinition: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/process/admin/process_step_action_definitions.xhtml)
    this.submitting.set(false);
  }

  protected editExistingProcessStepActionDefinition(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:editBtn: processStepActionDefinitionController.editExistingProcessStepActionDefinition
    // business logic not yet extracted for editExistingProcessStepActionDefinition — see eir::uir's module docs
    console.warn("editExistingProcessStepActionDefinition: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/process/admin/process_step_action_definitions.xhtml)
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
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/process/admin/process_step_action_definitions.xhtml)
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
