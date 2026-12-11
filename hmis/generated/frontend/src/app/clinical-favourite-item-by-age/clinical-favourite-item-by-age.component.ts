import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FavouriteControllerApi } from '../api/favourite-controller.api';
import { PharmaceuticalItemCategoryControllerApi } from '../api/pharmaceutical-item-category-controller.api';

@Component({
  selector: 'app-clinical-favourite-item-by-age',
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
      <button type="button" class="ui-button-success ui-button-sm mr-2" (click)="prepareAddingFavouriteItem()" [disabled]="submitting()">Add New</button>
      <button type="button" class="ui-button-info ui-button-sm" (click)="fillFavouriteMedicines()" [disabled]="submitting()">Fill <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to item not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="includeVtm" type="checkbox" formControlName="includeVtm" />
      @if (form.get('includeVtm')?.value) {<label for="includeVtm">VTM</label>} @else {<label for="includeVtm">VTM</label>}
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="includeAtm" type="checkbox" formControlName="includeAtm" />
      @if (form.get('includeAtm')?.value) {<label for="includeAtm">ATM</label>} @else {<label for="includeAtm">ATM</label>}
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="includeVmp" type="checkbox" formControlName="includeVmp" />
      @if (form.get('includeVmp')?.value) {<label for="includeVmp">VMP</label>} @else {<label for="includeVmp">VMP</label>}
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="includeAmp" type="checkbox" formControlName="includeAmp" />
      @if (form.get('includeAmp')?.value) {<label for="includeAmp">AMP</label>} @else {<label for="includeAmp">AMP</label>}
      <span>{{ favouriteController.selectedMedicineTypesText }}</span>
      <button type="button" class="ui-button-sm ui-button-outlined" (click)="selectAllMedicineTypes()" [disabled]="submitting()">All</button>
      <button type="button" class="ui-button-sm ui-button-outlined" (click)="deselectAllMedicineTypes()" [disabled]="submitting()">None</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="item" type="text" autocomplete="off" [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to item not reproduced: autocomplete_columns_not_carried, inputStyleClass -->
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
        <label class="font-weight-bold">From Age:</label>
        <div class="d-flex align-items-center mb-2" style="gap: 0.5rem;">
          <!-- TODO(widget): p:inputNumber bound to fromYears not emitted: widget_not_proven -->
          <span class="text-muted small ml-1"> Years</span>
          <!-- TODO(widget): p:inputNumber bound to fromMonths not emitted: widget_not_proven -->
          <span class="text-muted small ml-1"> Months</span>
          <!-- TODO(widget): p:inputNumber bound to fromDaysComponent not emitted: widget_not_proven -->
          <span class="text-muted small ml-1"> Days</span>
        </div>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        Total:
        <!-- TODO(ui_text): static_attribute_not_carried:class -->
      <!-- TODO(widget): output bound to favouriteController.current.fromDays not emitted: endpoint_not_available -->
        days
        <label class="font-weight-bold">To Age:</label>
        <div class="d-flex align-items-center mb-2" style="gap: 0.5rem;">
          <!-- TODO(widget): p:inputNumber bound to toYears not emitted: widget_not_proven -->
          <span class="text-muted small ml-1"> Years</span>
          <!-- TODO(widget): p:inputNumber bound to toMonths not emitted: widget_not_proven -->
          <span class="text-muted small ml-1"> Months</span>
          <!-- TODO(widget): p:inputNumber bound to toDaysComponent not emitted: widget_not_proven -->
          <span class="text-muted small ml-1"> Days</span>
        </div>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        Total:
        <!-- TODO(ui_text): static_attribute_not_carried:class -->
      <!-- TODO(widget): output bound to favouriteController.current.toDays not emitted: endpoint_not_available -->
        days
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
        <label class="font-weight-bold">From Age:</label>
        <div class="d-flex align-items-center mb-2" style="gap: 0.5rem;">
          <!-- TODO(widget): p:inputNumber bound to fromYears not emitted: widget_not_proven -->
          <span class="text-muted small ml-1"> Years</span>
          <!-- TODO(widget): p:inputNumber bound to fromMonths not emitted: widget_not_proven -->
          <span class="text-muted small ml-1"> Months</span>
          <!-- TODO(widget): p:inputNumber bound to fromDaysComponent not emitted: widget_not_proven -->
          <span class="text-muted small ml-1"> Days</span>
        </div>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        Total:
        <!-- TODO(ui_text): static_attribute_not_carried:class -->
      <!-- TODO(widget): output bound to favouriteController.current.fromDays not emitted: endpoint_not_available -->
        days
        <label class="font-weight-bold">To Age:</label>
        <div class="d-flex align-items-center mb-2" style="gap: 0.5rem;">
          <!-- TODO(widget): p:inputNumber bound to toYears not emitted: widget_not_proven -->
          <span class="text-muted small ml-1"> Years</span>
          <!-- TODO(widget): p:inputNumber bound to toMonths not emitted: widget_not_proven -->
          <span class="text-muted small ml-1"> Months</span>
          <!-- TODO(widget): p:inputNumber bound to toDaysComponent not emitted: widget_not_proven -->
          <span class="text-muted small ml-1"> Days</span>
        </div>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        Total:
        <!-- TODO(ui_text): static_attribute_not_carried:class -->
      <!-- TODO(widget): output bound to favouriteController.current.toDays not emitted: endpoint_not_available -->
        days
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
      <!-- TODO(widget): p:dataTable bound to favouriteController.items not emitted: table_attributes_unsupported (column:headerText, sortBy) -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlg2&#39;).show() process=&#64;this update=dlgFavioriteMedicines) bound to favouriteController.prepareAddingFavouriteItem: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=favouriteTable) bound to favouriteController.fillFavouriteMedicines: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change update=acItem,noTypesWarning,typeStatusText) bound to includeVtm: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=change update=acItem,noTypesWarning,typeStatusText) bound to includeAtm: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=change update=acItem,noTypesWarning,typeStatusText) bound to includeVmp: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=change update=acItem,noTypesWarning,typeStatusText) bound to includeAmp: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action update=vtmToggle,atmToggle,vmpToggle,ampToggle,acItem,noTypesWarning,typeStatusText) bound to favouriteController.selectAllMedicineTypes: ajax_update_target_static:noTypesWarning -->
      <!-- TODO(p:commandButton event=action update=vtmToggle,atmToggle,vmpToggle,ampToggle,acItem,noTypesWarning,typeStatusText) bound to favouriteController.selectAllMedicineTypes: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=vtmToggle,atmToggle,vmpToggle,ampToggle,acItem,noTypesWarning,typeStatusText) bound to favouriteController.deselectAllMedicineTypes: ajax_update_target_static:noTypesWarning -->
      <!-- TODO(p:commandButton event=action update=vtmToggle,atmToggle,vmpToggle,ampToggle,acItem,noTypesWarning,typeStatusText) bound to favouriteController.deselectAllMedicineTypes: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;favouriteController.onItemSelected&#125; process=&#64;this update=tab) bound to item: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=change listener=#&#123;favouriteController.calculateFromDays()&#125; update=fromTotalDays) bound to favouriteController.fromYears: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;favouriteController.calculateFromDays()&#125; update=fromTotalDays) bound to favouriteController.fromMonths: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;favouriteController.calculateFromDays()&#125; update=fromTotalDays) bound to favouriteController.fromDaysComponent: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;favouriteController.calculateToDays()&#125; update=toTotalDays) bound to favouriteController.toYears: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;favouriteController.calculateToDays()&#125; update=toTotalDays) bound to favouriteController.toMonths: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;favouriteController.calculateToDays()&#125; update=toTotalDays) bound to favouriteController.toDaysComponent: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlg2&#39;).hide(); update=favouriteTable) bound to favouriteController.saveFavMedicine: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlg2&#39;).hide(); return false;) bound to offset:26692: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlg2&#39;).hide(); return false;) bound to offset:26692: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event=change listener=#&#123;favouriteController.calculateFromDays()&#125; update=fromTotalDaysEdit) bound to favouriteController.fromYears: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;favouriteController.calculateFromDays()&#125; update=fromTotalDaysEdit) bound to favouriteController.fromMonths: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;favouriteController.calculateFromDays()&#125; update=fromTotalDaysEdit) bound to favouriteController.fromDaysComponent: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;favouriteController.calculateToDays()&#125; update=toTotalDaysEdit) bound to favouriteController.toYears: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;favouriteController.calculateToDays()&#125; update=toTotalDaysEdit) bound to favouriteController.toMonths: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;favouriteController.calculateToDays()&#125; update=toTotalDaysEdit) bound to favouriteController.toDaysComponent: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgEdit&#39;).hide(); update=favouriteTable) bound to favouriteController.updateFavMedicine: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlgEdit&#39;).hide(); return false;) bound to offset:45421: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlgEdit&#39;).hide(); return false;) bound to offset:45421: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgEdit&#39;).show(); update=&#64;(.edit-dialog)) bound to favouriteController.prepareEditFavouriteMedicine: ajax_update_search_expression:&#64;(.edit-dialog) -->
      <!-- TODO(p:commandButton event=action onclick=return confirm(&#39;Are you sure you want to delete this favourite medicine?&#39;); update=favouriteTable) bound to favouriteController.removeFavouriteMedicine: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ClinicalFavouriteItemByAgeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    includeVtm: [false],
    includeAtm: [false],
    includeVmp: [false],
    includeAmp: [false],
    item: [''],
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dose: [0],
    doseUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    frequencyUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    duration: [0],
    durationUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    issue: [0],
    issueUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected favouriteController: { includeVtm: boolean | null; includeAtm: boolean | null; includeVmp: boolean | null; includeAmp: boolean | null; selectedMedicineTypesText: string | null; fromYears: number | null; fromMonths: number | null; fromDaysComponent: number | null; toYears: number | null; toMonths: number | null; toDaysComponent: number | null } = { includeVtm: null, includeAtm: null, includeVmp: null, includeAmp: null, selectedMedicineTypesText: null, fromYears: null, fromMonths: null, fromDaysComponent: null, toYears: null, toMonths: null, toDaysComponent: null };

  protected pharmaceuticalItemCategoryController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly favouriteControllerApi: FavouriteControllerApi,
    private readonly pharmaceuticalItemCategoryControllerApi: PharmaceuticalItemCategoryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.favouriteControllerApi.getIncludeVtm().subscribe({
      next: (value) => { this.favouriteController.includeVtm = value; /* TODO(read): scalar_control_not_proven: favouriteController.includeVtm */ },
      error: (error: unknown) => { console.error('favouriteController.includeVtm', error); },
    });
    this.favouriteControllerApi.getIncludeAtm().subscribe({
      next: (value) => { this.favouriteController.includeAtm = value; /* TODO(read): scalar_control_not_proven: favouriteController.includeAtm */ },
      error: (error: unknown) => { console.error('favouriteController.includeAtm', error); },
    });
    this.favouriteControllerApi.getIncludeVmp().subscribe({
      next: (value) => { this.favouriteController.includeVmp = value; /* TODO(read): scalar_control_not_proven: favouriteController.includeVmp */ },
      error: (error: unknown) => { console.error('favouriteController.includeVmp', error); },
    });
    this.favouriteControllerApi.getIncludeAmp().subscribe({
      next: (value) => { this.favouriteController.includeAmp = value; /* TODO(read): scalar_control_not_proven: favouriteController.includeAmp */ },
      error: (error: unknown) => { console.error('favouriteController.includeAmp', error); },
    });
    this.favouriteControllerApi.getSelectedMedicineTypesText().subscribe({
      next: (value) => { this.favouriteController.selectedMedicineTypesText = value;  },
      error: (error: unknown) => { console.error('favouriteController.selectedMedicineTypesText', error); },
    });
    this.favouriteControllerApi.getFromYears().subscribe({
      next: (value) => { this.favouriteController.fromYears = value;  },
      error: (error: unknown) => { console.error('favouriteController.fromYears', error); },
    });
    this.favouriteControllerApi.getFromMonths().subscribe({
      next: (value) => { this.favouriteController.fromMonths = value;  },
      error: (error: unknown) => { console.error('favouriteController.fromMonths', error); },
    });
    this.favouriteControllerApi.getFromDaysComponent().subscribe({
      next: (value) => { this.favouriteController.fromDaysComponent = value;  },
      error: (error: unknown) => { console.error('favouriteController.fromDaysComponent', error); },
    });
    this.favouriteControllerApi.getToYears().subscribe({
      next: (value) => { this.favouriteController.toYears = value;  },
      error: (error: unknown) => { console.error('favouriteController.toYears', error); },
    });
    this.favouriteControllerApi.getToMonths().subscribe({
      next: (value) => { this.favouriteController.toMonths = value;  },
      error: (error: unknown) => { console.error('favouriteController.toMonths', error); },
    });
    this.favouriteControllerApi.getToDaysComponent().subscribe({
      next: (value) => { this.favouriteController.toDaysComponent = value;  },
      error: (error: unknown) => { console.error('favouriteController.toDaysComponent', error); },
    });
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

  protected selectAllMedicineTypes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: favouriteController.selectAllMedicineTypes
    // business logic not yet extracted for selectAllMedicineTypes — see eir::uir's module docs
    console.warn("selectAllMedicineTypes: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected deselectAllMedicineTypes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: favouriteController.deselectAllMedicineTypes
    // business logic not yet extracted for deselectAllMedicineTypes — see eir::uir's module docs
    console.warn("deselectAllMedicineTypes: business logic not yet extracted — see eir::uir's module docs");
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
    this.favouriteControllerApi.getCompleteMedicineWithTypeFilter({ query: text }).subscribe({
      next: (list) => this.suggestions_item.set(list ?? []),
      error: (error: unknown) => console.error('completeMedicineWithTypeFilter', error),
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
