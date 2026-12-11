import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ItemControllerApi } from '../api/item-controller.api';
import { StoreItemsDistributorsControllerApi } from '../api/store-items-distributors-controller.api';
import { StoreItemsDistributorsControllerItemsView } from '../api/models';

@Component({
  selector: 'app-store-items-distributors',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="addToPackage()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to currentInstitution not emitted: entity_converter_not_proven:converter_attribute (converter) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="currentItem" type="text" autocomplete="off" [value]="label_currentItem()" (input)="suggest_currentItem($any($event.target).value)" (blur)="blur_currentItem()" />
      <ul role="listbox" [hidden]="suggestions_currentItem().length === 0">@for (suggestion of suggestions_currentItem(); track suggestion['value']) {<li role="option" (mousedown)="pick_currentItem(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to currentItem not reproduced: autocomplete_columns_not_carried -->
      <button type="submit" [disabled]="submitting()">Add </button>
      <table>
        <thead>
          <tr>
            <th>Item Name</th>
            <th>Item Code</th>
            <th>Item BarCode</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          @for (i of storeItemsDistributorsController.items; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to storeItemsDistributorsController.items not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to storeItemsDistributorsController.items not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to storeItemsDistributorsController.items not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): p:command bound to removeFromPackage not emitted: row_command_not_carried:property_action_listener -->
                  <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <!-- TODO(f:ajax event=itemSelect process=lstSelect update=gpDetail) bound to storeItemsDistributorsController.currentInstitution: ajax_owner_not_emitted -->
    </form>
  `,
})
export class StoreItemsDistributorsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    currentItem: [''],
  });


  protected storeItemsDistributorsController: { items: StoreItemsDistributorsControllerItemsView[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly storeItemsDistributorsControllerApi: StoreItemsDistributorsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.storeItemsDistributorsControllerApi.getItems().subscribe({
      next: (value) => { this.storeItemsDistributorsController.items = value;  },
      error: (error: unknown) => { console.error('storeItemsDistributorsController.items', error); },
    });
  }

  protected addToPackage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: storeItemsDistributorsController.addToPackage
    // business logic not yet extracted for addToPackage — see eir::uir's module docs
    console.warn("addToPackage: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_currentItem = signal<readonly Record<string, string>[]>([]);
  protected readonly label_currentItem = signal<string>('');

  protected suggest_currentItem(text: string): void {
    this.label_currentItem.set(text);
    this.form.get('currentItem')?.setValue('');
    if (text.length < 1) {
      this.suggestions_currentItem.set([]);
      return;
    }
    this.itemControllerApi.getCompleteStoreItem({ query: text }).subscribe({
      next: (list) => this.suggestions_currentItem.set(list ?? []),
      error: (error: unknown) => console.error('completeStoreItem', error),
    });
  }

  protected pick_currentItem(suggestion: Record<string, string>): void {
    this.label_currentItem.set(suggestion['label']);
    this.form.get('currentItem')?.setValue(suggestion['value']);
    this.suggestions_currentItem.set([]);
  }

  protected blur_currentItem(): void {
    this.suggestions_currentItem.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('currentItem')?.value === '') {
      this.label_currentItem.set('');
    }
  }
}
