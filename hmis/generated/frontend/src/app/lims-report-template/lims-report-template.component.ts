import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CommonReportItemControllerApi } from '../api/common-report-item-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ReportFormatControllerApi } from '../api/report-format-controller.api';

@Component({
  selector: 'app-lims-report-template',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
        <option [ngValue]="null">Select</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="showBorders" type="checkbox" formControlName="showBorders" title="Show Borders" />
      <!-- TODO(widget-attributes): attributes bound to showBorders not reproduced: label -->
      <label>Show Borders</label>
      <button type="button" (click)="addNewLabel()" [disabled]="submitting()">Add New Label</button>
      <button type="button" (click)="addNewValue()" [disabled]="submitting()">Add New Value</button>
      <button type="button" (click)="duplicate()" [disabled]="submitting()">Duplicate Report</button>
      <button type="button" (click)="addAllToCat()" [disabled]="submitting()">Add All</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="current" formControlName="current">
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to current not reproduced: size -->
      <button type="button" (click)="duplicateItem()" [disabled]="submitting()">Duplicate</button>
      <button type="button" (click)="removeItem()" [disabled]="submitting()">Remove</button>
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportItemType" formControlName="reportItemType">
        <option [ngValue]="null">No Content</option>
        @for (item of reportItemTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportItemType not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="ixItemType" formControlName="ixItemType">
        <option value="Label">Label</option>
        <option value="Value">Value</option>
        <option value="Css">HTML Componant</option>
        <option value="Barcode">Horizontal Barcode</option>
        <option value="BarcodeVertical">Vertical Barcode</option>
        <option value="QrCode">QR Code</option>
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="ixItemValueType" formControlName="ixItemValueType">
        @for (item of investigationItemValueTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <label>Contents</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="description" formControlName="description"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="riLeft" type="text" formControlName="riLeft" />
      <!-- TODO(widget-attributes): attributes bound to riLeft not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="riTop" type="text" formControlName="riTop" />
      <!-- TODO(widget-attributes): attributes bound to riTop not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="riWidth" type="text" formControlName="riWidth" />
      <!-- TODO(widget-attributes): attributes bound to riWidth not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="riHeight" type="text" formControlName="riHeight" />
      <!-- TODO(widget-attributes): attributes bound to riHeight not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="htPix" type="text" formControlName="htPix" />
      <!-- TODO(widget-attributes): attributes bound to htPix not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="wtPix" type="text" formControlName="wtPix" />
      <!-- TODO(widget-attributes): attributes bound to wtPix not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="pageNo" formControlName="pageNo">
        <option [ngValue]="0">All pages</option>
        <option [ngValue]="1">Page 1 only</option>
        <option [ngValue]="2">Page 2 only</option>
        <option [ngValue]="3">Page 3 only</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to pageNo not reproduced: title -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="bulkPageNo" formControlName="bulkPageNo">
        <option [ngValue]="0">All pages</option>
        <option [ngValue]="1">Page 1 only</option>
        <option [ngValue]="2">Page 2 only</option>
        <option [ngValue]="3">Page 3 only</option>
      </select>
      <button type="button" (click)="applyPageToAllItems()" [disabled]="submitting()">Apply to all</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="cssTextAlign" formControlName="cssTextAlign">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="cssVerticalAlign" formControlName="cssVerticalAlign">
        @for (item of cssVerticalAlignOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssFontFamily" type="text" formControlName="cssFontFamily" />
      <!-- TODO(widget-attributes): attributes bound to cssFontFamily not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="riFontSize" type="text" formControlName="riFontSize" />
      <!-- TODO(widget-attributes): attributes bound to riFontSize not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="cssFontStyle" formControlName="cssFontStyle">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="cssFontWeight" formControlName="cssFontWeight">
        <option value="normal">Normal</option>
        <option value="bold">bold</option>
        <option value="bolder">bolder</option>
        <option value="initial">initial</option>
        <option value="lighter">lighter</option>
        <option value="100">100</option>
        <option value="200">200</option>
        <option value="300">300</option>
        <option value="400">400</option>
        <option value="500">500</option>
        <option value="600">600</option>
        <option value="700">700</option>
        <option value="800">800</option>
        <option value="900">900</option>
      </select>
      <!-- TODO(widget): f:setPropertyActionListener bound to category not emitted: widget_not_proven -->
      <!-- TODO(widget): f:setPropertyActionListener bound to category not emitted: widget_not_proven -->
      <!-- TODO(widget): p:dataTable bound to investigationController.investigationWithSelectedFormat not emitted: endpoint_not_available -->
      <button type="button" routerLink="/lims-investigation">lims-investigation</button>
      <!-- TODO(f:ajax event=change process=mnuCat update=&#64;all) bound to category: ajax_update_search_expression:&#64;all -->
      <!-- TODO(p:ajax event= process=&#64;this update=&#64;form) bound to showBorders: ajax_update_search_expression:&#64;form -->
      <!-- TODO(f:ajax event=change process=dtbItem update=:#&#123;p:resolveFirstComponentWithId(&#39;pDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pPreview&#39;,view).clientId&#125;) bound to current: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;pDetails&#39; -->
      <!-- TODO(f:ajax event=keyup process=lblIiName update=:#&#123;p:resolveFirstComponentWithId(&#39;pPreview&#39;,view).clientId&#125;) bound to name: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;pPreview&#39; -->
    </form>
  `,
})
export class LimsReportTemplateComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly reportItemTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly investigationItemValueTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly cssVerticalAlignOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    showBorders: [false],
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    reportItemType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    ixItemType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    ixItemValueType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    description: [''],
    riLeft: [0],
    riTop: [0],
    riWidth: [0],
    riHeight: [0],
    htPix: [0],
    wtPix: [0],
    pageNo: [0],
    bulkPageNo: [0],
    cssTextAlign: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    cssVerticalAlign: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    cssFontFamily: [''],
    riFontSize: [0],
    cssFontStyle: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    cssFontWeight: [''],
  });


  protected commonReportItemController: { showBorders: boolean | null; bulkPageNo: number | null } = { showBorders: null, bulkPageNo: null };

  protected enumController: { reportItemTypes: Record<string, string>[]; investigationItemValueTypes: Record<string, string>[]; cssVerticalAlign: Record<string, string>[] } = { reportItemTypes: [], investigationItemValueTypes: [], cssVerticalAlign: [] };

  protected reportFormatController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly commonReportItemControllerApi: CommonReportItemControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly reportFormatControllerApi: ReportFormatControllerApi,
  ) {}
  // TODO(nav): outcome "report_format_category" unresolved: target_view_not_captured (source: src/main/webapp/admin/lims/report_template.xhtml@19513)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportFormatControllerApi.getItems().subscribe({
      next: (value) => { this.reportFormatController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportFormatController.items', error); },
    });
    this.commonReportItemControllerApi.getShowBorders().subscribe({
      next: (value) => { this.commonReportItemController.showBorders = value; /* TODO(read): scalar_control_not_proven: commonReportItemController.showBorders */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('commonReportItemController.showBorders', error); },
    });
    this.enumControllerApi.getReportItemTypes().subscribe({
      next: (value) => { this.enumController.reportItemTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.reportItemTypes', error); },
    });
    this.enumControllerApi.getInvestigationItemValueTypes().subscribe({
      next: (value) => { this.enumController.investigationItemValueTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.investigationItemValueTypes', error); },
    });
    this.commonReportItemControllerApi.getBulkPageNo().subscribe({
      next: (value) => { this.commonReportItemController.bulkPageNo = value; /* TODO(read): scalar_control_not_proven: commonReportItemController.bulkPageNo */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('commonReportItemController.bulkPageNo', error); },
    });
    this.enumControllerApi.getCssVerticalAlign().subscribe({
      next: (value) => { this.enumController.cssVerticalAlign = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.cssVerticalAlign', error); },
    });
    this.enumControllerApi.getReportItemTypes().subscribe({
      next: (value) => { this.reportItemTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.reportItemTypes items', error); },
    });
    this.enumControllerApi.getInvestigationItemValueTypes().subscribe({
      next: (value) => { this.investigationItemValueTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.investigationItemValueTypes items', error); },
    });
    this.enumControllerApi.getCssVerticalAlign().subscribe({
      next: (value) => { this.cssVerticalAlignOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.cssVerticalAlign items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('ixItemValueType', this.investigationItemValueTypesOptions(), (item) => item.value);
    this.defaultFirstOption('cssVerticalAlign', this.cssVerticalAlignOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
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

  protected duplicate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: commonReportItemController.duplicate
    // business logic not yet extracted for duplicate — see eir::uir's module docs
    console.warn("duplicate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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

  protected duplicateItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: commonReportItemController.duplicateItem
    // business logic not yet extracted for duplicateItem — see eir::uir's module docs
    console.warn("duplicateItem: business logic not yet extracted — see eir::uir's module docs");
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

  protected applyPageToAllItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: commonReportItemController.applyPageToAllItems
    // business logic not yet extracted for applyPageToAllItems — see eir::uir's module docs
    console.warn("applyPageToAllItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
