import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { CategoryControllerApi } from '../api/category-controller.api';
import { DefaultServiceDepartmentControllerApi } from '../api/default-service-department-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { DefaultServiceDepartmentControllerListDefaultServiceDepartmentsRequest } from '../api/models';

@Component({
  selector: 'app-list-default-service-departments',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="listDefaultServiceDepartments()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="orderingDepartment" type="text" autocomplete="off" [value]="label_orderingDepartment()" (input)="suggest_orderingDepartment($any($event.target).value)" (blur)="blur_orderingDepartment()" />
      <ul role="listbox" [hidden]="suggestions_orderingDepartment().length === 0">@for (suggestion of suggestions_orderingDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_orderingDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to orderingDepartment not reproduced: autocomplete_columns_not_carried -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="serviceDepartment" type="text" autocomplete="off" [value]="label_serviceDepartment()" (input)="suggest_serviceDepartment($any($event.target).value)" (blur)="blur_serviceDepartment()" />
      <ul role="listbox" [hidden]="suggestions_serviceDepartment().length === 0">@for (suggestion of suggestions_serviceDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_serviceDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to serviceDepartment not reproduced: autocomplete_columns_not_carried -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="category" type="text" autocomplete="off" [value]="label_category()" (input)="suggest_category($any($event.target).value)" (blur)="blur_category()" />
      <ul role="listbox" [hidden]="suggestions_category().length === 0">@for (suggestion of suggestions_category(); track suggestion['value']) {<li role="option" (mousedown)="pick_category(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="item" type="text" autocomplete="off" [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <button type="submit" [disabled]="submitting()">List Items</button>
      <!-- TODO(widget): p:dataTable bound to defaultServiceDepartmentController.items not emitted: table_attributes_unsupported (column:sortBy, filterEvent, sortMode) -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                                             return false; process=&#64;this update=:form:msg dptTbl) bound to defaultServiceDepartmentController.delete: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ListDefaultServiceDepartmentsComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    orderingDepartment: [''],
    serviceDepartment: [''],
    category: [''],
    item: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly categoryControllerApi: CategoryControllerApi,
    private readonly defaultServiceDepartmentControllerApi: DefaultServiceDepartmentControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}

  protected listDefaultServiceDepartments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { category: this.form.getRawValue().category, item: this.form.getRawValue().item, orderingDepartment: this.form.getRawValue().orderingDepartment, serviceDepartment: this.form.getRawValue().serviceDepartment } as unknown as DefaultServiceDepartmentControllerListDefaultServiceDepartmentsRequest;
    this.defaultServiceDepartmentControllerApi.listDefaultServiceDepartments(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('listDefaultServiceDepartments', error);
        this.submitting.set(false);
      },
    });
  }

  protected readonly suggestions_orderingDepartment = signal<readonly Record<string, string>[]>([]);
  protected readonly label_orderingDepartment = signal<string>('');

  protected suggest_orderingDepartment(text: string): void {
    this.label_orderingDepartment.set(text);
    this.form.get('orderingDepartment')?.setValue('');
    if (text.length < 1) {
      this.suggestions_orderingDepartment.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_orderingDepartment.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_orderingDepartment(suggestion: Record<string, string>): void {
    this.label_orderingDepartment.set(suggestion['label']);
    this.form.get('orderingDepartment')?.setValue(suggestion['value']);
    this.suggestions_orderingDepartment.set([]);
  }

  protected blur_orderingDepartment(): void {
    this.suggestions_orderingDepartment.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('orderingDepartment')?.value === '') {
      this.label_orderingDepartment.set('');
    }
  }

  protected readonly suggestions_serviceDepartment = signal<readonly Record<string, string>[]>([]);
  protected readonly label_serviceDepartment = signal<string>('');

  protected suggest_serviceDepartment(text: string): void {
    this.label_serviceDepartment.set(text);
    this.form.get('serviceDepartment')?.setValue('');
    if (text.length < 1) {
      this.suggestions_serviceDepartment.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_serviceDepartment.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_serviceDepartment(suggestion: Record<string, string>): void {
    this.label_serviceDepartment.set(suggestion['label']);
    this.form.get('serviceDepartment')?.setValue(suggestion['value']);
    this.suggestions_serviceDepartment.set([]);
  }

  protected blur_serviceDepartment(): void {
    this.suggestions_serviceDepartment.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('serviceDepartment')?.value === '') {
      this.label_serviceDepartment.set('');
    }
  }

  protected readonly suggestions_category = signal<readonly Record<string, string>[]>([]);
  protected readonly label_category = signal<string>('');

  protected suggest_category(text: string): void {
    this.label_category.set(text);
    this.form.get('category')?.setValue('');
    if (text.length < 1) {
      this.suggestions_category.set([]);
      return;
    }
    this.categoryControllerApi.getCompleteCategory({ query: text }).subscribe({
      next: (list) => this.suggestions_category.set(list ?? []),
      error: (error: unknown) => console.error('completeCategory', error),
    });
  }

  protected pick_category(suggestion: Record<string, string>): void {
    this.label_category.set(suggestion['label']);
    this.form.get('category')?.setValue(suggestion['value']);
    this.suggestions_category.set([]);
  }

  protected blur_category(): void {
    this.suggestions_category.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('category')?.value === '') {
      this.label_category.set('');
    }
  }

  protected readonly suggestions_item = signal<readonly Record<string, string>[]>([]);
  protected readonly label_item = signal<string>('');

  protected suggest_item(text: string): void {
    this.label_item.set(text);
    this.form.get('item')?.setValue('');
    if (text.length < 1) {
      this.suggestions_item.set([]);
      return;
    }
    this.itemControllerApi.getCompleteServicesPlusInvestigationsAll({ query: text }).subscribe({
      next: (list) => this.suggestions_item.set(list ?? []),
      error: (error: unknown) => console.error('completeServicesPlusInvestigationsAll', error),
    });
  }

  protected pick_item(suggestion: Record<string, string>): void {
    this.label_item.set(suggestion['label']);
    this.form.get('item')?.setValue(suggestion['value']);
    this.suggestions_item.set([]);
  }

  protected blur_item(): void {
    this.suggestions_item.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('item')?.value === '') {
      this.label_item.set('');
    }
  }
}
