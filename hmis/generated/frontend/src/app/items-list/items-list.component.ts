import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ItemControllerApi } from '../api/item-controller.api';
import { ItemControllerFilteredItemsView } from '../api/models';

@Component({
  selector: 'app-items-list',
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
      <!-- TODO(widget): p:autoComplete bound to filterInstitution not emitted: entity_converter_not_proven:force_selection_absent -->
      <button type="button" (click)="fillInstitutionItems()" [disabled]="submitting()">Fill Institution Items </button>
      <!-- TODO(widget): p:autoComplete bound to filterDepartment not emitted: entity_converter_not_proven:force_selection_absent -->
      <button type="button" (click)="fillDepartmentItems()" [disabled]="submitting()">Fill Department Items </button>
      <button type="button" (click)="fillItemsWithoutInstitution()" [disabled]="submitting()">Fill Items without Institution </button>
      <button type="button" (click)="fillItemsWithoutDepartment()" [disabled]="submitting()">Fill Items without Department </button>
      <!-- TODO(widget): p:dataTable bound to itemController.filteredItems not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
    </form>
  `,
})
export class ItemsListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected itemController: { filteredItems: ItemControllerFilteredItemsView[] } = { filteredItems: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.itemControllerApi.getFilteredItems().subscribe({
      next: (value) => { this.itemController.filteredItems = value;  },
      error: (error: unknown) => { console.error('itemController.filteredItems', error); },
    });
  }

  protected fillInstitutionItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: itemController.fillInstitutionItems
    // business logic not yet extracted for fillInstitutionItems — see eir::uir's module docs
    console.warn("fillInstitutionItems: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/admin/items/list.xhtml)
    this.submitting.set(false);
  }

  protected fillDepartmentItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: itemController.fillDepartmentItems
    // business logic not yet extracted for fillDepartmentItems — see eir::uir's module docs
    console.warn("fillDepartmentItems: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/admin/items/list.xhtml)
    this.submitting.set(false);
  }

  protected fillItemsWithoutInstitution(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: itemController.fillItemsWithoutInstitution
    // business logic not yet extracted for fillItemsWithoutInstitution — see eir::uir's module docs
    console.warn("fillItemsWithoutInstitution: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /items-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/admin/items/list.xhtml)
    this.submitting.set(false);
  }

  protected fillItemsWithoutDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: itemController.fillItemsWithoutDepartment
    // business logic not yet extracted for fillItemsWithoutDepartment — see eir::uir's module docs
    console.warn("fillItemsWithoutDepartment: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /items-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/admin/items/list.xhtml)
    this.submitting.set(false);
  }
}
