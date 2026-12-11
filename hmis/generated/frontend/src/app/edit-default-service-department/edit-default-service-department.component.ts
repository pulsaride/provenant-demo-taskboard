import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { CategoryControllerApi } from '../api/category-controller.api';
import { DefaultServiceDepartmentControllerApi } from '../api/default-service-department-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { DefaultServiceDepartmentControllerSaveExistingDefaultServiceDepartmentRequest } from '../api/models';

@Component({
  selector: 'app-edit-default-service-department',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveExistingDefaultServiceDepartment()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billingDepartment" type="text" autocomplete="off" [value]="label_billingDepartment()" (input)="suggest_billingDepartment($any($event.target).value)" (blur)="blur_billingDepartment()" />
      <ul role="listbox" [hidden]="suggestions_billingDepartment().length === 0">@for (suggestion of suggestions_billingDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_billingDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to billingDepartment not reproduced: autocomplete_columns_not_carried -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="performingDepartment" type="text" autocomplete="off" [value]="label_performingDepartment()" (input)="suggest_performingDepartment($any($event.target).value)" (blur)="blur_performingDepartment()" />
      <ul role="listbox" [hidden]="suggestions_performingDepartment().length === 0">@for (suggestion of suggestions_performingDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_performingDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to performingDepartment not reproduced: autocomplete_columns_not_carried -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="category" type="text" autocomplete="off" [value]="label_category()" (input)="suggest_category($any($event.target).value)" (blur)="blur_category()" />
      <ul role="listbox" [hidden]="suggestions_category().length === 0">@for (suggestion of suggestions_category(); track suggestion['value']) {<li role="option" (mousedown)="pick_category(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="item" type="text" autocomplete="off" [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <button type="submit" [disabled]="submitting()">Save</button>
    </form>
  `,
})
export class EditDefaultServiceDepartmentComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    billingDepartment: [''],
    performingDepartment: [''],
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

  protected saveExistingDefaultServiceDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/admin/items/edit_default_service_department.xhtml)
    const body = { currentBillingDepartment: this.form.getRawValue().billingDepartment, currentCategory: this.form.getRawValue().category, currentItem: this.form.getRawValue().item, currentPerformingDepartment: this.form.getRawValue().performingDepartment } as unknown as DefaultServiceDepartmentControllerSaveExistingDefaultServiceDepartmentRequest;
    this.defaultServiceDepartmentControllerApi.saveExistingDefaultServiceDepartment(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('saveExistingDefaultServiceDepartment', error);
        this.submitting.set(false);
      },
    });
  }

  protected readonly suggestions_billingDepartment = signal<readonly Record<string, string>[]>([]);
  protected readonly label_billingDepartment = signal<string>('');

  protected suggest_billingDepartment(text: string): void {
    this.label_billingDepartment.set(text);
    this.form.get('billingDepartment')?.setValue('');
    if (text.length < 1) {
      this.suggestions_billingDepartment.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_billingDepartment.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_billingDepartment(suggestion: Record<string, string>): void {
    this.label_billingDepartment.set(suggestion['label']);
    this.form.get('billingDepartment')?.setValue(suggestion['value']);
    this.suggestions_billingDepartment.set([]);
  }

  protected blur_billingDepartment(): void {
    this.suggestions_billingDepartment.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('billingDepartment')?.value === '') {
      this.label_billingDepartment.set('');
    }
  }

  protected readonly suggestions_performingDepartment = signal<readonly Record<string, string>[]>([]);
  protected readonly label_performingDepartment = signal<string>('');

  protected suggest_performingDepartment(text: string): void {
    this.label_performingDepartment.set(text);
    this.form.get('performingDepartment')?.setValue('');
    if (text.length < 1) {
      this.suggestions_performingDepartment.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_performingDepartment.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_performingDepartment(suggestion: Record<string, string>): void {
    this.label_performingDepartment.set(suggestion['label']);
    this.form.get('performingDepartment')?.setValue(suggestion['value']);
    this.suggestions_performingDepartment.set([]);
  }

  protected blur_performingDepartment(): void {
    this.suggestions_performingDepartment.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('performingDepartment')?.value === '') {
      this.label_performingDepartment.set('');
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
