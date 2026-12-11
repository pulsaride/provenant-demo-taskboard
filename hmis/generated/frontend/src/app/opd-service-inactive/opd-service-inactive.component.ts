import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ServiceControllerApi } from '../api/service-controller.api';

@Component({
  selector: 'app-opd-service-inactive',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="selectText" type="text" formControlName="selectText" />
      <!-- TODO(widget-attributes): attributes bound to selectText not reproduced: autocomplete -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <button type="button" class="buttons" (click)="prepareAdd()" [disabled]="submitting()">Add </button>
      <button type="button" (click)="delete()" [disabled]="submitting()">Delete </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="selectRetiredText" type="text" formControlName="selectRetiredText" />
      <!-- TODO(widget-attributes): attributes bound to selectRetiredText not reproduced: autocomplete -->
      <!-- TODO(widget): p:selectOneListbox bound to currentInactiveService not emitted: widget_not_proven -->
      <button type="button" (click)="activateService()" [disabled]="submitting()">Activate </button>
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(widget): output bound to serviceController.current.id not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="printName" type="text" formControlName="printName" />
      <!-- TODO(widget-attributes): attributes bound to printName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fullName" type="text" formControlName="fullName" />
      <!-- TODO(widget-attributes): attributes bound to fullName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="vatPercentage" type="text" formControlName="vatPercentage" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to vatPercentage not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="vatable" type="checkbox" formControlName="vatable" />
      <!-- TODO(widget): p:autoComplete bound to category not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billedAs" type="checkbox" formControlName="billedAs" />
      <label for="billedAs">Billed as a separate investigation</label>
      <!-- TODO(widget): p:autoComplete bound to billedAs not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="reportedAs" type="checkbox" formControlName="reportedAs" />
      <label for="reportedAs">Reported as a separate investigation</label>
      <!-- TODO(widget): p:autoComplete bound to reportedAs not emitted: entity_converter_not_proven:source_shape -->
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
        @for (item of inwardChargeTypesForSettingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to inwardChargeType not reproduced: class -->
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
      <input id="discountAllowed" type="checkbox" formControlName="discountAllowed" />
      <label for="discountAllowed">Discount Allowed</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="patientNotRequired" type="checkbox" formControlName="patientNotRequired" />
      <label for="patientNotRequired">Patient Not Required</label>
      <!-- TODO(widget): output bound to serviceController.current.creater.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to serviceController.current.id not emitted: endpoint_not_available -->
      <!-- TODO(f:ajax event=keyup process=txtSearch update=lstSelect) bound to selectText: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=change process=lstSelect update=gpDetail btnDelete) bound to serviceController.current: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event= process= update=btnAdd  btnDelete btnSave   lstSelect gpDetail ) bound to serviceController.prepareAdd: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=keyup process=txtSearchAct update=lstSelectAct) bound to selectRetiredText: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=change process=lstSelectAct update=gpDetail) bound to serviceController.currentInactiveService: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=billedAsIx) bound to billedAs: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=change process=&#64;this update=reportedAsIx) bound to reportedAs: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=change process=cmbIns update=cmbDep) bound to institution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class OpdServiceInactiveComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly inwardChargeTypesForSettingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly sessionNumberTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    selectText: [''],
    selectRetiredText: [''],
    name: ['', [Validators.required]],
    printName: [''],
    fullName: [''],
    code: [''],
    vatPercentage: [0],
    vatable: [false],
    billedAs: [false],
    reportedAs: [false],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    inwardChargeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sessionNumberType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    inactive: [false],
    userChangable: [false],
    chargesVisibleForInward: [false],
    marginNotAllowed: [false],
    requestForQuentity: [false],
    discountAllowed: [null as boolean | null],
    patientNotRequired: [false],
  });


  protected enumController: { inwardChargeTypesForSetting: Record<string, string>[] } = { inwardChargeTypesForSetting: [] };

  protected serviceController: { selectText: string | null; selectRetiredText: string | null; billedAs: boolean | null; reportedAs: boolean | null; institutionDepatrments: Record<string, string>[]; sessionNumberType: Record<string, string>[] } = { selectText: null, selectRetiredText: null, billedAs: null, reportedAs: null, institutionDepatrments: [], sessionNumberType: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly serviceControllerApi: ServiceControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.serviceControllerApi.getSelectText().subscribe({
      next: (value) => { this.serviceController.selectText = value; if (value != null) { this.form.patchValue({ selectText: value }); } },
      error: (error: unknown) => { console.error('serviceController.selectText', error); },
    });
    this.serviceControllerApi.getSelectRetiredText().subscribe({
      next: (value) => { this.serviceController.selectRetiredText = value; if (value != null) { this.form.patchValue({ selectRetiredText: value }); } },
      error: (error: unknown) => { console.error('serviceController.selectRetiredText', error); },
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
      next: (value) => { this.serviceController.institutionDepatrments = value;  },
      error: (error: unknown) => { console.error('serviceController.institutionDepatrments', error); },
    });
    this.enumControllerApi.getInwardChargeTypesForSetting().subscribe({
      next: (value) => { this.enumController.inwardChargeTypesForSetting = value;  },
      error: (error: unknown) => { console.error('enumController.inwardChargeTypesForSetting', error); },
    });
    this.serviceControllerApi.getSessionNumberType().subscribe({
      next: (value) => { this.serviceController.sessionNumberType = value;  },
      error: (error: unknown) => { console.error('serviceController.sessionNumberType', error); },
    });
    this.serviceControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('serviceController.institutionDepatrments items', error); },
    });
    this.enumControllerApi.getInwardChargeTypesForSetting().subscribe({
      next: (value) => { this.inwardChargeTypesForSettingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.inwardChargeTypesForSetting items', error); },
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

  protected delete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: serviceController.delete
    // business logic not yet extracted for delete — see eir::uir's module docs
    console.warn("delete: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected activateService(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: serviceController.activateService
    // business logic not yet extracted for activateService — see eir::uir's module docs
    console.warn("activateService: business logic not yet extracted — see eir::uir's module docs");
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
}
