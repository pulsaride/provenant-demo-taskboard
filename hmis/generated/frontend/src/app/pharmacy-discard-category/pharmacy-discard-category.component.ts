import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DiscardCategoryControllerApi } from '../api/discard-category-controller.api';
import { DiscardCategoryControllerPrepareAddRequest, DiscardCategoryControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-pharmacy-discard-category',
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
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(p:commandButton class=w-25 ui-button-success event=action process=btnAdd update=lstSelect gpDetail) bound to discardCategoryController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class= m-1 ui-button-danger w-25 event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                                      return false; process=btnDelete update=lstSelect gpDetail msg) bound to discardCategoryController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=lstSelect update=gpDetail) bound to discardCategoryController.current: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyDiscardCategoryComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly discardCategoryControllerApi: DiscardCategoryControllerApi,
  ) {}

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentName: this.form.getRawValue().name } as unknown as DiscardCategoryControllerPrepareAddRequest;
    this.discardCategoryControllerApi.prepareAdd(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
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
    const body = { currentName: this.form.getRawValue().name } as unknown as DiscardCategoryControllerSaveSelectedRequest;
    this.discardCategoryControllerApi.saveSelected(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveSelected', error);
        this.submitting.set(false);
      },
    });
  }
}
