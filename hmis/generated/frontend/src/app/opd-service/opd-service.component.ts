import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { CategoryControllerApi } from '../api/category-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ServiceControllerApi } from '../api/service-controller.api';

@Component({
  selector: 'app-opd-service',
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
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add </button>
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="printName" type="text" formControlName="printName" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to printName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fullName" type="text" formControlName="fullName" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to fullName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="category" type="text" autocomplete="off" [value]="label_category()" (input)="suggest_category($any($event.target).value)" (blur)="blur_category()" />
      <ul role="listbox" [hidden]="suggestions_category().length === 0">@for (suggestion of suggestions_category(); track suggestion['value']) {<li role="option" (mousedown)="pick_category(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: autocomplete_columns_not_carried, class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Please select a Institution</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Please select a Department</option>
        @for (item of institutionDepatrmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="inwardChargeType" formControlName="inwardChargeType">
        <option [ngValue]="null">Please select Charge</option>
        @for (item of inwardChargeTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to inwardChargeType not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="form-control mx-2" />
      <button type="button" (click)="generateCode()" [disabled]="submitting()">generateCode</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sessionNumberType" formControlName="sessionNumberType">
        <option [ngValue]="null">Please select Session Numbering</option>
        @for (item of sessionNumberTypeOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to sessionNumberType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inactive" type="checkbox" formControlName="inactive" />
      <label for="inactive">Service Inactive</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="userChangable" type="checkbox" formControlName="userChangable" />
      <label for="userChangable">Can change Rate</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chargesVisibleForInward" type="checkbox" formControlName="chargesVisibleForInward" />
      <label for="chargesVisibleForInward">Charges Visible for inward billing</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="marginNotAllowed" type="checkbox" formControlName="marginNotAllowed" />
      <label for="marginNotAllowed">Margin Not Allowed</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="requestForQuentity" type="checkbox" formControlName="requestForQuentity" />
      <label for="requestForQuentity">Request for Quentity</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="printSessionNumber" type="checkbox" formControlName="printSessionNumber" />
      <label for="printSessionNumber">Print Session Number</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="discountAllowed" type="checkbox" formControlName="discountAllowed" />
      <label for="discountAllowed">Discount Allowed</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="patientNotRequired" type="checkbox" formControlName="patientNotRequired" />
      <label for="patientNotRequired">Patient Not Required</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="printFeesForBills" type="checkbox" formControlName="printFeesForBills" />
      <label for="printFeesForBills">Print Separate Fees</label>
      <!-- TODO(widget): output bound to serviceController.current.id not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to serviceController.current.creater.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to serviceController.current.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="vatPercentage" type="text" formControlName="vatPercentage" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to vatPercentage not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="vatable" type="checkbox" formControlName="vatable" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billedAs" type="checkbox" formControlName="billedAs" />
      <label for="billedAs">Billed as a separate investigation</label>
      <!-- TODO(widget): p:autoComplete bound to billedAs not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="reportedAs" type="checkbox" formControlName="reportedAs" />
      <label for="reportedAs">Reported as a separate investigation</label>
      <!-- TODO(widget): p:autoComplete bound to reportedAs not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(p:commandButton class=w-25 m-1 ui-button-success event=action process=btnAdd update=lstSelect gpDetail detailFocus) bound to serviceController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=w-25 m-1 ui-button-danger event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                                             return false; process=btnDelete update=lstSelect gpDetail selectFocus msg) bound to serviceController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail) bound to serviceController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=btnSave gpDetail update=lstSelect selectFocus msg gpDetail) bound to serviceController.saveSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event=change process=cmbIns update=cmbDep) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=&#64;this btnGenCode cmbIns cmbDep update=ServiceCode) bound to serviceController.generateCode: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class OpdServiceComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly inwardChargeTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly sessionNumberTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    printName: [''],
    fullName: [''],
    category: [''],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    inwardChargeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    code: [''],
    sessionNumberType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    inactive: [false],
    userChangable: [false],
    chargesVisibleForInward: [false],
    marginNotAllowed: [false],
    requestForQuentity: [false],
    printSessionNumber: [false],
    discountAllowed: [null as boolean | null],
    patientNotRequired: [false],
    printFeesForBills: [null as boolean | null],
    vatPercentage: [0],
    vatable: [false],
    billedAs: [false],
    reportedAs: [false],
  });


  protected enumController: { inwardChargeTypes: Record<string, string>[] } = { inwardChargeTypes: [] };

  protected serviceController: { institutionDepatrments: Record<string, string>[]; sessionNumberType: Record<string, string>[]; billedAs: boolean | null; reportedAs: boolean | null } = { institutionDepatrments: [], sessionNumberType: [], billedAs: null, reportedAs: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly categoryControllerApi: CategoryControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly serviceControllerApi: ServiceControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.serviceControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.serviceController.institutionDepatrments = value;  },
      error: (error: unknown) => { console.error('serviceController.institutionDepatrments', error); },
    });
    this.enumControllerApi.getInwardChargeTypes().subscribe({
      next: (value) => { this.enumController.inwardChargeTypes = value;  },
      error: (error: unknown) => { console.error('enumController.inwardChargeTypes', error); },
    });
    this.serviceControllerApi.getSessionNumberType().subscribe({
      next: (value) => { this.serviceController.sessionNumberType = value;  },
      error: (error: unknown) => { console.error('serviceController.sessionNumberType', error); },
    });
    this.serviceControllerApi.getBilledAs().subscribe({
      next: (value) => { this.serviceController.billedAs = value; /* TODO(read): scalar_control_not_proven: serviceController.billedAs */ },
      error: (error: unknown) => { console.error('serviceController.billedAs', error); },
    });
    this.serviceControllerApi.getReportedAs().subscribe({
      next: (value) => { this.serviceController.reportedAs = value; /* TODO(read): scalar_control_not_proven: serviceController.reportedAs */ },
      error: (error: unknown) => { console.error('serviceController.reportedAs', error); },
    });
    this.serviceControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('serviceController.institutionDepatrments items', error); },
    });
    this.enumControllerApi.getInwardChargeTypes().subscribe({
      next: (value) => { this.inwardChargeTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.inwardChargeTypes items', error); },
    });
    this.serviceControllerApi.getSessionNumberType().subscribe({
      next: (value) => { this.sessionNumberTypeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('serviceController.sessionNumberType items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: serviceController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: serviceController.saveSelected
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
    // TODO(call): accessor_not_proven: serviceController.generateCode
    // business logic not yet extracted for generateCode — see eir::uir's module docs
    console.warn("generateCode: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_category = signal<readonly Record<string, string>[]>([]);
  protected readonly label_category = signal<string>('');

  protected suggest_category(text: string): void {
    this.label_category.set(text);
    this.form.get('category')?.setValue('');
    if (text.length < 1) {
      this.suggestions_category.set([]);
      return;
    }
    this.categoryControllerApi.getCompleteServiceCategory({ query: text }).subscribe({
      next: (list) => this.suggestions_category.set(list ?? []),
      error: (error: unknown) => console.error('completeServiceCategory', error),
    });
  }

  protected pick_category(suggestion: Record<string, string>): void {
    this.label_category.set(suggestion['label']);
    this.form.get('category')?.setValue(suggestion['value']);
    this.suggestions_category.set([]);
  }

  protected blur_category(): void {
    this.suggestions_category.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('category')?.value === '') {
      this.label_category.set('');
    }
  }
}
