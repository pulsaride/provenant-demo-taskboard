import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ProcessDefinitionControllerApi } from '../api/process-definition-controller.api';
import { ProcessDefinitionControllerAddNewProcessRequest, ProcessDefinitionControllerResetRequest, ProcessDefinitionControllerSaveOrUpdateProcessRequest } from '../api/models';

@Component({
  selector: 'app-admin-process-definitions',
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
      <button type="button" (click)="addNewProcess()" [disabled]="submitting()">Add New</button>
      <!-- TODO(widget): call bound to processDefinitionController.editExistingProcess not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:command bound to deleteProcess not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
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
      <button type="button" (click)="saveOrUpdateProcess()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="reset()" [disabled]="submitting()">Cancel</button>
      <div class="ui-messages ui-widget" aria-live="polite" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
          </div>
        }
      </div>
      <!-- TODO(p:commandButton class=ui-button-success m-1 event=action process=addNewBtn update=&#64;form) bound to processDefinitionController.addNewProcess: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action process=editBtn update=&#64;form) bound to processDefinitionController.editExistingProcess: ajax_process_target_unresolved:editBtn -->
      <!-- TODO(p:commandButton class=ui-button-danger m-1 event=action onclick=return confirm(&#39;Are you sure you want to delete this process?&#39;); process=deleteBtn update=&#64;form) bound to processDefinitionController.deleteProcess: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= update=processDetails) bound to processDefinitionController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success m-1 event=action process=saveBtn gridDetails update=&#64;form) bound to processDefinitionController.saveOrUpdateProcess: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning m-1 event=action process=cancelBtn gridDetails update=&#64;form) bound to processDefinitionController.reset: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class AdminProcessDefinitionsComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    description: [''],
    version: ['', [Validators.required]],
    active: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly processDefinitionControllerApi: ProcessDefinitionControllerApi,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method deleteProcess(path): argument binding unproven, no call emitted (source: src/main/webapp/process/admin/process_definitions.xhtml)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method editExistingProcess(path): argument binding unproven, no call emitted (source: src/main/webapp/process/admin/process_definitions.xhtml)

  protected addNewProcess(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/process/admin/process_definitions.xhtml)
    const body = { currentActive: this.form.getRawValue().active, currentDescription: this.form.getRawValue().description, currentName: this.form.getRawValue().name, currentVersion: this.form.getRawValue().version } as unknown as ProcessDefinitionControllerAddNewProcessRequest;
    this.processDefinitionControllerApi.addNewProcess(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addNewProcess', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveOrUpdateProcess(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/process/admin/process_definitions.xhtml)
    const body = { currentActive: this.form.getRawValue().active, currentDescription: this.form.getRawValue().description, currentName: this.form.getRawValue().name, currentVersion: this.form.getRawValue().version } as unknown as ProcessDefinitionControllerSaveOrUpdateProcessRequest;
    this.processDefinitionControllerApi.saveOrUpdateProcess(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('saveOrUpdateProcess', error);
        this.submitting.set(false);
      },
    });
  }

  protected reset(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentActive: this.form.getRawValue().active, currentDescription: this.form.getRawValue().description, currentName: this.form.getRawValue().name, currentVersion: this.form.getRawValue().version } as unknown as ProcessDefinitionControllerResetRequest;
    this.processDefinitionControllerApi.reset(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('reset', error);
        this.submitting.set(false);
      },
    });
  }
}
