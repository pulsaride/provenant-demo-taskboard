import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { ConfigOptionControllerApi } from '../api/config-option-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';
import { ConfigOptionControllerOptionView, ConfigOptionControllerOptionsView, OptionValueType } from '../api/models';

@Component({
  selector: 'app-admin-mange-institution-options',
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
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All</option>
        @for (item of loggableInstitutionsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter, placeholder -->
      <button type="button" (click)="saveUserPreferences()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="listInstitutionOptions()" [disabled]="submitting()">List Options</button>
      <button type="button" (click)="prepareNewOption()" [disabled]="submitting()">Add New Option</button>
      <table>
        <!-- TODO(widget): p:dataTable facet table:header not emitted: table_facet_not_carried (conditional_content) -->
        <thead>
          <tr>
            <th>Option Key</th>
            <th>Value Type</th>
            <th>Current Value</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (option of pageOf(configOptionController.options, tablePage1(), tableSize1()); track $index) {
            <tr>
              <td>
                  <span class="fw-bold">{{ option.optionKey }}</span>
              </td>
              <td>
                  <span class="badge badge-info px-2 py-1"><!-- TODO(ui_text): cell_value_type_not_proven:OptionValueType --></span>
              </td>
              <td>
                  <!-- TODO(ui_text): static_attribute_not_carried:title -->
                  {{ option.optionValue }}
              </td>
              <td>
                  <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
                  <!-- TODO(ui_text): command_text_not_carried -->
              </td>
            </tr>
          }
          @if ((configOptionController.options ?? []).length === 0) {
            <tr>
              <td colspan="4">No institution options found. Please select an institution and click &#39;List Options&#39;.</td>
            </tr>
          }
        </tbody>
      </table>
      <nav class="paginator">
        <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(configOptionController.options, tableSize1()))"></button>
        <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(configOptionController.options, tableSize1()))"></button>
        @for (n of pageNumbers(configOptionController.options, tableSize1()); track n) {
          <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
        }
        <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(configOptionController.options, tableSize1()))"></button>
        <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(configOptionController.options, tableSize1()) - 1, pageCount(configOptionController.options, tableSize1()))"></button>
      </nav>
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
            <input id="newOptionKeySuffix" type="text" formControlName="newOptionKeySuffix" class="w-100" placeholder="e.g. Enable Something" />
            <span>Will be saved as &quot;<!-- TODO(widget): output bound to configOptionController.institution.name not emitted: endpoint_not_available --> - &lt;key&gt;&quot;</span>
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
      <!-- TODO(p:ajax event= update=btnAddNewInstitutionOption) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=&#64;this cmbDepartment update=institutionOptionsForm:optionsTable) bound to configOptionController.listInstitutionOptions: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-primary mx-2 event=action oncomplete=PF(&#39;addOptionDialog&#39;).show() update=:addOptionForm) bound to configOptionController.prepareNewOption: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;optionEditDialog&#39;).show() update=:editForm) bound to offset:5924: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;optionEditDialog&#39;).hide(); process=&#64;this &#64;form update=:institutionOptionsForm:optionsTable) bound to configOptionController.saveOption: ajax_process_search_expression:&#64;this &#64;form -->
      <!-- TODO(p:ajax event= update=:addOptionForm:newOptionInitialValue) bound to optionValueType: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action oncomplete=if (args &amp;&amp; args.newOptionSaved) &#123; PF(&#39;addOptionDialog&#39;).hide(); &#125; process=&#64;this &#64;form update=:institutionOptionsForm:optionsTable :addOptionForm) bound to configOptionController.saveNewOption: ajax_process_search_expression:&#64;this &#64;form -->
      <!-- TODO(p:commandButton event=action oncomplete=if (args &amp;&amp; args.newOptionSaved) &#123; PF(&#39;addOptionDialog&#39;).hide(); &#125; process=&#64;this &#64;form update=:institutionOptionsForm:optionsTable :addOptionForm) bound to configOptionController.saveNewOption: ajax_script_not_carried:oncomplete -->
    </form>
  `,
})
export class AdminMangeInstitutionOptionsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly loggableInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly newOptionValueTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(duplicate_control): optionValue is bound by widgets of different kind or type (text(readonly=false):string:-:disabled=false / TextArea:string:-:disabled=false); the first defines the form control
  // TODO(duplicate_control): value is bound by widgets of different kind or type (text(readonly=false):string:-:disabled=false / TextArea:string:-:disabled=false); the first defines the form control
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    optionValue: [''],
    newOptionKeySuffix: [''],
    optionValueType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    value: [''],
  });


  protected configOptionController: { option: ConfigOptionControllerOptionView | null; newOptionKeySuffix: string | null; optionValueType: OptionValueType | null; newOptionValueTypes: Record<string, string>[]; value: string | null; options: ConfigOptionControllerOptionsView[] } = { option: null, newOptionKeySuffix: null, optionValueType: null, newOptionValueTypes: [], value: null, options: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(20);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly configOptionControllerApi: ConfigOptionControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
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

  protected saveUserPreferences(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.sessionControllerApi.saveUserPreferences().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveUserPreferences', error);
        this.submitting.set(false);
      },
    });
  }

  protected listInstitutionOptions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: configOptionController.listInstitutionOptions
    // business logic not yet extracted for listInstitutionOptions — see eir::uir's module docs
    console.warn("listInstitutionOptions: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareNewOption(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.configOptionControllerApi.prepareNewOption().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('prepareNewOption', error);
        this.submitting.set(false);
      },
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
}
