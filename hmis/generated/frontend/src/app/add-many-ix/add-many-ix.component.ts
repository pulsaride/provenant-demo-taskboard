import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { ReportFormatControllerApi } from '../api/report-format-controller.api';

@Component({
  selector: 'app-add-many-ix',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveManyIx()" data-legacy-body>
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
        <div class="ui-growl ui-widget">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Add Multiple Investigations</span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <!-- TODO(ui_text): layout_id_not_carried -->
              <div class="ui-panel-titlebar">
                <span class="ui-panel-title">
                  <label>Details - </label>
                  <button type="submit" class="buttons" [disabled]="submitting()">Save </button>
                </span>
              </div>
              <div class="ui-panel-content">
                <table>
                  <!-- TODO(ui_text): layout_id_not_carried -->
                  <tbody>
                    <tr>
                      <td>
                        <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                        <!-- TODO(ui_text): layout_id_not_carried -->
                        Names seperate by new line
                        <!-- TODO(ui_text): label_not_extracted -->
                        <textarea id="comments" formControlName="comments" rows="20"></textarea>
                        <label>Report Format</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="reportType" formControlName="reportType">
                          <option value="General">General</option>
                          <option value="Microbiology">Microbiology</option>
                          <option value="PathologyOrHaematology">Pathology / Haematology</option>
                        </select>
                        Invesitgation Category
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="investigationCategory" formControlName="investigationCategory">
                          <option [ngValue]="null">Please select a category</option>
                          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                        </select>
                        Invesitgation Tube
                        Machine
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="machine" formControlName="machine">
                          <option [ngValue]="null">Please select a Machine</option>
                          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                        </select>
                        Serial Numbers
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="sessionNumberType" formControlName="sessionNumberType">
                          <option [ngValue]="null">Please select a Session Number Generation Strategy</option>
                          @for (item of sessionNumberTypesOptions(); track $index) {
                            <option [ngValue]="item.value">{{ item.label }}</option>
                          }
                        </select>
                        Worksheet
                        Report
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="reportFormat" formControlName="reportFormat">
                          @for (item of itemsOptions(); track $index) {
                            <option [ngValue]="item.value">{{ item.label }}</option>
                          }
                        </select>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="billedAs" type="checkbox" formControlName="billedAs" />
      <label for="billedAs">Billed as a seperate investigation</label>
                        <!-- TODO(widget): p:autoComplete bound to billedAs not emitted: entity_converter_not_proven:converter_attribute (converter) -->
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="reportedAs" type="checkbox" formControlName="reportedAs" />
      <label for="reportedAs">Reported as a seperate investigation</label>
                        <!-- TODO(widget): p:autoComplete bound to reportedAs not emitted: entity_converter_not_proven:converter_attribute (converter) -->
                        <!-- TODO(ui_text): text_expression_not_carried -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        Sample
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="sample" formControlName="sample">
                          <option [ngValue]="null">Please select a sample</option>
                          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                        </select>
                        Sample Volume
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="sampleVolume" type="text" formControlName="sampleVolume" class="pdInputText" />
                        <!-- TODO(widget-attributes): attributes bound to sampleVolume not reproduced: autocomplete -->
                        Institution
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="institution" formControlName="institution">
                          <option [ngValue]="null">Please select a Institution</option>
                          @for (item of companiesOptions(); track $index) {
                            <option [ngValue]="item.value">{{ item.label }}</option>
                          }
                        </select>
                        Department
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="department" formControlName="department">
                          <option [ngValue]="null">Please select a Department</option>
                          @for (item of institutionDepatrmentsOptions(); track $index) {
                            <option [ngValue]="item.value">{{ item.label }}</option>
                          }
                        </select>
                        Inward Category
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="inwardChargeType" formControlName="inwardChargeType">
                          <option [ngValue]="null">Please select Charge</option>
                          @for (item of inwardChargeTypesForSettingOptions(); track $index) {
                            <option [ngValue]="item.value">{{ item.label }}</option>
                          }
                        </select>
                        <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="userChangable" type="checkbox" formControlName="userChangable" />
      <label for="userChangable">Can change rate during Billing</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="chargesVisibleForInward" type="checkbox" formControlName="chargesVisibleForInward" />
      <label for="chargesVisibleForInward">Rates visible during Inward Billing</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="marginNotAllowed" type="checkbox" formControlName="marginNotAllowed" />
      <label for="marginNotAllowed">Margins Not Allowed</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="requestForQuentity" type="checkbox" formControlName="requestForQuentity" />
      <label for="requestForQuentity">Request for Quentity</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="discountAllowed" type="checkbox" formControlName="discountAllowed" />
      <label for="discountAllowed">Discount Allowed</label>
                        VATable
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="vatable" type="checkbox" formControlName="vatable" />
                        VAT Percentage
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="vatPercentage" type="text" formControlName="vatPercentage" />
                        <!-- TODO(widget-attributes): attributes bound to vatPercentage not reproduced: autocomplete -->
                        <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                        <label>ID</label>
                        <span>{{ displayValues.id }}</span>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="inactive" type="checkbox" formControlName="inactive" />
      <label for="inactive">Item Inactive</label>
                        <label>Created By</label>
                        <span>{{ displayValues.name }}</span>
                        <label>Created At</label>
                        <span>{{ displayValues.createdAt }}</span>
                        <label>Last Editor</label>
                        <span>{{ displayValues.name }}</span>
                        <label>Last Edite at</label>
                        <span>{{ displayValues.editedAt }}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=change process=&#64;this update=billedAsIx) bound to billedAs: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=change process=&#64;this update=reportedAsIx) bound to reportedAs: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=change process=cmbIns update=cmbDep) bound to institution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class AddManyIxComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly sessionNumberTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly inwardChargeTypesForSettingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { id: number; name: string; createdAt: string; editedAt: string } = { id: 0, name: '', createdAt: '', editedAt: '' };
  protected readonly form = this.fb.nonNullable.group({
    comments: ['', [Validators.required]],
    reportType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    investigationCategory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    machine: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sessionNumberType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    reportFormat: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billedAs: [false],
    reportedAs: [false],
    sample: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sampleVolume: [0],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    inwardChargeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    userChangable: [false],
    chargesVisibleForInward: [false],
    marginNotAllowed: [false],
    requestForQuentity: [false],
    discountAllowed: [null as boolean | null],
    vatable: [false],
    vatPercentage: [0],
    inactive: [false],
  });


  protected enumController: { sessionNumberTypes: Record<string, string>[]; inwardChargeTypesForSetting: Record<string, string>[] } = { sessionNumberTypes: [], inwardChargeTypesForSetting: [] };

  protected investigationController: { billedAs: boolean | null; reportedAs: boolean | null; institutionDepatrments: Record<string, string>[] } = { billedAs: null, reportedAs: null, institutionDepatrments: [] };

  protected reportFormatController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly investigationControllerApi: InvestigationControllerApi,
    private readonly reportFormatControllerApi: ReportFormatControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-add-many-ix-xhtml');
    this.enumControllerApi.getSessionNumberTypes().subscribe({
      next: (value) => { this.enumController.sessionNumberTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.sessionNumberTypes', error); },
    });
    this.reportFormatControllerApi.getItems().subscribe({
      next: (value) => { this.reportFormatController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportFormatController.items', error); },
    });
    this.investigationControllerApi.getBilledAs().subscribe({
      next: (value) => { this.investigationController.billedAs = value; /* TODO(read): scalar_control_not_proven: investigationController.billedAs */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('investigationController.billedAs', error); },
    });
    this.investigationControllerApi.getReportedAs().subscribe({
      next: (value) => { this.investigationController.reportedAs = value; /* TODO(read): scalar_control_not_proven: investigationController.reportedAs */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('investigationController.reportedAs', error); },
    });
    this.investigationControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.investigationController.institutionDepatrments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('investigationController.institutionDepatrments', error); },
    });
    this.enumControllerApi.getInwardChargeTypesForSetting().subscribe({
      next: (value) => { this.enumController.inwardChargeTypesForSetting = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.inwardChargeTypesForSetting', error); },
    });
    this.enumControllerApi.getSessionNumberTypes().subscribe({
      next: (value) => { this.sessionNumberTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.sessionNumberTypes items', error); },
    });
    this.reportFormatControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('reportFormatController.items items', error); },
    });
    this.investigationControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('investigationController.institutionDepatrments items', error); },
    });
    this.enumControllerApi.getInwardChargeTypesForSetting().subscribe({
      next: (value) => { this.inwardChargeTypesForSettingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.inwardChargeTypesForSetting items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('reportFormat', this.itemsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected saveManyIx(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: investigationController.saveManyIx
    // business logic not yet extracted for saveManyIx — see eir::uir's module docs
    console.warn("saveManyIx: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/lab/add_many_ix.xhtml)
    this.submitting.set(false);
  }
}
