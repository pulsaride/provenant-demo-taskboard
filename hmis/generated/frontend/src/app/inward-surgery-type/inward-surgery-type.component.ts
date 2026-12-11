import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { SurgeryTypeControllerApi } from '../api/surgery-type-controller.api';
import { SurgeryTypeControllerPrepareAddRequest, SurgeryTypeControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-inward-surgery-type',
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
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add </button>
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="mx-2 w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="description" formControlName="description" class="w-100 m-2"></textarea>
      <!-- TODO(p:commandButton class=w-25 ui-button-success event=action process=btnAdd update=lstSelect gpDetail btnDelete) bound to surgeryTypeController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=w-25 mx-2 ui-button-danger event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                                 return false; process=btnDelete update=lstSelect gpDetail msg) bound to surgeryTypeController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=lstSelect update=gpDetail btnDelete) bound to surgeryTypeController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=btnSave gpDetail update=lstSelect msg) bound to surgeryTypeController.saveSelected: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InwardSurgeryTypeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    description: [''],
  });


  protected surgeryTypeController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly surgeryTypeControllerApi: SurgeryTypeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.surgeryTypeControllerApi.getItems().subscribe({
      next: (value) => { this.surgeryTypeController.items = value;  },
      error: (error: unknown) => { console.error('surgeryTypeController.items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDescription: this.form.getRawValue().description, currentName: this.form.getRawValue().name } as unknown as SurgeryTypeControllerPrepareAddRequest;
    this.surgeryTypeControllerApi.prepareAdd(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('prepareAdd', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDescription: this.form.getRawValue().description, currentName: this.form.getRawValue().name } as unknown as SurgeryTypeControllerSaveSelectedRequest;
    this.surgeryTypeControllerApi.saveSelected(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('saveSelected', error);
        this.submitting.set(false);
      },
    });
  }
}
