import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { AssetCategoryControllerApi } from '../api/asset-category-controller.api';
import { AssetCategoryControllerItemsView } from '../api/models';

@Component({
  selector: 'app-asset-category-list',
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
      <div class="ui-growl ui-widget" id="growl">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): p:dataTable bound to assetCategoryController.items not emitted: table_attributes_unsupported (ajax, column:headerText, selection, selectionMode) -->
      <!-- TODO(p:ajax event=rowSelect update=createButton viewButton editButton deleteButton) bound to assetCategoryController.items: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect update=createButton viewButton editButton deleteButton) bound to assetCategoryController.items: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;AssetCategoryCreateDialog&#39;).show() update=:AssetCategoryCreateForm) bound to assetCategoryController.prepareCreate: ajax_update_target_unresolved::AssetCategoryCreateForm -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;AssetCategoryCreateDialog&#39;).show() update=:AssetCategoryCreateForm) bound to assetCategoryController.prepareCreate: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;AssetCategoryViewDialog&#39;).show() update=:AssetCategoryViewForm) bound to offset:2639: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;AssetCategoryViewDialog&#39;).show() update=:AssetCategoryViewForm) bound to offset:2639: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;AssetCategoryEditDialog&#39;).show() update=:AssetCategoryEditForm) bound to offset:2892: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;AssetCategoryEditDialog&#39;).show() update=:AssetCategoryEditForm) bound to offset:2892: ajax_script_not_carried:oncomplete -->
    </form>
  `,
})
export class AssetCategoryListComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected assetCategoryController: { items: AssetCategoryControllerItemsView[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly assetCategoryControllerApi: AssetCategoryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.assetCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.assetCategoryController.items = value;  },
      error: (error: unknown) => { console.error('assetCategoryController.items', error); },
    });
  }
}
