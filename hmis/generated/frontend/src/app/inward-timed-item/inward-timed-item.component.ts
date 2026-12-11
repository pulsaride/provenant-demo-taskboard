import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';
import { TimedItemCategoryControllerApi } from '../api/timed-item-category-controller.api';
import { TimedItemControllerApi } from '../api/timed-item-controller.api';

@Component({
  selector: 'app-inward-timed-item',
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
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save </button>
      <label>: </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <label>: </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="printName" type="text" formControlName="printName" class="pdInputText w-100 mt-2 mb-2" />
      <!-- TODO(widget-attributes): attributes bound to printName not reproduced: autocomplete -->
      <label>: </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fullName" type="text" formControlName="fullName" class="pdInputText w-100" />
      <!-- TODO(widget-attributes): attributes bound to fullName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billedAs" type="checkbox" formControlName="billedAs" />
      <label for="billedAs">Billed as a seperate timedItem</label>
      <label>: </label>
      <!-- TODO(widget): p:autoComplete bound to billedAs not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="reportedAs" type="checkbox" formControlName="reportedAs" />
      <label for="reportedAs">Reported as a seperate timedItem</label>
      <label>: </label>
      <!-- TODO(widget): p:autoComplete bound to reportedAs not emitted: entity_converter_not_proven:source_shape -->
      <label>: </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Please select a Institution</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class -->
      <label>: </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Please select a Department</option>
        @for (item of institutionDepatrmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class -->
      <label>: </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="departmentType" formControlName="departmentType">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        @for (item of departmentTypeOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to departmentType not reproduced: class -->
      <label>: </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="inwardChargeType" formControlName="inwardChargeType">
        <option [ngValue]="null">Please select Charge</option>
        @for (item of inwardChargeTypesForSettingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to inwardChargeType not reproduced: class -->
      <label>: </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="category" formControlName="category">
        <option [ngValue]="null">Please select a Category</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: class -->
      <label>: </label>
      <!-- TODO(widget): p:selectBooleanCheckbox bound to userChangable not emitted: widget_attributes_unsupported (itemLabel) -->
      <label>: </label>
      <!-- TODO(widget): p:selectBooleanCheckbox bound to discountAllowed not emitted: widget_attributes_unsupported (itemLabel) -->
      <!-- TODO(p:commandButton class=w-25 ui-button-success  event=action process=btnAdd update=lstSelect gpDetail ) bound to timedItemController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=mx-2 w-25 ui-button-danger event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                                     return false; process=btnDelete update=lstSelect gpDetail) bound to timedItemController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=lstSelect update=gpDetail) bound to timedItemController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class= ui-button-warning event=action process=btnSave gpDetail update=lstSelect ) bound to timedItemController.saveSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change process=&#64;this update=billedAsIx) bound to billedAs: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=change process=&#64;this update=reportedAsIx) bound to reportedAs: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=change process=cmbIns update=cmbDep) bound to institution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class InwardTimedItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly inwardChargeTypesForSettingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    printName: [''],
    fullName: [''],
    billedAs: [false],
    reportedAs: [false],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    departmentType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    inwardChargeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { inwardChargeTypesForSetting: Record<string, string>[] } = { inwardChargeTypesForSetting: [] };

  protected timedItemCategoryController: { items: Record<string, string>[] } = { items: [] };

  protected timedItemController: { items: Record<string, string>[]; billedAs: boolean | null; reportedAs: boolean | null; institutionDepatrments: Record<string, string>[] } = { items: [], billedAs: null, reportedAs: null, institutionDepatrments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly timedItemCategoryControllerApi: TimedItemCategoryControllerApi,
    private readonly timedItemControllerApi: TimedItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.timedItemControllerApi.getItems().subscribe({
      next: (value) => { this.timedItemController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('timedItemController.items', error); },
    });
    this.timedItemControllerApi.getBilledAs().subscribe({
      next: (value) => { this.timedItemController.billedAs = value; /* TODO(read): scalar_control_not_proven: timedItemController.billedAs */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('timedItemController.billedAs', error); },
    });
    this.timedItemControllerApi.getReportedAs().subscribe({
      next: (value) => { this.timedItemController.reportedAs = value; /* TODO(read): scalar_control_not_proven: timedItemController.reportedAs */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('timedItemController.reportedAs', error); },
    });
    this.timedItemControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.timedItemController.institutionDepatrments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('timedItemController.institutionDepatrments', error); },
    });
    this.enumControllerApi.getInwardChargeTypesForSetting().subscribe({
      next: (value) => { this.enumController.inwardChargeTypesForSetting = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.inwardChargeTypesForSetting', error); },
    });
    this.timedItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.timedItemCategoryController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('timedItemCategoryController.items', error); },
    });
    this.timedItemControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('timedItemController.institutionDepatrments items', error); },
    });
    this.enumControllerApi.getDepartmentType$2().subscribe({
      next: (value) => { this.departmentTypeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.departmentType~2 items', error); },
    });
    this.enumControllerApi.getInwardChargeTypesForSetting().subscribe({
      next: (value) => { this.inwardChargeTypesForSettingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.inwardChargeTypesForSetting items', error); },
    });
    this.timedItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('timedItemCategoryController.items items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('departmentType', this.departmentTypeOptions(), (item) => item.value);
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
    this.timedItemControllerApi.prepareAdd().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('prepareAdd', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: timedItemController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
