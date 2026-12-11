import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-scheduled-process-configurations',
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
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add New</button>
      <button type="button" (click)="edit()" [disabled]="submitting()">Edit</button>
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <label>Process</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="scheduledProcess" formControlName="scheduledProcess">
        <option [ngValue]="null">Select</option>
        @for (item of scheduledProcessesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to scheduledProcess not reproduced: class -->
      <label>Frequency</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="scheduledFrequency" formControlName="scheduledFrequency">
        <option [ngValue]="null">Select</option>
        @for (item of scheduledFrequenciesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to scheduledFrequency not reproduced: class -->
      <label>Institution</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass -->
      <label>Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, inputStyleClass -->
      <label>Site</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="site" type="text" formControlName="site" />
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: class, inputStyleClass -->
      <label>Next Supposed At</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="nextSupposedAt" type="text" formControlName="nextSupposedAt" />
      <!-- TODO(widget-attributes): attributes bound to nextSupposedAt not reproduced: class, inputStyleClass, pattern -->
      <label>Last Supposed At</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="lastSupposedAt" type="text" formControlName="lastSupposedAt" />
      <!-- TODO(widget-attributes): attributes bound to lastSupposedAt not reproduced: class, inputStyleClass, pattern -->
      <label>Last Process Completed</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="lastProcessCompleted" type="checkbox" formControlName="lastProcessCompleted" />
      @if (form.get('lastProcessCompleted')?.value) {<label for="lastProcessCompleted">Yes</label>} @else {<label for="lastProcessCompleted">No</label>}
      <!-- TODO(widget-attributes): attributes bound to lastProcessCompleted not reproduced: class -->
      <label>Last Run Started</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="lastRunStarted" type="text" formControlName="lastRunStarted" />
      <!-- TODO(widget-attributes): attributes bound to lastRunStarted not reproduced: class, inputStyleClass, pattern -->
      <label>Last Run Ended</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="lastRunEnded" type="text" formControlName="lastRunEnded" />
      <!-- TODO(widget-attributes): attributes bound to lastRunEnded not reproduced: class, inputStyleClass, pattern -->
      <button type="button" (click)="runLastScheduled()" [disabled]="submitting()">Run Last</button>
      <button type="button" (click)="runNextScheduled()" [disabled]="submitting()">Run Next</button>
      <button type="button" (click)="save()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="cancel()" [disabled]="submitting()">Cancel</button>
      <div class="ui-messages ui-widget" aria-live="polite" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
          </div>
        }
      </div>
      <!-- TODO(p:commandButton class=ui-button-success m-1 event=action process=addBtn update=&#64;form) bound to scheduledProcessConfigurationController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning m-1 event=action process=editBtn update=&#64;form) bound to scheduledProcessConfigurationController.edit: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger m-1 event=action onclick=return confirm(&#39;Are you sure?&#39;); process=deleteBtn update=&#64;form) bound to scheduledProcessConfigurationController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= update=detailPanel) bound to scheduledProcessConfigurationController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info m-1 event=action process=runLastBtn update=&#64;form) bound to scheduledProcessConfigurationController.runLastScheduled: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info m-1 event=action process=runNextBtn update=&#64;form) bound to scheduledProcessConfigurationController.runNextScheduled: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success m-1 event=action process=saveBtn detailPanel update=&#64;form) bound to scheduledProcessConfigurationController.save: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning m-1 event=action process=cancelBtn detailPanel update=&#64;form) bound to scheduledProcessConfigurationController.cancel: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ScheduledProcessConfigurationsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly scheduledProcessesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly scheduledFrequenciesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    scheduledProcess: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    scheduledFrequency: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [''],
    department: [''],
    site: [''],
    nextSupposedAt: [null as string | null],
    lastSupposedAt: [null as string | null],
    lastProcessCompleted: [null as boolean | null],
    lastRunStarted: [null as string | null],
    lastRunEnded: [null as string | null],
  });


  protected enumController: { scheduledProcesses: Record<string, string>[]; scheduledFrequencies: Record<string, string>[] } = { scheduledProcesses: [], scheduledFrequencies: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getScheduledProcesses().subscribe({
      next: (value) => { this.enumController.scheduledProcesses = value;  },
      error: (error: unknown) => { console.error('enumController.scheduledProcesses', error); },
    });
    this.enumControllerApi.getScheduledFrequencies().subscribe({
      next: (value) => { this.enumController.scheduledFrequencies = value;  },
      error: (error: unknown) => { console.error('enumController.scheduledFrequencies', error); },
    });
    this.enumControllerApi.getScheduledProcesses().subscribe({
      next: (value) => { this.scheduledProcessesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.scheduledProcesses items', error); },
    });
    this.enumControllerApi.getScheduledFrequencies().subscribe({
      next: (value) => { this.scheduledFrequenciesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.scheduledFrequencies items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: scheduledProcessConfigurationController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected edit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: scheduledProcessConfigurationController.edit
    // business logic not yet extracted for edit — see eir::uir's module docs
    console.warn("edit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected runLastScheduled(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: scheduledProcessConfigurationController.runLastScheduled
    // business logic not yet extracted for runLastScheduled — see eir::uir's module docs
    console.warn("runLastScheduled: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected runNextScheduled(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: scheduledProcessConfigurationController.runNextScheduled
    // business logic not yet extracted for runNextScheduled — see eir::uir's module docs
    console.warn("runNextScheduled: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: scheduledProcessConfigurationController.save
    // business logic not yet extracted for save — see eir::uir's module docs
    console.warn("save: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: scheduledProcessConfigurationController.cancel
    // business logic not yet extracted for cancel — see eir::uir's module docs
    console.warn("cancel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }
}
