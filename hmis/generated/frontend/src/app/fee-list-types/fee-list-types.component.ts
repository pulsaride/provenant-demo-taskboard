import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CategoryControllerApi } from '../api/category-controller.api';
import { CategoryControllerDeleteFeeListTypeRequest, CategoryControllerPrepareAddFeeListTypeRequest, CategoryControllerSaveFeeListTypeRequest } from '../api/models';

@Component({
  selector: 'app-fee-list-types',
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
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="prepareAddFeeListType()" [disabled]="submitting()">Add New</button>
      <button type="button" (click)="deleteFeeListType()" [disabled]="submitting()">Delete</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: title -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="description" formControlName="description" class="w-100" title="Description"></textarea>
      <button type="button" (click)="saveFeeListType()" [disabled]="submitting()">Save</button>
      <!-- TODO(f:ajax event=change process=lstItems update=panelDetails) bound to categoryController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=btnAdd update=lstItems panelDetails) bound to categoryController.prepareAddFeeListType: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnDelete update=lstItems panelDetails) bound to categoryController.deleteFeeListType: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-primary event=action process=btnSave panelDetails update=lstItems) bound to categoryController.saveFeeListType: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class FeeListTypesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    description: [''],
  });


  protected categoryController: { feeListTypes: Record<string, string>[] } = { feeListTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly categoryControllerApi: CategoryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.categoryControllerApi.getFeeListTypes().subscribe({
      next: (value) => { this.categoryController.feeListTypes = value;  },
      error: (error: unknown) => { console.error('categoryController.feeListTypes', error); },
    });
  }

  protected prepareAddFeeListType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDescription: this.form.getRawValue().description, currentName: this.form.getRawValue().name } as unknown as CategoryControllerPrepareAddFeeListTypeRequest;
    this.categoryControllerApi.prepareAddFeeListType(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('prepareAddFeeListType', error);
        this.submitting.set(false);
      },
    });
  }

  protected deleteFeeListType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDescription: this.form.getRawValue().description, currentName: this.form.getRawValue().name } as unknown as CategoryControllerDeleteFeeListTypeRequest;
    this.categoryControllerApi.deleteFeeListType(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('deleteFeeListType', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveFeeListType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDescription: this.form.getRawValue().description, currentName: this.form.getRawValue().name } as unknown as CategoryControllerSaveFeeListTypeRequest;
    this.categoryControllerApi.saveFeeListType(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveFeeListType', error);
        this.submitting.set(false);
      },
    });
  }
}
