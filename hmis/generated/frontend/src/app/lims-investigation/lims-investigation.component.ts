import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { ReportFormatControllerApi } from '../api/report-format-controller.api';

@Component({
  selector: 'app-lims-investigation',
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
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="printName" type="text" formControlName="printName" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to printName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fullName" type="text" formControlName="fullName" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to fullName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="shortName" type="text" formControlName="shortName" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to shortName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <button type="button" (click)="generateCode()" [disabled]="submitting()">generateCode</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="form-control"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="category" formControlName="category">
        <option [ngValue]="null">Please select a category</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): output bound to investigationController.current.investigationCategory.name not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sample" formControlName="sample">
        <option [ngValue]="null">Please select a Sample</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to sample not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="investigationTube" formControlName="investigationTube">
        <option [ngValue]="null">Please select a Tube</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to investigationTube not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="machine" formControlName="machine">
        <option [ngValue]="null">Please select a Machine</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to machine not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="priority" formControlName="priority">
        <option [ngValue]="null">Not Set</option>
        @for (item of prioritiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to priority not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportType" formControlName="reportType">
        <option [ngValue]="null">Select</option>
        @for (item of investigationReportTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="reportFormat" formControlName="reportFormat">
        <option [ngValue]="null">Please select a Report Format</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to reportFormat not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sessionNumberType" formControlName="sessionNumberType">
        <option [ngValue]="null">Please select a Session Number Generation Strategy</option>
        @for (item of sessionNumberTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to sessionNumberType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="inwardChargeType" formControlName="inwardChargeType">
        <option [ngValue]="null">Please select Charge</option>
        @for (item of inwardChargeTypesForSettingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to inwardChargeType not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allowedForBillingPriority" type="checkbox" formControlName="allowedForBillingPriority" />
      <label for="allowedForBillingPriority">Allowed</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="isMasterItem" type="checkbox" formControlName="isMasterItem" />
      @if (form.get('isMasterItem')?.value) {<label for="isMasterItem">THIS IS A MASTER ITEM.</label>} @else {<label for="isMasterItem">This is NOT a master item.</label>}
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="hasReportFormat" type="checkbox" formControlName="hasReportFormat" />
      <label for="hasReportFormat">Report Format</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="multipleReportsAllowed" type="checkbox" formControlName="multipleReportsAllowed" />
      <label for="multipleReportsAllowed">Reports Allowed</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="alternativeReportAllowed" type="checkbox" formControlName="alternativeReportAllowed" />
      <label for="alternativeReportAllowed">Reports Allowed</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="canUploadPatinrtReport" type="checkbox" formControlName="canUploadPatinrtReport" />
      <label for="canUploadPatinrtReport">Upload Allowed</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bypassSampleWorkflow" type="checkbox" formControlName="bypassSampleWorkflow" />
      <label for="bypassSampleWorkflow">Bypass</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="calculatedRequerd" type="checkbox" formControlName="calculatedRequerd" />
      <label for="calculatedRequerd">Calculated Requerd</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="masterItemReference" type="text" autocomplete="off" [value]="label_masterItemReference()" (input)="suggest_masterItemReference($any($event.target).value)" (blur)="blur_masterItemReference()" />
      <ul role="listbox" [hidden]="suggestions_masterItemReference().length === 0">@for (suggestion of suggestions_masterItemReference(); track suggestion['value']) {<li role="option" (mousedown)="pick_masterItemReference(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to masterItemReference not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billedAs" type="checkbox" formControlName="billedAs" />
      <label for="billedAs">Billed as a seperate investigation</label>
      <!-- TODO(widget): p:autoComplete bound to billedAs not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
      <button type="button" (click)="navigateToManageInvestigation()" [disabled]="submitting()"><!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to billedAs not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="reportedAs" type="checkbox" formControlName="reportedAs" />
      <label for="reportedAs">Reported as a seperate investigation</label>
      <!-- TODO(widget): p:autoComplete bound to reportedAs not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
      <button type="button" (click)="navigateToManageInvestigation()" [disabled]="submitting()"><!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to reportedAs not emitted: widget_not_proven -->
      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:force_selection_absent (maxResults, panelStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Please select a Institution</option>
        @for (item of itemsOptions2(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Please select a Department</option>
        @for (item of institutionDepatrmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="userChangable" type="checkbox" formControlName="userChangable" />
      <label for="userChangable">Can change rate during Billing</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chargesVisibleForInward" type="checkbox" formControlName="chargesVisibleForInward" />
      <label for="chargesVisibleForInward">Rates visible during Inward Billing</label>
      <!-- TODO(widget-attributes): attributes bound to chargesVisibleForInward not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="marginNotAllowed" type="checkbox" formControlName="marginNotAllowed" />
      <label for="marginNotAllowed">Margins Not Allowed</label>
      <!-- TODO(widget-attributes): attributes bound to marginNotAllowed not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="requestForQuentity" type="checkbox" formControlName="requestForQuentity" />
      <label for="requestForQuentity">Request for Quentity</label>
      <!-- TODO(widget-attributes): attributes bound to requestForQuentity not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allowToSendSMS" type="checkbox" formControlName="allowToSendSMS" />
      <label for="allowToSendSMS">Allow to Send SMS</label>
      <!-- TODO(widget-attributes): attributes bound to allowToSendSMS not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="discountAllowed" type="checkbox" formControlName="discountAllowed" />
      <label for="discountAllowed">Discount Allowed</label>
      <!-- TODO(widget-attributes): attributes bound to discountAllowed not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="vatable" type="checkbox" formControlName="vatable" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="vatPercentage" type="text" formControlName="vatPercentage" class="mt-2" />
      <!-- TODO(widget-attributes): attributes bound to vatPercentage not reproduced: autocomplete -->
      <span>{{ displayValues.id }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inactive" type="checkbox" formControlName="inactive" />
      <label for="inactive">Item Inactive</label>
      <!-- TODO(widget-attributes): attributes bound to inactive not reproduced: class -->
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.editedAt }}</span>
      <button type="button" (click)="navigateToEditFormatSingle()" [disabled]="submitting()">Manage Format - Single Item </button>
      <button type="button" (click)="navigateToEditFormatMultiple()" [disabled]="submitting()">Manage Format - All Items </button>
      <button type="button" (click)="navigateExportReoirtFormat()" [disabled]="submitting()">Export Format <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToManageCalculations()" [disabled]="submitting()">Manage Calculations </button>
      <button type="button" (click)="navigateToReplaceableInvestigations()" [disabled]="submitting()">Manage Replaceable Investigations </button>
      <button type="button" (click)="navigateToManageReportComponents()" [disabled]="submitting()">Manage Format Componants </button>
      <button type="button" (click)="navigateToManageFees()" [disabled]="submitting()">Manage Prices </button>
      <button type="button" (click)="navigateToManageValueSetsForAdmin()" [disabled]="submitting()">Manage Valuesets <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToManageFlagsForLab()" [disabled]="submitting()">Manage Flags <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="toLoadParentInvestigation()" [disabled]="submitting()">Load Parent Investigation </button>
      <button type="button" (click)="navigateToListInvestigation()" [disabled]="submitting()">List of Investigations </button>
      <button type="button" (click)="navigateToEditFormatSinglePastData()" [disabled]="submitting()">Manage Past Data </button>
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=&#64;this btnGenCode cmbIns cmbDep update=ServiceCode) bound to investigationController.generateCode: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change process=&#64;this update=billedAsIx) bound to billedAs: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action) bound to investigationController.navigateToManageInvestigation: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change process=&#64;this update=reportedAsIx) bound to reportedAs: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action) bound to investigationController.navigateToManageInvestigation: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event=change process=cmbIns update=cmbDep) bound to institution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class LimsInvestigationComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<InvestigationCategory>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly prioritiesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly investigationReportTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly sessionNumberTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly inwardChargeTypesForSettingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly itemsOptions2 = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { id: number; name: string; createdAt: string; editedAt: string } = { id: 0, name: '', createdAt: '', editedAt: '' };
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    printName: [''],
    fullName: [''],
    shortName: [''],
    code: [''],
    comments: [''],
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sample: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    investigationTube: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    machine: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    priority: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    reportType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    reportFormat: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sessionNumberType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    inwardChargeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    allowedForBillingPriority: [false],
    isMasterItem: [false],
    hasReportFormat: [false],
    multipleReportsAllowed: [false],
    alternativeReportAllowed: [false],
    canUploadPatinrtReport: [false],
    bypassSampleWorkflow: [false],
    calculatedRequerd: [false],
    masterItemReference: [''],
    billedAs: [false],
    reportedAs: [false],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    userChangable: [false],
    chargesVisibleForInward: [false],
    marginNotAllowed: [false],
    requestForQuentity: [false],
    allowToSendSMS: [false],
    discountAllowed: [null as boolean | null],
    vatable: [false],
    vatPercentage: [0],
    inactive: [false],
  });


  protected enumController: { investigationReportTypes: Record<string, string>[]; sessionNumberTypes: Record<string, string>[]; inwardChargeTypesForSetting: Record<string, string>[] } = { investigationReportTypes: [], sessionNumberTypes: [], inwardChargeTypesForSetting: [] };

  protected investigationController: { billedAs: boolean | null; reportedAs: boolean | null; institutionDepatrments: Record<string, string>[] } = { billedAs: null, reportedAs: null, institutionDepatrments: [] };

  protected reportFormatController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly investigationControllerApi: InvestigationControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly reportFormatControllerApi: ReportFormatControllerApi,
  ) {}
  // TODO(nav): outcome "/admin/lims/dynamic_labels?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/admin/lims/investigation.xhtml@48849)
  // TODO(nav): outcome "/lab/investigation_value_component?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/admin/lims/investigation.xhtml@49440)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getInvestigationReportTypes().subscribe({
      next: (value) => { this.enumController.investigationReportTypes = value;  },
      error: (error: unknown) => { console.error('enumController.investigationReportTypes', error); },
    });
    this.enumControllerApi.getSessionNumberTypes().subscribe({
      next: (value) => { this.enumController.sessionNumberTypes = value;  },
      error: (error: unknown) => { console.error('enumController.sessionNumberTypes', error); },
    });
    this.reportFormatControllerApi.getItems().subscribe({
      next: (value) => { this.reportFormatController.items = value;  },
      error: (error: unknown) => { console.error('reportFormatController.items', error); },
    });
    this.enumControllerApi.getInwardChargeTypesForSetting().subscribe({
      next: (value) => { this.enumController.inwardChargeTypesForSetting = value;  },
      error: (error: unknown) => { console.error('enumController.inwardChargeTypesForSetting', error); },
    });
    this.investigationControllerApi.getBilledAs().subscribe({
      next: (value) => { this.investigationController.billedAs = value; /* TODO(read): scalar_control_not_proven: investigationController.billedAs */ },
      error: (error: unknown) => { console.error('investigationController.billedAs', error); },
    });
    this.investigationControllerApi.getReportedAs().subscribe({
      next: (value) => { this.investigationController.reportedAs = value; /* TODO(read): scalar_control_not_proven: investigationController.reportedAs */ },
      error: (error: unknown) => { console.error('investigationController.reportedAs', error); },
    });
    this.investigationControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.investigationController.institutionDepatrments = value;  },
      error: (error: unknown) => { console.error('investigationController.institutionDepatrments', error); },
    });
    this.enumControllerApi.getPriorities$2().subscribe({
      next: (value) => { this.prioritiesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.priorities~2 items', error); },
    });
    this.enumControllerApi.getInvestigationReportTypes().subscribe({
      next: (value) => { this.investigationReportTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.investigationReportTypes items', error); },
    });
    this.enumControllerApi.getSessionNumberTypes().subscribe({
      next: (value) => { this.sessionNumberTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.sessionNumberTypes items', error); },
    });
    this.enumControllerApi.getInwardChargeTypesForSetting().subscribe({
      next: (value) => { this.inwardChargeTypesForSettingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.inwardChargeTypesForSetting items', error); },
    });
    this.investigationControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('investigationController.institutionDepatrments items', error); },
    });
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: investigationController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected generateCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: investigationController.generateCode
    // business logic not yet extracted for generateCode — see eir::uir's module docs
    console.warn("generateCode: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToManageInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/investigation.xhtml)
    this.investigationControllerApi.navigateToManageInvestigation().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToManageInvestigation', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEditFormatSingle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: investigationController.navigateToEditFormatSingle
    // business logic not yet extracted for navigateToEditFormatSingle — see eir::uir's module docs
    console.warn("navigateToEditFormatSingle: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/investigation.xhtml)
    this.submitting.set(false);
  }

  protected navigateToEditFormatMultiple(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: investigationController.navigateToEditFormatMultiple
    // business logic not yet extracted for navigateToEditFormatMultiple — see eir::uir's module docs
    console.warn("navigateToEditFormatMultiple: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/investigation.xhtml)
    this.submitting.set(false);
  }

  protected navigateExportReoirtFormat(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: investigationController.navigateExportReoirtFormat
    // business logic not yet extracted for navigateExportReoirtFormat — see eir::uir's module docs
    console.warn("navigateExportReoirtFormat: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/investigation.xhtml)
    this.submitting.set(false);
  }

  protected navigateToManageCalculations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: investigationController.navigateToManageCalculations
    // business logic not yet extracted for navigateToManageCalculations — see eir::uir's module docs
    console.warn("navigateToManageCalculations: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/investigation.xhtml)
    this.submitting.set(false);
  }

  protected navigateToReplaceableInvestigations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: investigationController.navigateToReplaceableInvestigations
    // business logic not yet extracted for navigateToReplaceableInvestigations — see eir::uir's module docs
    console.warn("navigateToReplaceableInvestigations: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/investigation.xhtml)
    this.submitting.set(false);
  }

  protected navigateToManageReportComponents(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: investigationController.navigateToManageReportComponents
    // business logic not yet extracted for navigateToManageReportComponents — see eir::uir's module docs
    console.warn("navigateToManageReportComponents: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/investigation.xhtml)
    this.submitting.set(false);
  }

  protected navigateToManageFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: investigationController.navigateToManageFees
    // business logic not yet extracted for navigateToManageFees — see eir::uir's module docs
    console.warn("navigateToManageFees: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/investigation.xhtml)
    this.submitting.set(false);
  }

  protected navigateToManageValueSetsForAdmin(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: investigationController.navigateToManageValueSetsForAdmin
    // business logic not yet extracted for navigateToManageValueSetsForAdmin — see eir::uir's module docs
    console.warn("navigateToManageValueSetsForAdmin: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/investigation.xhtml)
    this.submitting.set(false);
  }

  protected navigateToManageFlagsForLab(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: investigationController.navigateToManageFlagsForLab
    // business logic not yet extracted for navigateToManageFlagsForLab — see eir::uir's module docs
    console.warn("navigateToManageFlagsForLab: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/investigation.xhtml)
    this.submitting.set(false);
  }

  protected toLoadParentInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: investigationController.toLoadParentInvestigation
    // business logic not yet extracted for toLoadParentInvestigation — see eir::uir's module docs
    console.warn("toLoadParentInvestigation: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/investigation.xhtml)
    this.submitting.set(false);
  }

  protected navigateToListInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.navigateToListInvestigation().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/lims-investigation-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToListInvestigation', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEditFormatSinglePastData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: investigationController.navigateToEditFormatSinglePastData
    // business logic not yet extracted for navigateToEditFormatSinglePastData — see eir::uir's module docs
    console.warn("navigateToEditFormatSinglePastData: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/investigation.xhtml)
    this.submitting.set(false);
  }

  protected readonly suggestions_masterItemReference = signal<readonly Record<string, string>[]>([]);
  protected readonly label_masterItemReference = signal<string>('');

  protected suggest_masterItemReference(text: string): void {
    this.label_masterItemReference.set(text);
    this.form.get('masterItemReference')?.setValue('');
    if (text.length < 1) {
      this.suggestions_masterItemReference.set([]);
      return;
    }
    this.itemControllerApi.getCompleteMasterItems({ query: text }).subscribe({
      next: (list) => this.suggestions_masterItemReference.set(list ?? []),
      error: (error: unknown) => console.error('completeMasterItems', error),
    });
  }

  protected pick_masterItemReference(suggestion: Record<string, string>): void {
    this.label_masterItemReference.set(suggestion['label']);
    this.form.get('masterItemReference')?.setValue(suggestion['value']);
    this.suggestions_masterItemReference.set([]);
  }

  protected blur_masterItemReference(): void {
    this.suggestions_masterItemReference.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('masterItemReference')?.value === '') {
      this.label_masterItemReference.set('');
    }
  }
}
