import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { RoomCategoryControllerApi } from '../api/room-category-controller.api';
import { RoomFacilityChargeControllerApi } from '../api/room-facility-charge-controller.api';

@Component({
  selector: 'app-inward-room-facility',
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
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add </button>
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100 ml-2" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="room" formControlName="room">
        <option [ngValue]="null">Select Room</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to room not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="roomCategory" formControlName="roomCategory">
        <option [ngValue]="null">Select Room Category</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to roomCategory not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="durationUnit" formControlName="durationUnit">
        @for (item of durationUnitsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to durationUnit not reproduced: class, title -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="durationHours" type="text" formControlName="durationHours" class="w-100 mt-2 mb-2" />
      <!-- TODO(widget-attributes): attributes bound to durationHours not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="overShootHours" type="text" formControlName="overShootHours" class="w-100 ml-2" />
      <!-- TODO(widget-attributes): attributes bound to overShootHours not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="adminstrationCharge" type="text" formControlName="adminstrationCharge" class="w-100 mt-2 mb-2" />
      <!-- TODO(widget-attributes): attributes bound to adminstrationCharge not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="medicalCareCharge" type="text" formControlName="medicalCareCharge" class="w-100 ml-2" />
      <!-- TODO(widget-attributes): attributes bound to medicalCareCharge not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="roomCharge" type="text" formControlName="roomCharge" class="w-100 mt-2 mb-2" />
      <!-- TODO(widget-attributes): attributes bound to roomCharge not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="maintananceCharge" type="text" formControlName="maintananceCharge" class="w-100 ml-2" />
      <!-- TODO(widget-attributes): attributes bound to maintananceCharge not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="nursingCharge" type="text" formControlName="nursingCharge" class="w-100 mt-2 mb-2" />
      <!-- TODO(widget-attributes): attributes bound to nursingCharge not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="durationDaysForMoCharge" type="text" formControlName="durationDaysForMoCharge" class="w-100 ml-2" />
      <!-- TODO(widget-attributes): attributes bound to durationDaysForMoCharge not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="moCharge" type="text" formControlName="moCharge" class="w-100  mt-2 mb-2" />
      <!-- TODO(widget-attributes): attributes bound to moCharge not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="moChargeForAfterDuration" type="text" formControlName="moChargeForAfterDuration" class="w-100 ml-2" />
      <!-- TODO(widget-attributes): attributes bound to moChargeForAfterDuration not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="linenCharge" type="text" formControlName="linenCharge" class="w-100 mt-2 mb-2" />
      <!-- TODO(widget-attributes): attributes bound to linenCharge not reproduced: autocomplete -->
      <!-- TODO(widget): p:autoComplete bound to selectedTimedItem not emitted: entity_converter_not_proven:source_shape (maxResults, onkeydown) -->
      <!-- TODO(widget): p:command bound to addTimedItem not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:dataTable bound to roomFacilityChargeController.currentTimedItems not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton class=ui-button-success w-25 event=action process=btnAdd update=lstSelect gpDetail ) bound to roomFacilityChargeController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger mx-2 w-25 event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                                     return false; process=btnDelete update=gpDetail lstSelect) bound to roomFacilityChargeController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail &#64;form:gpTimedItems) bound to roomFacilityChargeController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=btnSave gpDetail update=lstSelect) bound to roomFacilityChargeController.saveSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=itemSelect update=acTimedItem) bound to roomFacilityChargeController.selectedTimedItem: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success w-100 event=action onclick=return confirm(&#39;Add this Timed Item to the room facility?&#39;) process=btnAddTimedItem acTimedItem update=&#64;form:gpTimedItems) bound to roomFacilityChargeController.addTimedItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action onclick=return confirm(&#39;Remove this Timed Item from the room facility?&#39;) process=&#64;this update=&#64;form:gpTimedItems) bound to roomFacilityChargeController.removeTimedItem: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InwardRoomFacilityComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly durationUnitsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    room: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    roomCategory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [''],
    durationUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    durationHours: [0],
    overShootHours: [0],
    adminstrationCharge: [0],
    medicalCareCharge: [0],
    roomCharge: [0],
    maintananceCharge: [0],
    nursingCharge: [0],
    durationDaysForMoCharge: [0],
    moCharge: [0],
    moChargeForAfterDuration: [0],
    linenCharge: [0],
  });


  protected roomCategoryController: { items: Record<string, string>[] } = { items: [] };

  protected roomFacilityChargeController: { durationUnits: Record<string, string>[] } = { durationUnits: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly roomCategoryControllerApi: RoomCategoryControllerApi,
    private readonly roomFacilityChargeControllerApi: RoomFacilityChargeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.roomCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.roomCategoryController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('roomCategoryController.items', error); },
    });
    this.roomFacilityChargeControllerApi.getDurationUnits().subscribe({
      next: (value) => { this.roomFacilityChargeController.durationUnits = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('roomFacilityChargeController.durationUnits', error); },
    });
    this.roomFacilityChargeControllerApi.getDurationUnits().subscribe({
      next: (value) => { this.durationUnitsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('roomFacilityChargeController.durationUnits items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('durationUnit', this.durationUnitsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: roomFacilityChargeController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: roomFacilityChargeController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }
}
