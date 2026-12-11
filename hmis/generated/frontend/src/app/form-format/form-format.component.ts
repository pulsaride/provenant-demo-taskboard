import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { FormFormatControllerApi } from '../api/form-format-controller.api';

@Component({
  selector: 'app-form-format',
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
      <select id="category" formControlName="category">
        <option [ngValue]="null">Select Format</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <button type="button" (click)="addAllToCat()" [disabled]="submitting()">Add All</button>
      <button type="button" (click)="addNewLabel()" [disabled]="submitting()">Label</button>
      <button type="button" (click)="addNewValue()" [disabled]="submitting()">Value</button>
      <button type="button" (click)="addNewCombo()" [disabled]="submitting()">Combo</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="current" formControlName="current">
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to current not reproduced: size -->
      <button type="button" (click)="removeItem()" [disabled]="submitting()">Remove</button>
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(widget): p:selectOneListbox bound to ixItemType not emitted: widget_not_proven -->
      <!-- TODO(widget): p:selectOneListbox bound to reportItemType not emitted: widget_not_proven -->
      <!-- TODO(widget): p:autoComplete bound to referringCategory not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(widget): p:selectOneListbox bound to cssTextAlign not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="riLeft" type="text" formControlName="riLeft" />
      <!-- TODO(widget-attributes): attributes bound to riLeft not reproduced: autocomplete, maxlength -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="riTop" type="text" formControlName="riTop" />
      <!-- TODO(widget-attributes): attributes bound to riTop not reproduced: autocomplete, maxlength -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="riFontSize" type="text" formControlName="riFontSize" />
      <!-- TODO(widget-attributes): attributes bound to riFontSize not reproduced: autocomplete, maxlength -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="riWidth" type="text" formControlName="riWidth" />
      <!-- TODO(widget-attributes): attributes bound to riWidth not reproduced: autocomplete, maxlength -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="riHeight" type="text" formControlName="riHeight" />
      <!-- TODO(widget-attributes): attributes bound to riHeight not reproduced: autocomplete, maxlength -->
      <!-- TODO(widget): p:selectOneListbox bound to ixItemValueType not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="cssPosition" formControlName="cssPosition">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to cssPosition not reproduced: size -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="cssVerticalAlign" formControlName="cssVerticalAlign">
        <option value="Baseline">Baseline</option>
        <option value="Sub">Sub</option>
        <option value="Super">Super</option>
        <option value="Top">Top</option>
        <option value="TextTop">TextTop</option>
        <option value="Middle">Middle</option>
        <option value="Bottom">Bottom</option>
        <option value="TextBottom">TextBottom</option>
        <option value="Inherit">Inherit</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to cssVerticalAlign not reproduced: size -->
      <!-- TODO(widget): p:selectOneListbox bound to cssOverflow not emitted: widget_not_proven -->
      <!-- TODO(widget): p:selectOneListbox bound to cssFontStyle not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssZorder" type="text" formControlName="cssZorder" />
      <!-- TODO(widget-attributes): attributes bound to cssZorder not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssClip" type="text" formControlName="cssClip" />
      <!-- TODO(widget-attributes): attributes bound to cssClip not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssFontFamily" type="text" formControlName="cssFontFamily" />
      <!-- TODO(widget-attributes): attributes bound to cssFontFamily not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssFontVariant" type="text" formControlName="cssFontVariant" />
      <!-- TODO(widget-attributes): attributes bound to cssFontVariant not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssFontWeight" type="text" formControlName="cssFontWeight" />
      <!-- TODO(widget-attributes): attributes bound to cssFontWeight not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssBorderRadius" type="text" formControlName="cssBorderRadius" />
      <!-- TODO(widget-attributes): attributes bound to cssBorderRadius not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssLineHeight" type="text" formControlName="cssLineHeight" />
      <!-- TODO(widget-attributes): attributes bound to cssLineHeight not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssMargin" type="text" formControlName="cssMargin" />
      <!-- TODO(widget-attributes): attributes bound to cssMargin not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssPadding" type="text" formControlName="cssPadding" />
      <!-- TODO(widget-attributes): attributes bound to cssPadding not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssBorder" type="text" formControlName="cssBorder" />
      <!-- TODO(widget-attributes): attributes bound to cssBorder not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssColor" type="text" formControlName="cssColor" />
      <!-- TODO(widget-attributes): attributes bound to cssColor not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssBackColor" type="text" formControlName="cssBackColor" />
      <!-- TODO(widget-attributes): attributes bound to cssBackColor not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="formatPrefix" type="text" formControlName="formatPrefix" />
      <!-- TODO(widget-attributes): attributes bound to formatPrefix not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="formatSuffix" type="text" formControlName="formatSuffix" />
      <!-- TODO(widget-attributes): attributes bound to formatSuffix not reproduced: autocomplete -->
      <!-- TODO(widget): ui:repeat bound to commonReportItemController.items not emitted: endpoint_not_available -->
      <!-- TODO(f:ajax event=change process=mnuCat update=&#64;all) bound to category: ajax_update_search_expression:&#64;all -->
      <!-- TODO(f:ajax event=change process=dtbItem update=:#&#123;p:resolveFirstComponentWithId(&#39;pDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pPreview&#39;,view).clientId&#125;) bound to current: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;pDetails&#39; -->
      <!-- TODO(f:ajax event=keyup process=lblIiName update=:#&#123;p:resolveFirstComponentWithId(&#39;pPreview&#39;,view).clientId&#125;) bound to name: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;pPreview&#39; -->
    </form>
  `,
})
export class FormFormatComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    riLeft: [0],
    riTop: [0],
    riFontSize: [0],
    riWidth: [0],
    riHeight: [0],
    cssPosition: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    cssVerticalAlign: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    cssZorder: [''],
    cssClip: [''],
    cssFontFamily: [''],
    cssFontVariant: [''],
    cssFontWeight: [''],
    cssBorderRadius: [''],
    cssLineHeight: [''],
    cssMargin: [''],
    cssPadding: [''],
    cssBorder: [''],
    cssColor: [''],
    cssBackColor: [''],
    formatPrefix: [''],
    formatSuffix: [''],
  });


  protected enumController: { reportItemTypes: Record<string, string>[] } = { reportItemTypes: [] };

  protected formFormatController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly formFormatControllerApi: FormFormatControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.formFormatControllerApi.getItems().subscribe({
      next: (value) => { this.formFormatController.items = value;  },
      error: (error: unknown) => { console.error('formFormatController.items', error); },
    });
    this.enumControllerApi.getReportItemTypes().subscribe({
      next: (value) => { this.enumController.reportItemTypes = value;  },
      error: (error: unknown) => { console.error('enumController.reportItemTypes', error); },
    });
    this.formFormatControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('formFormatController.items items', error); },
    });
  }

  protected addAllToCat(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReportItemController.addAllToCat
    // business logic not yet extracted for addAllToCat — see eir::uir's module docs
    console.warn("addAllToCat: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addNewLabel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReportItemController.addNewLabel
    // business logic not yet extracted for addNewLabel — see eir::uir's module docs
    console.warn("addNewLabel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addNewValue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReportItemController.addNewValue
    // business logic not yet extracted for addNewValue — see eir::uir's module docs
    console.warn("addNewValue: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addNewCombo(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReportItemController.addNewCombo
    // business logic not yet extracted for addNewCombo — see eir::uir's module docs
    console.warn("addNewCombo: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected removeItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReportItemController.removeItem
    // business logic not yet extracted for removeItem — see eir::uir's module docs
    console.warn("removeItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReportItemController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
