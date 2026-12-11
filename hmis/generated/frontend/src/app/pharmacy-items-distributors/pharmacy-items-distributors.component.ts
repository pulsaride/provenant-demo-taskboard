import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ItemsDistributorsControllerApi } from '../api/items-distributors-controller.api';
import { ItemsDistributorsControllerItemsView } from '../api/models';

@Component({
  selector: 'app-pharmacy-items-distributors',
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
      <!-- TODO(widget): p:autoComplete bound to currentInstitution not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
      <button type="button" (click)="listItemForDistributer()" [disabled]="submitting()">List Items Supplied by the Supplier </button>
      <!-- TODO(widget): p:autoComplete bound to currentItem not emitted: widget_attributes_unsupported (maxResults, queryDelay) -->
      <button type="button" (click)="addItemToDistributor()" [disabled]="submitting()">Add Item to Supplier </button>
      <!-- TODO(widget): p:dataTable bound to itemsDistributorsController.items not emitted: table_attributes_unsupported (column:sortBy) -->
      <!-- TODO(f:ajax event=itemSelect process=lstSelect update=gpDetail) bound to itemsDistributorsController.currentInstitution: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyItemsDistributorsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected itemsDistributorsController: { items: ItemsDistributorsControllerItemsView[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly itemsDistributorsControllerApi: ItemsDistributorsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.itemsDistributorsControllerApi.getItems().subscribe({
      next: (value) => { this.itemsDistributorsController.items = value;  },
      error: (error: unknown) => { console.error('itemsDistributorsController.items', error); },
    });
  }

  protected listItemForDistributer(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: itemsDistributorsController.listItemForDistributer
    // business logic not yet extracted for listItemForDistributer — see eir::uir's module docs
    console.warn("listItemForDistributer: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addItemToDistributor(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: itemsDistributorsController.addItemToDistributor
    // business logic not yet extracted for addItemToDistributor — see eir::uir's module docs
    console.warn("addItemToDistributor: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
