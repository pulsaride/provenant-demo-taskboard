import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InpatientPackageItemControllerApi } from '../api/inpatient-package-item-controller.api';

@Component({
  selector: 'app-inward-inpatient-package-item',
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
      <!-- TODO(widget): p:dataTable bound to inpatientPackageItemController.items not emitted: table_attributes_unsupported (stickyHeader) -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">New</button>
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <label>: </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="componentType" formControlName="componentType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of componentTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to componentType not reproduced: class -->
      <label>: </label>
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (maxResults) -->
      <label>: </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="speciality" formControlName="speciality">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to speciality not reproduced: class -->
      <label>: </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="roleLabel" type="text" formControlName="roleLabel" class="w-100" />
      <label>: </label>
      <!-- TODO(widget): p:inputNumber bound to qty not emitted: widget_not_proven -->
      <label>: </label>
      <!-- TODO(widget): p:inputNumber bound to fixedPrice not emitted: widget_not_proven -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:formPackageItems:gpComponentDetail) bound to offset:1871: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=btnSaveComponent gpComponentDetail update=tblComponents gpComponentDetail) bound to inpatientPackageItemController.saveSelected: ajax_process_target_unresolved:btnSaveComponent -->
      <!-- TODO(p:commandButton class=mx-2 event=action process=btnAddComponent update=gpComponentDetail) bound to inpatientPackageItemController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-danger event=action onclick=if (!confirm(&#39;Remove this component?&#39;)) return false; process=btnDeleteComponent update=tblComponents gpComponentDetail) bound to inpatientPackageItemController.delete: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InwardInpatientPackageItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly componentTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    componentType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    speciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    roleLabel: [''],
  });


  protected inpatientPackageItemController: { componentTypes: Record<string, string>[] } = { componentTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly inpatientPackageItemControllerApi: InpatientPackageItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inpatientPackageItemControllerApi.getComponentTypes().subscribe({
      next: (value) => { this.inpatientPackageItemController.componentTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inpatientPackageItemController.componentTypes', error); },
    });
    this.inpatientPackageItemControllerApi.getComponentTypes().subscribe({
      next: (value) => { this.componentTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inpatientPackageItemController.componentTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('componentType', this.componentTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnSaveComponent: inpatientPackageItemController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inpatientPackageItemController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
