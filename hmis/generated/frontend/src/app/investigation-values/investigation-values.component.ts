import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InvestigationControllerApi } from '../api/investigation-controller.api';

@Component({
  selector: 'app-investigation-values',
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
      <button type="button" (click)="navigateToManageInvestigation()" [disabled]="submitting()">Back </button>
      <button type="button" (click)="previousInvestigation()" [disabled]="submitting()">Previous </button>
      <!-- TODO(widget): p:autoComplete bound to currentInvestigation not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
      <button type="button" (click)="nextInvestigation()" [disabled]="submitting()">Next </button>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <dialog id="dlg_ixitemDetails">
        <header>Edit Details</header>
        <div class="row ">
          <div class="col-11"></div>
          <div class="col-1">
            <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
            <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save </button>
          </div>
        </div>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="row mt-2">
          <div class="col-3"><label class="mt-2">Name</label></div>
          <div class="col-9">
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="name" type="text" formControlName="name" class="w-100" />
            <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
          </div>
        </div>
        <div class="row mt-2">
          <div class="col-3"><label class="mt-2">Type</label></div>
          <div class="col-5">
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="ixItemType" formControlName="ixItemType">
              <option [ngValue]="null">Please select</option>
              <option value="Label">Label</option>
              <option value="Value">Value</option>
              <option value="Calculation">Calculation</option>
              <option value="Flag">Flag</option>
              <option value="List">List</option>
              <option value="DynamicLabel">Dynamic Label</option>
              <option value="Investigation">Investigation</option>
              <option value="Template">Template</option>
            </select>
            <!-- TODO(widget-attributes): attributes bound to ixItemType not reproduced: class -->
          </div>
        </div>
        <div class="row mt-2">
          <div class="col-3"><label class="mt-2">Value Type</label></div>
          <div class="col-5">
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="ixItemValueType" formControlName="ixItemValueType">
              <option [ngValue]="null">Please select</option>
              @for (item of investigationItemValueTypesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to ixItemValueType not reproduced: class -->
          </div>
        </div>
        <div class="row mt-2">
          <div class="col-3"><label class="mt-2">Automated</label></div>
          <div class="col-8">
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="automated" type="checkbox" formControlName="automated" />
      <label for="automated">Automated</label>
          </div>
        </div>
        <div class="row mt-2">
          <div class="col-3"><label class="mt-2">Test Component</label></div>
          <div class="col-9">
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="sampleComponent" formControlName="sampleComponent">
              @for (item of currentReportComponantsOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to sampleComponent not reproduced: class -->
          </div>
        </div>
        <div class="row mt-2">
          <div class="col-3"><label class="mt-2">Machine</label></div>
          <div class="col-9">
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="machine" formControlName="machine">
              <option [ngValue]="null">Select</option>
              <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
            </select>
            <!-- TODO(widget-attributes): attributes bound to machine not reproduced: class -->
          </div>
        </div>
        <div class="row mt-2">
          <div class="col-3"><label class="mt-2">Test</label></div>
          <div class="col-9">
            <!-- TODO(widget): p:autoComplete bound to test not emitted: entity_converter_not_proven:force_selection_absent -->
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): output_label_text_not_carried -->
          </div>
        </div>
        <div class="row mt-2">
          <div class="col-3"><label class="mt-2">Sample</label></div>
          <div class="col-9">
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="sample" formControlName="sample">
              <option [ngValue]="null">Please select a sample</option>
              <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
            </select>
            <!-- TODO(widget-attributes): attributes bound to sample not reproduced: class -->
          </div>
        </div>
        <div class="row mt-2">
          <div class="col-3"><label class="mt-2">Container / Tube</label></div>
          <div class="col-9">
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="tube" formControlName="tube">
              <option [ngValue]="null">Please select a Tube</option>
              <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
            </select>
            <!-- TODO(widget-attributes): attributes bound to tube not reproduced: class -->
          </div>
        </div>
        <button type="button" (click)="hide_ixitemDetails()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" (click)="makeAllIxItemsToMachIxDetails()" [disabled]="submitting()">Make All to Match Investigation </button>
      <!-- TODO(widget): p:dataTable bound to investigationItemController.importantItems not emitted: table_attributes_unsupported (ajax, column:sortBy, selection, selectionMode) -->
      <!-- TODO(p:ajax event=itemSelect process=acPt update=tbl filters) bound to investigationItemController.currentInvestigation: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action oncomplete=PF(&#39;ixitemDetails&#39;).show() process=&#64;this tbl update=ixitemDetails) bound to offset:6260: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action oncomplete=PF(&#39;ixitemDetails&#39;).hide() process=&#64;this pDetails update=tbl) bound to investigationItemController.saveSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=rowSelect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;ixitemDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;filters&#39;,view).clientId&#125;) bound to investigationItemController.importantItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;ixitemDetails&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;filters&#39;,view).clientId&#125;) bound to investigationItemController.importantItems: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InvestigationValuesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly investigationItemValueTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Item>); not extracted yet
  protected readonly currentReportComponantsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    ixItemType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    ixItemValueType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    automated: [false],
    sampleComponent: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    machine: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sample: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    tube: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { investigationItemValueTypes: Record<string, string>[] } = { investigationItemValueTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly investigationControllerApi: InvestigationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getInvestigationItemValueTypes().subscribe({
      next: (value) => { this.enumController.investigationItemValueTypes = value;  },
      error: (error: unknown) => { console.error('enumController.investigationItemValueTypes', error); },
    });
    this.enumControllerApi.getInvestigationItemValueTypes().subscribe({
      next: (value) => { this.investigationItemValueTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.investigationItemValueTypes items', error); },
    });
  }

  protected navigateToManageInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/investigation_values.xhtml)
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

  protected previousInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: investigationItemController.previousInvestigation
    // business logic not yet extracted for previousInvestigation — see eir::uir's module docs
    console.warn("previousInvestigation: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected nextInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: investigationItemController.nextInvestigation
    // business logic not yet extracted for nextInvestigation — see eir::uir's module docs
    console.warn("nextInvestigation: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeAllIxItemsToMachIxDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: investigationItemController.makeAllIxItemsToMachIxDetails
    // business logic not yet extracted for makeAllIxItemsToMachIxDetails — see eir::uir's module docs
    console.warn("makeAllIxItemsToMachIxDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_ixitemDetails(): void {
    (document.getElementById('dlg_ixitemDetails') as HTMLDialogElement | null)?.show();
  }

  protected hide_ixitemDetails(): void {
    (document.getElementById('dlg_ixitemDetails') as HTMLDialogElement | null)?.close();
  }
}
