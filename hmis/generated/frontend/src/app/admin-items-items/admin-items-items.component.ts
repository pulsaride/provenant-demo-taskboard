import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-admin-items-items',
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
      <button type="button" (click)="prepareAddingInvestigation()" [disabled]="submitting()">Add Investigation </button>
      <button type="button" (click)="prepareAddingService()" [disabled]="submitting()">Add Service </button>
      <!-- TODO(widget): p:command bound to deleteWithItemLight not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to selectedItemLight not emitted: widget_not_proven -->
      <button type="button" (click)="saveSelectedWithItemLight()" [disabled]="submitting()">Save</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100 m-1" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="printName" type="text" formControlName="printName" class="w-100 m-1" />
      <!-- TODO(widget-attributes): attributes bound to printName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fullName" type="text" formControlName="fullName" class="w-100 m-1" />
      <!-- TODO(widget-attributes): attributes bound to fullName not reproduced: autocomplete -->
      <!-- TODO(widget): p:autoComplete bound to category not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="w-100 m-1" />
      <button type="button" (click)="generateCode()" [disabled]="submitting()">generateCode</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): p:autoComplete bound to financialCategory not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="descreption" formControlName="descreption" class="w-100 m-1"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Please select a Institution</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Please select a Department</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="inwardChargeType" formControlName="inwardChargeType">
        <option [ngValue]="null">Please select Charge</option>
        @for (item of inwardChargeTypesForSettingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to inwardChargeType not reproduced: class, filter, filterMatchMode -->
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="printFeesForBills" type="checkbox" formControlName="printFeesForBills" />
      <label for="printFeesForBills">Print Separate Fees</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="printSessionNumber" type="checkbox" formControlName="printSessionNumber" />
      <label for="printSessionNumber">Print Session Number</label>
      <!-- TODO(widget): output bound to itemController.current.id not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to itemController.current.creater.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to itemController.current.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="vatable" type="checkbox" formControlName="vatable" />
      <label for="vatable">Charge VAT on this item</label>
      <!-- TODO(widget): p:inputNumber bound to vatPercentage not emitted: widget_not_proven -->
      <!-- TODO(p:commandButton class=w-100 ui-button-success event=action process=btnAddIx update=lstSelect gpDetail detailFocus) bound to itemController.prepareAddingInvestigation: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=w-100 m-1 ui-button-success event=action process=btnAddService update=lstSelect gpDetail detailFocus) bound to itemController.prepareAddingService: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=w-100 m-1 ui-button-danger event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                                         return false; process=btnDelete update=lstSelect gpDetail selectFocus msg) bound to itemController.deleteWithItemLight: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail) bound to itemController.selectedItemLight: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=btnSave gpDetail update=lstSelect selectFocus msg gpDetail) bound to itemController.saveSelectedWithItemLight: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning m-1 event=action process=&#64;this btnGenCode cmbIns cmbDep update=ServiceCode) bound to itemController.generateCode: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event=change process=cmbIns update=cmbDep) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=txtVatPercentage) bound to vatable: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class AdminItemsItemsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly inwardChargeTypesForSettingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    printName: [''],
    fullName: [''],
    code: [''],
    descreption: [''],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    inwardChargeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    inactive: [false],
    userChangable: [false],
    chargesVisibleForInward: [false],
    marginNotAllowed: [false],
    requestForQuentity: [false],
    discountAllowed: [null as boolean | null],
    patientNotRequired: [false],
    printFeesForBills: [null as boolean | null],
    printSessionNumber: [false],
    vatable: [false],
  });


  protected enumController: { inwardChargeTypesForSetting: Record<string, string>[] } = { inwardChargeTypesForSetting: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getInwardChargeTypesForSetting().subscribe({
      next: (value) => { this.enumController.inwardChargeTypesForSetting = value;  },
      error: (error: unknown) => { console.error('enumController.inwardChargeTypesForSetting', error); },
    });
    this.enumControllerApi.getInwardChargeTypesForSetting().subscribe({
      next: (value) => { this.inwardChargeTypesForSettingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.inwardChargeTypesForSetting items', error); },
    });
  }

  protected prepareAddingInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: itemController.prepareAddingInvestigation
    // business logic not yet extracted for prepareAddingInvestigation — see eir::uir's module docs
    console.warn("prepareAddingInvestigation: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareAddingService(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: itemController.prepareAddingService
    // business logic not yet extracted for prepareAddingService — see eir::uir's module docs
    console.warn("prepareAddingService: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelectedWithItemLight(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: itemController.saveSelectedWithItemLight
    // business logic not yet extracted for saveSelectedWithItemLight — see eir::uir's module docs
    console.warn("saveSelectedWithItemLight: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected generateCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: itemController.generateCode
    // business logic not yet extracted for generateCode — see eir::uir's module docs
    console.warn("generateCode: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
