import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';
import { TheatreServiceControllerApi } from '../api/theatre-service-controller.api';

@Component({
  selector: 'app-theatre-service',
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
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add </button>
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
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
      <input id="code" type="text" formControlName="code" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <button type="button" (click)="generateCode()" [disabled]="submitting()">generateCode</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Please select a Department</option>
        @for (item of institutionDepatrmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="inwardChargeType" formControlName="inwardChargeType">
        <option [ngValue]="null">Please select Charge</option>
        @for (item of inwardChargeTypesForSettingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sessionNumberType" formControlName="sessionNumberType">
        <option [ngValue]="null">Please select Session Numbering</option>
        @for (item of sessionNumberTypeOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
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
      <!-- TODO(p:commandButton class=w-25 ui-button-success event=action process=btnAdd update=gpDetail msg) bound to theatreServiceController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=mx-2 w-25 ui-button-danger event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                             return false; process=btnDelete update=gpDetail lstSelect) bound to theatreServiceController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change process=lstSelect update=gpDetail) bound to theatreServiceController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=w-25 ui-button-warning event=action process=btnSave gpDetail update=msg lstSelect) bound to theatreServiceController.saveSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=&#64;this btnGenCode cmbIns cmbDep update=ServiceCode) bound to theatreServiceController.generateCode: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change process=&#64;this update=billedAsIx) bound to billedAs: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=change process=&#64;this update=reportedAsIx) bound to reportedAs: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=change process=cmbIns update=cmbDep) bound to institution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class TheatreServiceComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly inwardChargeTypesForSettingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly sessionNumberTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    printName: [''],
    fullName: [''],
    code: [''],
    billedAs: [false],
    reportedAs: [false],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    inwardChargeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sessionNumberType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    userChangable: [false],
    chargesVisibleForInward: [false],
    marginNotAllowed: [false],
    requestForQuentity: [false],
    discountAllowed: [null as boolean | null],
    patientNotRequired: [false],
  });


  protected enumController: { inwardChargeTypesForSetting: Record<string, string>[] } = { inwardChargeTypesForSetting: [] };

  protected theatreServiceController: { billedAs: boolean | null; reportedAs: boolean | null; institutionDepatrments: Record<string, string>[]; sessionNumberType: Record<string, string>[] } = { billedAs: null, reportedAs: null, institutionDepatrments: [], sessionNumberType: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly theatreServiceControllerApi: TheatreServiceControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.theatreServiceControllerApi.getBilledAs().subscribe({
      next: (value) => { this.theatreServiceController.billedAs = value; /* TODO(read): scalar_control_not_proven: theatreServiceController.billedAs */ },
      error: (error: unknown) => { console.error('theatreServiceController.billedAs', error); },
    });
    this.theatreServiceControllerApi.getReportedAs().subscribe({
      next: (value) => { this.theatreServiceController.reportedAs = value; /* TODO(read): scalar_control_not_proven: theatreServiceController.reportedAs */ },
      error: (error: unknown) => { console.error('theatreServiceController.reportedAs', error); },
    });
    this.theatreServiceControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.theatreServiceController.institutionDepatrments = value;  },
      error: (error: unknown) => { console.error('theatreServiceController.institutionDepatrments', error); },
    });
    this.enumControllerApi.getInwardChargeTypesForSetting().subscribe({
      next: (value) => { this.enumController.inwardChargeTypesForSetting = value;  },
      error: (error: unknown) => { console.error('enumController.inwardChargeTypesForSetting', error); },
    });
    this.theatreServiceControllerApi.getSessionNumberType().subscribe({
      next: (value) => { this.theatreServiceController.sessionNumberType = value;  },
      error: (error: unknown) => { console.error('theatreServiceController.sessionNumberType', error); },
    });
    this.theatreServiceControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('theatreServiceController.institutionDepatrments items', error); },
    });
    this.enumControllerApi.getInwardChargeTypesForSetting().subscribe({
      next: (value) => { this.inwardChargeTypesForSettingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.inwardChargeTypesForSetting items', error); },
    });
    this.theatreServiceControllerApi.getSessionNumberType().subscribe({
      next: (value) => { this.sessionNumberTypeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('theatreServiceController.sessionNumberType items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: theatreServiceController.prepareAdd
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
    // TODO(call): accessor_not_proven: theatreServiceController.saveSelected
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
    // TODO(call): accessor_not_proven: theatreServiceController.generateCode
    // business logic not yet extracted for generateCode — see eir::uir's module docs
    console.warn("generateCode: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
