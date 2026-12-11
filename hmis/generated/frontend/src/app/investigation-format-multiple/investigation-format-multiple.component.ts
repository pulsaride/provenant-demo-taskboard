import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { InvestigationItemControllerApi } from '../api/investigation-item-controller.api';
import { CssVerticalAlign } from '../api/models';

@Component({
  selector: 'app-investigation-format-multiple',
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
      <button type="button" (click)="toEditInvestigationFormat()" [disabled]="submitting()">Edit Individual Items </button>
      <button type="button" (click)="navigateToManageInvestigation()" [disabled]="submitting()">Back </button>
      <!-- TODO(widget): p:autoComplete bound to currentInvestigation not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="listMasterItemsOnly" type="checkbox" formControlName="listMasterItemsOnly" />
      <label for="listMasterItemsOnly">Master Items Only</label>
      <!-- TODO(widget-attributes): attributes bound to listMasterItemsOnly not reproduced: class -->
      <!-- TODO(widget): p:dataTable bound to investigationItemController.items not emitted: table_attributes_unsupported (column:selectionBox, column:sortBy, selection, selectionMode) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="movePercent" type="text" formControlName="movePercent" />
      <button type="button" (click)="moveUpAllReportItems()" [disabled]="submitting()">moveUpAllReportItems</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="moveLeftAllReportItems()" [disabled]="submitting()">moveLeftAllReportItems</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="moveRightAllReportItems()" [disabled]="submitting()">moveRightAllReportItems</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="moveDownAllReportItems()" [disabled]="submitting()">moveDownAllReportItems</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fixWidth" type="text" formControlName="fixWidth" class="w-100" />
      <button type="button" (click)="fixWidthAllReportItems()" [disabled]="submitting()">Fix</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fixHeight" type="text" formControlName="fixHeight" class="w-100" />
      <button type="button" (click)="fixHeightAllReportItems()" [disabled]="submitting()">Fix</button>
      <button type="button" (click)="updateAllFontValues()" [disabled]="submitting()">Update</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="cssVerticalAlign" formControlName="cssVerticalAlign">
        <option [ngValue]="null">Select</option>
        @for (item of cssVerticalAlignOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to cssVerticalAlign not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="customCss" formControlName="customCss" class="w-100"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssBorder" type="text" formControlName="cssBorder" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to cssBorder not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fontSize" type="text" formControlName="fontSize" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to fontSize not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fontFamily" type="text" formControlName="fontFamily" class="w-100" />
      <!-- TODO(widget): ui:repeat bound to investigationItemController.items not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to investigationItemController.items not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event=itemSelect process=acPt update=:#&#123;p:resolveFirstComponentWithId(&#39;pPreview&#39;,view).clientId&#125;) bound to investigationItemController.currentInvestigation: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=acPt tbl count) bound to listMasterItemsOnly: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=focus listener=#&#123;investigationItemController.makeThisCurrent(myIi)&#125; process=&#64;this) bound to htmltext: ajax_event_unsupported:focus -->
      <!-- TODO(f:ajax event=blur listener=#&#123;investigationItemController.saveIiOnAjax(myIi)&#125; process=&#64;this) bound to htmltext: ajax_listener_unresolved -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;investigationItemController.ajaxIiKeydownListner(myIi)&#125; process=&#64;this keyCode update=gpIi :#&#123;p:resolveFirstComponentWithId(&#39;pDetails&#39;,view).clientId&#125; moveFocus ) bound to offset:21190: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InvestigationFormatMultipleComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly cssVerticalAlignOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    listMasterItemsOnly: [null as boolean | null],
    movePercent: [0],
    fixWidth: [0],
    fixHeight: [0],
    cssVerticalAlign: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    customCss: [''],
    cssBorder: [''],
    fontSize: [0],
    fontFamily: [''],
  });


  protected enumController: { cssVerticalAlign: Record<string, string>[] } = { cssVerticalAlign: [] };

  protected investigationController: { listMasterItemsOnly: boolean | null } = { listMasterItemsOnly: null };

  protected investigationItemController: { movePercent: number | null; fixWidth: number | null; fixHeight: number | null; cssVerticalAlign: CssVerticalAlign | null; customCss: string | null; cssBorder: string | null; fontSize: number | null; fontFamily: string | null; keyCode: number | null } = { movePercent: null, fixWidth: null, fixHeight: null, cssVerticalAlign: null, customCss: null, cssBorder: null, fontSize: null, fontFamily: null, keyCode: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly investigationControllerApi: InvestigationControllerApi,
    private readonly investigationItemControllerApi: InvestigationItemControllerApi,
  ) {}
  // TODO(nav): outcome "/lab/administration" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/admin/lims/investigation_format_multiple.xhtml@1338)
  // TODO(nav): outcome "/lab/investigation" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/admin/lims/investigation_format_multiple.xhtml@1624)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.investigationControllerApi.getListMasterItemsOnly().subscribe({
      next: (value) => { this.investigationController.listMasterItemsOnly = value; /* TODO(read): scalar_control_not_proven: investigationController.listMasterItemsOnly */ },
      error: (error: unknown) => { console.error('investigationController.listMasterItemsOnly', error); },
    });
    this.investigationItemControllerApi.getMovePercent().subscribe({
      next: (value) => { this.investigationItemController.movePercent = value; /* TODO(read): scalar_control_not_proven: investigationItemController.movePercent */ },
      error: (error: unknown) => { console.error('investigationItemController.movePercent', error); },
    });
    this.investigationItemControllerApi.getFixWidth().subscribe({
      next: (value) => { this.investigationItemController.fixWidth = value; /* TODO(read): scalar_control_not_proven: investigationItemController.fixWidth */ },
      error: (error: unknown) => { console.error('investigationItemController.fixWidth', error); },
    });
    this.investigationItemControllerApi.getFixHeight().subscribe({
      next: (value) => { this.investigationItemController.fixHeight = value; /* TODO(read): scalar_control_not_proven: investigationItemController.fixHeight */ },
      error: (error: unknown) => { console.error('investigationItemController.fixHeight', error); },
    });
    this.investigationItemControllerApi.getCssVerticalAlign().subscribe({
      next: (value) => { this.investigationItemController.cssVerticalAlign = value;  },
      error: (error: unknown) => { console.error('investigationItemController.cssVerticalAlign', error); },
    });
    this.enumControllerApi.getCssVerticalAlign().subscribe({
      next: (value) => { this.enumController.cssVerticalAlign = value;  },
      error: (error: unknown) => { console.error('enumController.cssVerticalAlign', error); },
    });
    this.investigationItemControllerApi.getCustomCss().subscribe({
      next: (value) => { this.investigationItemController.customCss = value; if (value != null) { this.form.patchValue({ customCss: value }); } },
      error: (error: unknown) => { console.error('investigationItemController.customCss', error); },
    });
    this.investigationItemControllerApi.getCssBorder().subscribe({
      next: (value) => { this.investigationItemController.cssBorder = value; if (value != null) { this.form.patchValue({ cssBorder: value }); } },
      error: (error: unknown) => { console.error('investigationItemController.cssBorder', error); },
    });
    this.investigationItemControllerApi.getFontSize().subscribe({
      next: (value) => { this.investigationItemController.fontSize = value; /* TODO(read): scalar_control_not_proven: investigationItemController.fontSize */ },
      error: (error: unknown) => { console.error('investigationItemController.fontSize', error); },
    });
    this.investigationItemControllerApi.getFontFamily().subscribe({
      next: (value) => { this.investigationItemController.fontFamily = value; if (value != null) { this.form.patchValue({ fontFamily: value }); } },
      error: (error: unknown) => { console.error('investigationItemController.fontFamily', error); },
    });
    this.investigationItemControllerApi.getKeyCode().subscribe({
      next: (value) => { this.investigationItemController.keyCode = value; /* TODO(read): scalar_control_not_proven: investigationItemController.keyCode */ },
      error: (error: unknown) => { console.error('investigationItemController.keyCode', error); },
    });
    this.enumControllerApi.getCssVerticalAlign().subscribe({
      next: (value) => { this.cssVerticalAlignOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.cssVerticalAlign items', error); },
    });
  }

  protected toEditInvestigationFormat(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.toEditInvestigationFormat
    // business logic not yet extracted for toEditInvestigationFormat — see eir::uir's module docs
    console.warn("toEditInvestigationFormat: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/investigation_format_multiple.xhtml)
    this.submitting.set(false);
  }

  protected navigateToManageInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/investigation_format_multiple.xhtml)
    this.investigationControllerApi.navigateToManageInvestigation().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageInvestigation', error);
        this.submitting.set(false);
      },
    });
  }

  protected moveUpAllReportItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.moveUpAllReportItems
    // business logic not yet extracted for moveUpAllReportItems — see eir::uir's module docs
    console.warn("moveUpAllReportItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected moveLeftAllReportItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.moveLeftAllReportItems
    // business logic not yet extracted for moveLeftAllReportItems — see eir::uir's module docs
    console.warn("moveLeftAllReportItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected moveRightAllReportItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.moveRightAllReportItems
    // business logic not yet extracted for moveRightAllReportItems — see eir::uir's module docs
    console.warn("moveRightAllReportItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected moveDownAllReportItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.moveDownAllReportItems
    // business logic not yet extracted for moveDownAllReportItems — see eir::uir's module docs
    console.warn("moveDownAllReportItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fixWidthAllReportItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.fixWidthAllReportItems
    // business logic not yet extracted for fixWidthAllReportItems — see eir::uir's module docs
    console.warn("fixWidthAllReportItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fixHeightAllReportItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.fixHeightAllReportItems
    // business logic not yet extracted for fixHeightAllReportItems — see eir::uir's module docs
    console.warn("fixHeightAllReportItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updateAllFontValues(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.updateAllFontValues
    // business logic not yet extracted for updateAllFontValues — see eir::uir's module docs
    console.warn("updateAllFontValues: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
