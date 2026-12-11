import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { DesignComponentControllerApi } from '../api/design-component-controller.api';
import { DesignComponentControllerCurrentChoiceView, DesignComponentControllerCurrentDataEntryItemView, DesignComponentControllerCurrentItemChoicesView, DesignComponentControllerSaveDataEntryComponentOfFormRequest } from '../api/models';

@Component({
  selector: 'app-data-entry-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <div class="row">
          <div class="col-12 col-md-6 mb-2">
            <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
            <label class="form-label">Field Label</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="name" type="text" formControlName="name" class="form-control w-100" />
            <!-- TODO(widget-attributes): attributes bound to name not reproduced: validation_message:requiredMessage -->
          </div>
          <div class="col-12 col-md-6 mb-2">
            <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
            <label class="form-label">Code (optional)</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="code" type="text" formControlName="code" class="form-control w-100" />
          </div>
          <div class="col-12 mb-2">
            <label class="form-label">Help Text / Description</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <textarea id="description" formControlName="description" class="form-control w-100" rows="2"></textarea>
          </div>
          <div class="col-12 col-md-4 mb-2">
            <label class="form-label">Input Type</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="componentPresentationType" formControlName="componentPresentationType">
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
              @for (item of componentPresentationTypesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to componentPresentationType not reproduced: class, filter, filterMatchMode -->
          </div>
          <div class="col-12 col-md-4 mb-2">
            <label class="form-label">Data Type</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="componentDataType" formControlName="componentDataType">
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
              @for (item of componentDataTypesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to componentDataType not reproduced: class, filter, filterMatchMode -->
          </div>
          <div class="col-6 col-md-2 mb-2">
            <label class="form-label">Order</label>
            <!-- TODO(widget): p:spinner bound to orderNo not emitted: widget_not_proven -->
          </div>
          <div class="col-6 col-md-2 mb-2 d-flex align-items-end">
            <div class="form-check">
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="required" type="checkbox" formControlName="required" />
              <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
              <label class="ms-2">Mandatory</label>
            </div>
          </div>
        </div>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="row">
          <!-- TODO(ui_text): static_attribute_not_carried:style -->
          <label class="form-label">Placeholder</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="placeholder" type="text" formControlName="placeholder" class="w-100" />
          <!-- TODO(ui_text): static_attribute_not_carried:style -->
          <label class="form-label">Min Value</label>
          <!-- TODO(widget): p:inputNumber bound to minValue not emitted: widget_not_proven -->
          <!-- TODO(ui_text): static_attribute_not_carried:style -->
          <label class="form-label">Max Value</label>
          <!-- TODO(widget): p:inputNumber bound to maxValue not emitted: widget_not_proven -->
          <!-- TODO(ui_text): static_attribute_not_carried:style -->
          <label class="form-label">Step Size</label>
          <!-- TODO(widget): p:inputNumber bound to stepSize not emitted: widget_not_proven -->
          <!-- TODO(ui_text): static_attribute_not_carried:style -->
          <label class="form-label">Max Stars</label>
          <!-- TODO(widget): p:spinner bound to maxRating not emitted: widget_not_proven -->
          <!-- TODO(ui_text): static_attribute_not_carried:style -->
          <label class="form-label">On Label</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="onLabel" type="text" formControlName="onLabel" class="w-100" />
          <!-- TODO(ui_text): static_attribute_not_carried:style -->
          <label class="form-label">Off Label</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="offLabel" type="text" formControlName="offLabel" class="w-100" />
        </div>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <table>
          <thead>
            <tr>
              <th>Order</th>
              <th>Label</th>
              <th>Value</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            @for (ch of designComponentController.currentItemChoices; track $index) {
              <tr>
                <td>
                    {{ ch.orderNo }}
                </td>
                <td>
                    {{ ch.label }}
                </td>
                <td>
                    {{ ch.value }}
                </td>
                <td>
      <!-- TODO(widget): p:command bound to removeChoice not emitted: row_command_not_carried:row_argument -->
                </td>
              </tr>
            }
            @if ((designComponentController.currentItemChoices ?? []).length === 0) {
              <tr>
                <td colspan="4">No choices added yet</td>
              </tr>
            }
          </tbody>
        </table>
        <label class="form-label">Label</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="label" type="text" formControlName="label" class="w-100" />
        <label class="form-label">Value (blank = same as label)</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="value" type="text" formControlName="value" class="w-100" />
        <button type="button" (click)="addChoice()" [disabled]="submitting()">Add</button>
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <p class="text-muted small mb-2"> Tokens: <code>{{ '{' }}&#123;LABEL&#125;&#125;</code> — field label, <code>{{ '{' }}&#123;INPUT&#125;&#125;</code> — the input widget (edit mode), <code>{{ '{' }}&#123;VALUE&#125;&#125;</code> — the formatted stored value (view mode). Leave blank to use the default Bootstrap col-md-6 wrapper. </p>
        <div class="row">
          <div class="col-12 col-md-6 mb-2">
            <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
            <label class="form-label">Edit Wrapper HTML</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <textarea id="editHtml" formControlName="editHtml" class="w-100 font-monospace" attr.placeholder="&lt;div class=&quot;col-12 col-md-6 mb-3&quot;&gt;   &lt;label&gt;{{ '{' }}&#123;LABEL&#125;&#125;&lt;/label&gt;   {{ '{' }}&#123;INPUT&#125;&#125; &lt;/div&gt;" rows="5"></textarea>
          </div>
          <div class="col-12 col-md-6 mb-2">
            <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
            <label class="form-label">View Wrapper HTML</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <textarea id="viewHtml" formControlName="viewHtml" class="w-100 font-monospace" attr.placeholder="&lt;div class=&quot;col-12 col-md-6 mb-3&quot;&gt;   &lt;div class=&quot;text-muted small&quot;&gt;{{ '{' }}&#123;LABEL&#125;&#125;&lt;/div&gt;   &lt;div class=&quot;fw-semibold&quot;&gt;{{ '{' }}&#123;VALUE&#125;&#125;&lt;/div&gt; &lt;/div&gt;" rows="5"></textarea>
          </div>
        </div>
        <div class="d-flex gap-2 mt-2">
          <button type="button" class="ui-button-success" (click)="saveDataEntryComponentOfForm()" [disabled]="submitting()">Save</button>
          <button type="button" class="ui-button-flat" (click)="navigateToEditDataEntryForm()" [disabled]="submitting()">Cancel</button>
        </div>
      }
      <!-- TODO(p:ajax event= update=panelMeta panelChoices) bound to componentPresentationType: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=panelChoices) bound to designComponentController.removeChoice: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this txtChoiceLabel txtChoiceValue update=panelChoices) bound to designComponentController.addChoice: ajax_process_search_expression:&#64;this txtChoiceLabel txtChoiceValue -->
    </form>
  `,
})
export class DataEntryItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly componentPresentationTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly componentDataTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    code: [''],
    description: [''],
    componentPresentationType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    componentDataType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    required: [false],
    placeholder: [''],
    onLabel: [''],
    offLabel: [''],
    label: [''],
    value: [''],
    editHtml: [''],
    viewHtml: [''],
  });


  protected designComponentController: { currentDataEntryItem: DesignComponentControllerCurrentDataEntryItemView | null; componentPresentationTypes: Record<string, string>[]; componentDataTypes: Record<string, string>[]; currentChoice: DesignComponentControllerCurrentChoiceView | null; currentItemChoices: DesignComponentControllerCurrentItemChoicesView[] } = { currentDataEntryItem: null, componentPresentationTypes: [], componentDataTypes: [], currentChoice: null, currentItemChoices: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly designComponentControllerApi: DesignComponentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-forms-data-entry-item-xhtml');
    this.designComponentControllerApi.getCurrentDataEntryItem().subscribe({
      next: (value) => { this.designComponentController.currentDataEntryItem = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('designComponentController.currentDataEntryItem', error); },
    });
    this.designComponentControllerApi.getComponentPresentationTypes().subscribe({
      next: (value) => { this.designComponentController.componentPresentationTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('designComponentController.componentPresentationTypes', error); },
    });
    this.designComponentControllerApi.getComponentDataTypes().subscribe({
      next: (value) => { this.designComponentController.componentDataTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('designComponentController.componentDataTypes', error); },
    });
    this.designComponentControllerApi.getCurrentChoice().subscribe({
      next: (value) => { this.designComponentController.currentChoice = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('designComponentController.currentChoice', error); },
    });
    this.designComponentControllerApi.getCurrentItemChoices().subscribe({
      next: (value) => { this.designComponentController.currentItemChoices = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('designComponentController.currentItemChoices', error); },
    });
    this.designComponentControllerApi.getComponentPresentationTypes().subscribe({
      next: (value) => { this.componentPresentationTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('designComponentController.componentPresentationTypes items', error); },
    });
    this.designComponentControllerApi.getComponentDataTypes().subscribe({
      next: (value) => { this.componentDataTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('designComponentController.componentDataTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('componentPresentationType', this.componentPresentationTypesOptions(), (item) => item.value);
    this.defaultFirstOption('componentDataType', this.componentDataTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected addChoice(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_search_expression:@this txtChoiceLabel txtChoiceValue: designComponentController.addChoice
    // business logic not yet extracted for addChoice — see eir::uir's module docs
    console.warn("addChoice: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveDataEntryComponentOfForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/forms/data_entry_item.xhtml)
    const body = { currentChoiceLabel: this.form.getRawValue().label, currentChoiceValue: this.form.getRawValue().value, currentDataEntryItemCode: this.form.getRawValue().code, currentDataEntryItemComponentDataType: this.form.getRawValue().componentDataType, currentDataEntryItemComponentPresentationType: this.form.getRawValue().componentPresentationType, currentDataEntryItemDescription: this.form.getRawValue().description, currentDataEntryItemEditHtml: this.form.getRawValue().editHtml, currentDataEntryItemName: this.form.getRawValue().name, currentDataEntryItemOffLabel: this.form.getRawValue().offLabel, currentDataEntryItemOnLabel: this.form.getRawValue().onLabel, currentDataEntryItemPlaceholder: this.form.getRawValue().placeholder, currentDataEntryItemRequired: this.form.getRawValue().required, currentDataEntryItemViewHtml: this.form.getRawValue().viewHtml } as unknown as DesignComponentControllerSaveDataEntryComponentOfFormRequest;
    this.designComponentControllerApi.saveDataEntryComponentOfForm(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveDataEntryComponentOfForm', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEditDataEntryForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/forms/data_entry_item.xhtml)
    this.designComponentControllerApi.navigateToEditDataEntryForm().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToEditDataEntryForm', error);
        this.submitting.set(false);
      },
    });
  }
}
