import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { MeasurementUnitControllerApi } from '../api/measurement-unit-controller.api';
import { MeasurementUnitControllerDeleteRequest, MeasurementUnitControllerPrepareAddRequest, MeasurementUnitControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-manage-unit',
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
      <button type="button" (click)="delete()" [disabled]="submitting()">Delete </button>
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" />
      <!-- TODO(widget): p:selectBooleanButton bound to strengthUnit not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to packUnit not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to issueUnit not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to durationUnit not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to frequencyUnit not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:inputNumber bound to durationInHours not emitted: widget_not_proven -->
      <!-- TODO(widget): p:inputNumber bound to frequencyInHours not emitted: widget_not_proven -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(p:commandButton class=w-25 ui-button-success event=action process=btnAdd update=lstSelect gpDetail) bound to measurementUnitController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=lstSelect update=gpDetail) bound to measurementUnitController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class= m-1 ui-button-warning w-25 event=action process=gpDetail btnSave update=lstSelect msg) bound to measurementUnitController.saveSelected: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ManageUnitComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly measurementUnitControllerApi: MeasurementUnitControllerApi,
  ) {}

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: measurementUnitController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected delete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: measurementUnitController.delete
    // business logic not yet extracted for delete — see eir::uir's module docs
    console.warn("delete: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: measurementUnitController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
