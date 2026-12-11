import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ItemControllerApi } from '../api/item-controller.api';
import { PharmaceuticalItemCategoryControllerApi } from '../api/pharmaceutical-item-category-controller.api';

@Component({
  selector: 'app-clinical-favourite-item-by-weight',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="item" type="text" autocomplete="off" [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to item not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <button type="button" (click)="prepareAddingFavouriteItem()" [disabled]="submitting()">Add New </button>
      <button type="button" (click)="fillFavouriteMedicines()" [disabled]="submitting()">Fill <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to item not emitted: widget_not_proven -->
      <dialog id="dlg_dlg2">
        <header>Add Favourite Medicine</header>
        <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
        <label class="font-weight-bold">Selected Medicine:</label>
        <!-- TODO(ui_text): static_attribute_not_carried:class -->
      <!-- TODO(widget): output bound to favouriteController.item.name not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to favouriteController.item.medicineType not emitted: endpoint_not_available -->
        <span class="d-block mt-3"></span>
        <span class="d-block mt-3"></span>
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">From Weight (Kg):</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fromKg" type="text" formControlName="fromKg" class="w-100 mb-1" placeholder="Enter weight in kg" />
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <i class="fas fa-info-circle"></i>
        Approximately:
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">To Weight (Kg):</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="toKg" type="text" formControlName="toKg" class="w-100 mb-1" placeholder="Enter weight in kg" />
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <i class="fas fa-info-circle"></i>
        Approximately:
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <span class="d-block mt-3"></span>
        <span class="d-block mt-3"></span>
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">Medicine Category:</label>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to favouriteController.current.category.name not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="category" formControlName="category">
          <option [ngValue]="null">Select Category</option>
          @for (item of itemsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to category not reproduced: autoWidth -->
        <span class="d-block mt-3"></span>
        <span class="d-block mt-3"></span>
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">Dose:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="dose" type="text" formControlName="dose" class="w-100" placeholder="Enter dose amount" />
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">Dose Unit:</label>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to favouriteController.current.doseUnit.name not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="doseUnit" formControlName="doseUnit">
          <option [ngValue]="null">Select Dose Unit</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to doseUnit not reproduced: autoWidth -->
        <span class="d-block mt-3"></span>
        <span class="d-block mt-3"></span>
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">Frequency:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="frequencyUnit" formControlName="frequencyUnit">
          <option [ngValue]="null">Select Frequency</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to frequencyUnit not reproduced: autoWidth -->
        <span class="d-block mt-3"></span>
        <span class="d-block mt-3"></span>
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">Duration:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="duration" type="text" formControlName="duration" class="w-100" placeholder="Enter duration" />
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">Duration Unit:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="durationUnit" formControlName="durationUnit">
          <option [ngValue]="null">Select Duration Unit</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to durationUnit not reproduced: autoWidth -->
        <span class="d-block mt-3"></span>
        <span class="d-block mt-3"></span>
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">Issue Quantity:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="issue" type="text" formControlName="issue" class="w-100" placeholder="Enter quantity to issue" />
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">Issue Unit:</label>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to favouriteController.current.issueUnit.name not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="issueUnit" formControlName="issueUnit">
          <option [ngValue]="null">Select Issue Unit</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to issueUnit not reproduced: autoWidth -->
        <button type="button" (click)="saveFavMedicine()" [disabled]="submitting()">Save Favourite Medicine</button>
        <button type="button" (click)="hide_dlg2()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_dlgEdit">
        <header>Edit Favourite Medicine</header>
        <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
        <label class="font-weight-bold">Selected Medicine:</label>
        <!-- TODO(ui_text): static_attribute_not_carried:class -->
      <!-- TODO(widget): output bound to favouriteController.current.forItem.name not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to favouriteController.current.forItem.medicineType not emitted: endpoint_not_available -->
        <span class="d-block mt-3"></span>
        <span class="d-block mt-3"></span>
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">From Weight (Kg):</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fromKg" type="text" formControlName="fromKg" class="w-100 mb-1" placeholder="Enter weight in kg" />
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <i class="fas fa-info-circle"></i>
        Approximately:
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">To Weight (Kg):</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="toKg" type="text" formControlName="toKg" class="w-100 mb-1" placeholder="Enter weight in kg" />
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <i class="fas fa-info-circle"></i>
        Approximately:
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <span class="d-block mt-3"></span>
        <span class="d-block mt-3"></span>
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">Medicine Category:</label>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to favouriteController.current.category.name not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="category" formControlName="category">
          <option [ngValue]="null">Select Category</option>
          @for (item of itemsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to category not reproduced: autoWidth -->
        <span class="d-block mt-3"></span>
        <span class="d-block mt-3"></span>
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">Dose:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="dose" type="text" formControlName="dose" class="w-100" placeholder="Enter dose amount" />
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">Dose Unit:</label>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to favouriteController.current.doseUnit.name not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="doseUnit" formControlName="doseUnit">
          <option [ngValue]="null">Select Dose Unit</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to doseUnit not reproduced: autoWidth -->
        <span class="d-block mt-3"></span>
        <span class="d-block mt-3"></span>
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">Frequency:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="frequencyUnit" formControlName="frequencyUnit">
          <option [ngValue]="null">Select Frequency</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to frequencyUnit not reproduced: autoWidth -->
        <span class="d-block mt-3"></span>
        <span class="d-block mt-3"></span>
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">Duration:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="duration" type="text" formControlName="duration" class="w-100" placeholder="Enter duration" />
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">Duration Unit:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="durationUnit" formControlName="durationUnit">
          <option [ngValue]="null">Select Duration Unit</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to durationUnit not reproduced: autoWidth -->
        <span class="d-block mt-3"></span>
        <span class="d-block mt-3"></span>
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">Issue Quantity:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="issue" type="text" formControlName="issue" class="w-100" placeholder="Enter quantity to issue" />
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label class="font-weight-bold">Issue Unit:</label>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to favouriteController.current.issueUnit.name not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="issueUnit" formControlName="issueUnit">
          <option [ngValue]="null">Select Issue Unit</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to issueUnit not reproduced: autoWidth -->
        <button type="button" (click)="updateFavMedicine()" [disabled]="submitting()">Update Favourite Medicine</button>
        <button type="button" (click)="hide_dlgEdit()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:styleClass -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): p:dataTable bound to favouriteController.items not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;favouriteController.onItemSelected&#125; process=&#64;this update=tab) bound to item: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=ui-button-success mx-4 event=action oncomplete=PF(&#39;dlg2&#39;).show() process=&#64;this update=dlgFavioriteMedicines) bound to favouriteController.prepareAddingFavouriteItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info mx-2 event=action update=favouriteTable) bound to favouriteController.fillFavouriteMedicines: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=keyup update=fromWeightDisplay) bound to fromKg: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=blur update=fromWeightDisplay) bound to fromKg: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=keyup update=toWeightDisplay) bound to toKg: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=blur update=toWeightDisplay) bound to toKg: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlg2&#39;).hide(); update=favouriteTable) bound to favouriteController.saveFavMedicine: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlg2&#39;).hide(); return false;) bound to offset:19470: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlg2&#39;).hide(); return false;) bound to offset:19470: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event=keyup update=fromWeightDisplayEdit) bound to fromKg: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=blur update=fromWeightDisplayEdit) bound to fromKg: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=keyup update=toWeightDisplayEdit) bound to toKg: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=blur update=toWeightDisplayEdit) bound to toKg: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgEdit&#39;).hide(); update=favouriteTable) bound to favouriteController.updateFavMedicine: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlgEdit&#39;).hide(); return false;) bound to offset:36551: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlgEdit&#39;).hide(); return false;) bound to offset:36551: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-warning mr-1 event=action oncomplete=PF(&#39;dlgEdit&#39;).show(); update=&#64;(.edit-dialog)) bound to favouriteController.prepareEditFavouriteMedicine: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action onclick=return confirm(&#39;Are you sure you want to delete this favourite medicine?&#39;); update=favouriteTable) bound to favouriteController.removeFavouriteMedicine: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ClinicalFavouriteItemByWeightComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    item: [''],
    fromKg: [0],
    toKg: [0],
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dose: [0],
    doseUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    frequencyUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    duration: [0],
    durationUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    issue: [0],
    issueUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected pharmaceuticalItemCategoryController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly pharmaceuticalItemCategoryControllerApi: PharmaceuticalItemCategoryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.pharmaceuticalItemCategoryController.items = value;  },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items', error); },
    });
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items items', error); },
    });
  }

  protected prepareAddingFavouriteItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: favouriteController.prepareAddingFavouriteItem
    // business logic not yet extracted for prepareAddingFavouriteItem — see eir::uir's module docs
    console.warn("prepareAddingFavouriteItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillFavouriteMedicines(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: favouriteController.fillFavouriteMedicines
    // business logic not yet extracted for fillFavouriteMedicines — see eir::uir's module docs
    console.warn("fillFavouriteMedicines: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveFavMedicine(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: favouriteController.saveFavMedicine
    // business logic not yet extracted for saveFavMedicine — see eir::uir's module docs
    console.warn("saveFavMedicine: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updateFavMedicine(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: favouriteController.updateFavMedicine
    // business logic not yet extracted for updateFavMedicine — see eir::uir's module docs
    console.warn("updateFavMedicine: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_dlg2(): void {
    (document.getElementById('dlg_dlg2') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlg2(): void {
    (document.getElementById('dlg_dlg2') as HTMLDialogElement | null)?.close();
  }

  protected show_dlgEdit(): void {
    (document.getElementById('dlg_dlgEdit') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgEdit(): void {
    (document.getElementById('dlg_dlgEdit') as HTMLDialogElement | null)?.close();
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
    this.itemControllerApi.getCompleteMedicineByTypePriority({ query: text }).subscribe({
      next: (list) => this.suggestions_item.set(list ?? []),
      error: (error: unknown) => console.error('completeMedicineByTypePriority', error),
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
