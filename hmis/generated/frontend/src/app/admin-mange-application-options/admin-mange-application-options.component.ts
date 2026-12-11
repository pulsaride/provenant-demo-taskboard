import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ConfigOptionApplicationControllerApi } from '../api/config-option-application-controller.api';
import { ConfigOptionControllerApi } from '../api/config-option-controller.api';
import { ConfigOptionControllerOptionView, ConfigOptionControllerOptionsView, OptionValueType } from '../api/models';

@Component({
  selector: 'app-admin-mange-application-options',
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
      <button type="button" class="ui-button-primary" (click)="prepareNewOption()" [disabled]="submitting()">Add New Option</button>
      <button type="button" class="ui-button-danger" (click)="bulkDeleteSelectedOptions()" [disabled]="submitting()">Delete Selected</button>
      <button type="button" class="ui-button-warning" (click)="loadApplicationOptions()" [disabled]="submitting()">Reload Config</button>
      <button type="button" (click)="listApplicationOptions()" [disabled]="submitting()">List Application Options</button>
      <button type="button" (click)="navigateToDuplicateOptions()" [disabled]="submitting()">navigateToDuplicateOptions</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): p:dataTable bound to configOptionController.options not emitted: table_attributes_unsupported (column:class, column:facet:exportable, column:filterFunction, column:rendered, column:selectionBox, column:sortBy, filteredValue, selection, selectionMode) -->
      <dialog id="dlg_optionEditDialog">
        <header>Edit Option</header>
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <div class="d-flex">
          <div class="col-3"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="w-100">Option Key</label></div>
          <div class="col-9">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
          </div>
        </div>
        <hr>
        <div class="d-flex mt-3">
          <div class="col-3"><label>Key Value</label></div>
          <div class="col-9">
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="optionValue" type="text" formControlName="optionValue" class="w-100" />
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="optionValue" type="text" formControlName="optionValue" class="w-100" />
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <textarea id="optionValue" formControlName="optionValue" class="w-100" rows="5"></textarea>
            <!-- TODO(widget-attributes): attributes bound to optionValue not reproduced: autoResize -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="optionValue" type="text" formControlName="optionValue" class="w-100" />
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(widget): p:colorPicker bound to optionValue not emitted: widget_not_proven -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="optionValue" type="text" formControlName="optionValue" class="w-100" />
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="optionValue" formControlName="optionValue">
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
            </select>
            <!-- TODO(widget-attributes): attributes bound to optionValue not reproduced: filter, filterMatchMode -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(widget): p:toggleSwitch bound to optionValue not emitted: widget_not_proven -->
          </div>
        </div>
        <hr>
        <div class="d-flex mt-4">
          <div class="col-3"></div>
          <div class="col-9">
            <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
      <!-- TODO(widget): call bound to configOptionController.saveOption not emitted: endpoint_not_available -->
          </div>
        </div>
        <button type="button" (click)="hide_optionEditDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <dialog id="dlg_addOptionDialog">
        <header>Add New Option</header>
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <div class="d-flex">
          <div class="col-3"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="w-100">Option Key</label></div>
          <div class="col-9">
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="newOptionKeySuffix" type="text" formControlName="newOptionKeySuffix" class="w-100" placeholder="e.g. My Feature - Enable Something" />
          </div>
        </div>
        <hr>
        <div class="d-flex mt-3">
          <div class="col-3"><label>Value Type</label></div>
          <div class="col-9">
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="optionValueType" formControlName="optionValueType">
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
              @for (item of newOptionValueTypesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to optionValueType not reproduced: class -->
          </div>
        </div>
        <hr>
        <div class="d-flex mt-3">
          <div class="col-3"><label>Initial Value</label></div>
          <!-- TODO(ui_text): panel_group_attribute:id -->
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="value" type="text" formControlName="value" class="w-100" />
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <!-- TODO(ui_text): label_not_extracted -->
          <textarea id="value" formControlName="value" class="w-100" rows="5"></textarea>
          <!-- TODO(widget-attributes): attributes bound to value not reproduced: autoResize -->
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="value" type="text" formControlName="value" class="w-100" />
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <!-- TODO(widget): p:toggleSwitch bound to value not emitted: widget_not_proven -->
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        </div>
        <hr>
        <div class="d-flex mt-4">
          <div class="col-3"></div>
          <div class="col-9">
            <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
      <!-- TODO(widget): call bound to configOptionController.saveNewOption not emitted: endpoint_not_available -->
          </div>
        </div>
        <button type="button" (click)="hide_addOptionDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <dialog id="dlg_importDialog">
        <header>Import Configuration Options</header>
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <div class="mb-3">
          <p>Upload a CSV file with the following format:</p>
          <p><strong>Option Key, Option Value, Value Type, Enum Type</strong></p>
          <div class="text-info">
            <p><strong>Import Modes:</strong></p>
            <ul>
              <li><strong>Import and Replace:</strong> Updates existing options and creates new ones</li>
              <li><strong>Import Missing Only:</strong> Only creates new options, skips existing ones</li>
            </ul>
          </div>
        </div>
        <div class="mb-3">
          <!-- TODO(widget): p:fileUpload bound to uploadedFile not emitted: widget_not_proven -->
        </div>
        <div class="mb-3">
          <button type="button" class="ui-button-success mr-2" (click)="importAndReplaceOptionsFromCsv()" [disabled]="submitting()">Import and Replace</button>
          <button type="button" class="ui-button-warning mr-2" (click)="importMissingOnlyOptionsFromCsv()" [disabled]="submitting()">Import Missing Only</button>
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
        <div class="mt-3">
          <p class="text-info"><i class="pi pi-info-circle"></i> Supported Value Types: SHORT_TEXT, LONG_TEXT, BOOLEAN, LONG, DOUBLE, ENUM, COLOR </p>
        </div>
        <button type="button" (click)="hide_importDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;importDialog&#39;).show();) bound to offset:1426: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;optionEditDialog&#39;).show() update=:editForm) bound to offset:9216: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;optionEditDialog&#39;).hide(); process=&#64;this &#64;form update=:optionsForm:optionsTable :growl) bound to configOptionController.saveOption: ajax_process_search_expression:&#64;this &#64;form -->
      <!-- TODO(p:ajax event= update=:addOptionForm:newOptionInitialValue) bound to optionValueType: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action oncomplete=if (args &amp;&amp; args.newOptionSaved) &#123; PF(&#39;addOptionDialog&#39;).hide(); &#125; process=&#64;this &#64;form update=:optionsForm:optionsTable :addOptionForm) bound to configOptionController.saveNewOption: ajax_process_search_expression:&#64;this &#64;form -->
      <!-- TODO(p:commandButton event=action oncomplete=if (args &amp;&amp; args.newOptionSaved) &#123; PF(&#39;addOptionDialog&#39;).hide(); &#125; process=&#64;this &#64;form update=:optionsForm:optionsTable :addOptionForm) bound to configOptionController.saveNewOption: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;importDialog&#39;).hide();) bound to offset:26715: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AdminMangeApplicationOptionsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly newOptionValueTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(duplicate_control): optionValue is bound by widgets of different kind or type (text(readonly=false):string:-:disabled=false / TextArea:string:-:disabled=false); the first defines the form control
  // TODO(duplicate_control): optionValue is bound by widgets of different kind or type (text(readonly=false):string:-:disabled=false / select(multiple=false):string:-:disabled=false); the first defines the form control
  // TODO(duplicate_control): value is bound by widgets of different kind or type (text(readonly=false):string:-:disabled=false / TextArea:string:-:disabled=false); the first defines the form control
  protected readonly form = this.fb.nonNullable.group({
    optionValue: [''],
    newOptionKeySuffix: [''],
    optionValueType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    value: [''],
  });


  protected configOptionController: { option: ConfigOptionControllerOptionView | null; newOptionKeySuffix: string | null; optionValueType: OptionValueType | null; newOptionValueTypes: Record<string, string>[]; value: string | null; options: ConfigOptionControllerOptionsView[] } = { option: null, newOptionKeySuffix: null, optionValueType: null, newOptionValueTypes: [], value: null, options: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly configOptionApplicationControllerApi: ConfigOptionApplicationControllerApi,
    private readonly configOptionControllerApi: ConfigOptionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.configOptionControllerApi.getOption().subscribe({
      next: (value) => { this.configOptionController.option = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('configOptionController.option', error); },
    });
    this.configOptionControllerApi.getNewOptionKeySuffix().subscribe({
      next: (value) => { this.configOptionController.newOptionKeySuffix = value; if (value != null) { this.form.patchValue({ newOptionKeySuffix: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('configOptionController.newOptionKeySuffix', error); },
    });
    this.configOptionControllerApi.getOptionValueType().subscribe({
      next: (value) => { this.configOptionController.optionValueType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('configOptionController.optionValueType', error); },
    });
    this.configOptionControllerApi.getNewOptionValueTypes().subscribe({
      next: (value) => { this.configOptionController.newOptionValueTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('configOptionController.newOptionValueTypes', error); },
    });
    this.configOptionControllerApi.getValue().subscribe({
      next: (value) => { this.configOptionController.value = value; if (value != null) { this.form.patchValue({ value: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('configOptionController.value', error); },
    });
    this.configOptionControllerApi.getOptions().subscribe({
      next: (value) => { this.configOptionController.options = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('configOptionController.options', error); },
    });
    this.configOptionControllerApi.getNewOptionValueTypes().subscribe({
      next: (value) => { this.newOptionValueTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('configOptionController.newOptionValueTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('optionValueType', this.newOptionValueTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected prepareNewOption(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.configOptionControllerApi.prepareNewOption().subscribe({
      next: () => {
        this.show_addOptionDialog();
        this.reload_addOptionForm();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('prepareNewOption', error);
        this.submitting.set(false);
      },
    });
  }

  protected bulkDeleteSelectedOptions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.configOptionControllerApi.bulkDeleteSelectedOptions().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('bulkDeleteSelectedOptions', error);
        this.submitting.set(false);
      },
    });
  }

  protected loadApplicationOptions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.configOptionApplicationControllerApi.loadApplicationOptions().subscribe({
      next: () => {
        this.reload_optionsTable();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('loadApplicationOptions', error);
        this.submitting.set(false);
      },
    });
  }

  protected listApplicationOptions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.configOptionControllerApi.listApplicationOptions().subscribe({
      next: () => {
        this.reload_optionsTable();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('listApplicationOptions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDuplicateOptions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.configOptionControllerApi.navigateToDuplicateOptions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/config-option-duplicates');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDuplicateOptions', error);
        this.submitting.set(false);
      },
    });
  }

  protected importAndReplaceOptionsFromCsv(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/admin/institutions/admin_mange_application_options.xhtml)
    this.configOptionControllerApi.importAndReplaceOptionsFromCsv().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('importAndReplaceOptionsFromCsv', error);
        this.submitting.set(false);
      },
    });
  }

  protected importMissingOnlyOptionsFromCsv(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/admin/institutions/admin_mange_application_options.xhtml)
    this.configOptionControllerApi.importMissingOnlyOptionsFromCsv().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('importMissingOnlyOptionsFromCsv', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_addOptionForm(): void {
    this.configOptionControllerApi.getNewOptionKeySuffix().subscribe({
      next: (value) => { this.configOptionController.newOptionKeySuffix = value; if (value != null) { this.form.patchValue({ newOptionKeySuffix: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('configOptionController.newOptionKeySuffix', error); },
    });
    this.configOptionControllerApi.getNewOptionValueTypes().subscribe({
      next: (value) => { this.configOptionController.newOptionValueTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('configOptionController.newOptionValueTypes', error); },
    });
    this.configOptionControllerApi.getOptionValueType().subscribe({
      next: (value) => { this.configOptionController.optionValueType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('configOptionController.optionValueType', error); },
    });
    this.configOptionControllerApi.getValue().subscribe({
      next: (value) => { this.configOptionController.value = value; if (value != null) { this.form.patchValue({ value: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('configOptionController.value', error); },
    });
  }

  private reload_optionsTable(): void {
    this.configOptionControllerApi.getOptions().subscribe({
      next: (value) => { this.configOptionController.options = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('configOptionController.options', error); },
    });
  }

  protected show_optionEditDialog(): void {
    (document.getElementById('dlg_optionEditDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_optionEditDialog(): void {
    (document.getElementById('dlg_optionEditDialog') as HTMLDialogElement | null)?.close();
  }

  protected show_addOptionDialog(): void {
    (document.getElementById('dlg_addOptionDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_addOptionDialog(): void {
    (document.getElementById('dlg_addOptionDialog') as HTMLDialogElement | null)?.close();
  }

  protected show_importDialog(): void {
    (document.getElementById('dlg_importDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_importDialog(): void {
    (document.getElementById('dlg_importDialog') as HTMLDialogElement | null)?.close();
  }
}
