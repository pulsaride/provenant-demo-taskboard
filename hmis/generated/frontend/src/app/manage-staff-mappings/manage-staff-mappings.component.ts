import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { StaffMappingControllerApi } from '../api/staff-mapping-controller.api';
import { StaffMappingType } from '../api/models';

@Component({
  selector: 'app-manage-staff-mappings',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="addMapping()" data-legacy-body>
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
      <label for="mappingType">Mapping Type</label>
      <select id="mappingType" formControlName="mappingType" (change)="ajax_mappingType_change()">
        @for (item of mappingTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to route not emitted: entity_converter_not_proven:source_shape (maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: widget_attributes_unsupported (maxResults) -->
      <button type="submit" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to staffMappingController.mappings not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton class=ui-button-success w-100 event=action process=&#64;form update=&#64;form) bound to staffMappingController.addMapping: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=&#64;this update=&#64;form) bound to staffMappingController.removeMapping: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ManageStaffMappingsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly mappingTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    mappingType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected staffMappingController: { mappingType: StaffMappingType | null; mappingTypes: Record<string, string>[] } = { mappingType: null, mappingTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly staffMappingControllerApi: StaffMappingControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.staffMappingControllerApi.getMappingType().subscribe({
      next: (value) => { this.staffMappingController.mappingType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('staffMappingController.mappingType', error); },
    });
    this.staffMappingControllerApi.getMappingTypes().subscribe({
      next: (value) => { this.staffMappingController.mappingTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('staffMappingController.mappingTypes', error); },
    });
    this.staffMappingControllerApi.getMappingTypes().subscribe({
      next: (value) => { this.mappingTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('staffMappingController.mappingTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('mappingType', this.mappingTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected addMapping(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: staffMappingController.addMapping
    // business logic not yet extracted for addMapping — see eir::uir's module docs
    console.warn("addMapping: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_mappingType_change(): void {
    if (this.form.controls['mappingType'].invalid) {
      this.form.controls['mappingType'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_needs_form_body for staffMappingController.fillMappings
  }
}
