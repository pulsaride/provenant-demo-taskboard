import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConsumableCategoryControllerApi } from '../api/consumable-category-controller.api';
import { ConsumableCategoryControllerItemsView } from '../api/models';

@Component({
  selector: 'app-consumable-category-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <!-- TODO(widget): p:dataTable bound to consumableCategoryController.items not emitted: table_attributes_unsupported (ajax, column:headerText, column:sortBy, selection, selectionMode) -->
      <!-- TODO(p:ajax event=rowSelect update=createButton viewButton editButton deleteButton) bound to consumableCategoryController.items: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect update=createButton viewButton editButton deleteButton) bound to consumableCategoryController.items: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;ConsumableCategoryCreateDialog&#39;).show() update=:ConsumableCategoryCreateForm) bound to consumableCategoryController.prepareCreate: ajax_update_target_unresolved::ConsumableCategoryCreateForm -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;ConsumableCategoryCreateDialog&#39;).show() update=:ConsumableCategoryCreateForm) bound to consumableCategoryController.prepareCreate: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;ConsumableCategoryViewDialog&#39;).show() update=:ConsumableCategoryViewForm) bound to offset:2775: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;ConsumableCategoryViewDialog&#39;).show() update=:ConsumableCategoryViewForm) bound to offset:2775: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;ConsumableCategoryEditDialog&#39;).show() update=:ConsumableCategoryEditForm) bound to offset:3044: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;ConsumableCategoryEditDialog&#39;).show() update=:ConsumableCategoryEditForm) bound to offset:3044: ajax_script_not_carried:oncomplete -->
    </form>
  `,
})
export class ConsumableCategoryListComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected consumableCategoryController: { items: ConsumableCategoryControllerItemsView[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly consumableCategoryControllerApi: ConsumableCategoryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.consumableCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.consumableCategoryController.items = value;  },
      error: (error: unknown) => { console.error('consumableCategoryController.items', error); },
    });
  }
}
