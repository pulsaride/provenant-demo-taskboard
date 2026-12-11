import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ItemMappingControllerApi } from '../api/item-mapping-controller.api';
import { ItemMappingControllerAvailableItemsView } from '../api/models';

@Component({
  selector: 'app-manage-outside-charge-item-mappings',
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
      <!-- TODO(widget): p:autoComplete bound to outsideChargeSite not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
      <button type="button" (click)="fillItemMappingsForSelectedOutsideChargeSite()" [disabled]="submitting()">Fill Items Added For Site </button>
      <button type="button" (click)="addAllSelectedItemsToOutsideChargeSite()" [disabled]="submitting()">Add Items to Site </button>
      <!-- TODO(widget): p:dataTable bound to itemMappingController.availableItems not emitted: table_attributes_unsupported (column:selectionBox, column:sortBy, selection, selectionMode) -->
      <!-- TODO(widget): p:dataTable bound to itemMappingController.items not emitted: table_attributes_unsupported (column:selectionBox, column:sortBy, selection, selectionMode) -->
    </form>
  `,
})
export class ManageOutsideChargeItemMappingsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected itemMappingController: { availableItems: ItemMappingControllerAvailableItemsView[] } = { availableItems: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly itemMappingControllerApi: ItemMappingControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.itemMappingControllerApi.getAvailableItems().subscribe({
      next: (value) => { this.itemMappingController.availableItems = value;  },
      error: (error: unknown) => { console.error('itemMappingController.availableItems', error); },
    });
  }

  protected fillItemMappingsForSelectedOutsideChargeSite(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: itemMappingController.fillItemMappingsForSelectedOutsideChargeSite
    // business logic not yet extracted for fillItemMappingsForSelectedOutsideChargeSite — see eir::uir's module docs
    console.warn("fillItemMappingsForSelectedOutsideChargeSite: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addAllSelectedItemsToOutsideChargeSite(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: itemMappingController.addAllSelectedItemsToOutsideChargeSite
    // business logic not yet extracted for addAllSelectedItemsToOutsideChargeSite — see eir::uir's module docs
    console.warn("addAllSelectedItemsToOutsideChargeSite: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
