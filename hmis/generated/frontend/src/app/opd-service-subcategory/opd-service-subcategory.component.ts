import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ServiceSubCategoryControllerApi } from '../api/service-sub-category-controller.api';
import { ServiceSubCategoryControllerPrepareAddRequest, ServiceSubCategoryControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-opd-service-subcategory',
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
      <div class="ui-growl ui-widget">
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
      <!-- TODO(widget): p:selectOneListbox bound to parentCategory not emitted: widget_not_proven -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save Sub Category</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="mx-1" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="description" type="text" formControlName="description" class="mx-1" />
      <!-- TODO(widget-attributes): attributes bound to description not reproduced: autocomplete -->
      <!-- TODO(p:commandButton class=w-25 ui-button-success event=action process=btnAdd  update=lstSelect lstSelect1 gpDetail) bound to serviceSubCategoryController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=w-25 mx-1 ui-button-danger event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                             return false; process=btnDelete update=lstSelect lstSelect1 selectFocus) bound to serviceSubCategoryController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=lstSelect update=gpSelectText1 gpDetail) bound to serviceSubCategoryController.parentCategory: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event= process=lstSelect1 update=gpDetail) bound to serviceSubCategoryController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mt-2 ui-button-warning event=action process=btnSave gpDetail update=lstSelect lstSelect1 selectFocus) bound to serviceSubCategoryController.saveSelected: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class OpdServiceSubcategoryComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    description: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly serviceSubCategoryControllerApi: ServiceSubCategoryControllerApi,
  ) {}

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDescription: this.form.getRawValue().description, currentName: this.form.getRawValue().name } as unknown as ServiceSubCategoryControllerPrepareAddRequest;
    this.serviceSubCategoryControllerApi.prepareAdd(body).subscribe({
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
    const body = { currentDescription: this.form.getRawValue().description, currentName: this.form.getRawValue().name } as unknown as ServiceSubCategoryControllerSaveSelectedRequest;
    this.serviceSubCategoryControllerApi.saveSelected(body).subscribe({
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
